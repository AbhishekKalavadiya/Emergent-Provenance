import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';
import { analyzeContent, analyzeImage } from '@/lib/gemini';
import { detectImageOnWeb, searchWebForContent, calculateTextSimilarity } from '@/lib/googleApis';

const client = new MongoClient(process.env.MONGO_URL);
const dbName = process.env.DB_NAME || 'provenance';

async function getDb() {
  await client.connect();
  return client.db(dbName);
}

// Generate fingerprint ID
function generateFingerprintId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'CFP-2025-';
  for (let i = 0; i < 6; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

// Format timestamp
function formatTimestamp(date) {
  const now = new Date();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get('path') || '';
  const pathParts = path.split('/').filter(Boolean);

  try {
    const db = await getDb();

    // Health check
    if (pathParts[0] === 'health') {
      return NextResponse.json({ status: 'ok', timestamp: new Date().toISOString() });
    }

    // Get protected content
    if (pathParts[0] === 'content') {
      const contents = await db.collection('protected_content').find({}).sort({ createdAt: -1 }).toArray();
      return NextResponse.json({ success: true, data: contents });
    }

    // Get voice alerts
    if (pathParts[0] === 'voice-alerts') {
      const alerts = await db.collection('voice_alerts').find({}).sort({ detectedDate: -1 }).toArray();
      return NextResponse.json({ success: true, data: alerts });
    }

    // Get all alerts (for dashboard)
    if (pathParts[0] === 'alerts') {
      const alerts = await db.collection('alerts').find({}).sort({ createdAt: -1 }).limit(20).toArray();
      
      // If no alerts exist, create welcome alerts
      if (alerts.length === 0) {
        const welcomeAlerts = [
          {
            id: uuidv4(),
            type: 'content',
            severity: 'low',
            message: 'Welcome to Provenance! Start by fingerprinting your first piece of content.',
            read: false,
            createdAt: new Date(),
          },
          {
            id: uuidv4(),
            type: 'voice',
            severity: 'low', 
            message: 'Tip: Upload a voice sample to enable voice clone detection.',
            read: false,
            createdAt: new Date(Date.now() - 60000),
          }
        ];
        await db.collection('alerts').insertMany(welcomeAlerts);
        const formattedAlerts = welcomeAlerts.map(a => ({
          ...a,
          timestamp: formatTimestamp(new Date(a.createdAt))
        }));
        return NextResponse.json({ success: true, data: formattedAlerts });
      }
      
      // Update timestamps
      const formattedAlerts = alerts.map(a => ({
        ...a,
        timestamp: formatTimestamp(new Date(a.createdAt))
      }));
      return NextResponse.json({ success: true, data: formattedAlerts });
    }

    // Get threat timeline
    if (pathParts[0] === 'threat-timeline') {
      const timeline = await db.collection('threat_timeline').find({}).sort({ date: 1 }).limit(30).toArray();
      return NextResponse.json({ success: true, data: timeline });
    }

    // Get dashboard stats
    if (pathParts[0] === 'stats') {
      const contentCount = await db.collection('protected_content').countDocuments();
      const violationsCount = await db.collection('protected_content').countDocuments({ 
        status: { $in: ['possible_match', 'confirmed_violation'] } 
      });
      const voiceAlertsCount = await db.collection('voice_alerts').countDocuments({ status: 'pending' });

      return NextResponse.json({
        success: true,
        data: {
          totalContent: contentCount,
          violations: violationsCount,
          voiceAlerts: voiceAlertsCount,
        }
      });
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get('path') || '';
  const pathParts = path.split('/').filter(Boolean);

  try {
    const db = await getDb();

    // Register new content with AI fingerprinting
    if (pathParts[0] === 'content') {
      const body = await request.json();
      const { name, type, fileSize, content, imageBase64 } = body;

      if (!name || !type) {
        return NextResponse.json({ error: 'Name and type are required' }, { status: 400 });
      }

      let aiFingerprint = null;
      
      // Generate AI fingerprint based on content type
      try {
        if (type === 'text' && content) {
          aiFingerprint = await analyzeContent(content, 'fingerprint');
        } else if (type === 'image' && imageBase64) {
          aiFingerprint = await analyzeImage(imageBase64);
        }
      } catch (err) {
        console.error('AI fingerprinting failed:', err);
        // Continue without AI fingerprint
      }

      const newContent = {
        id: uuidv4(),
        name,
        type,
        fileSize: fileSize || '0 KB',
        fingerprintId: generateFingerprintId(),
        status: 'protected',
        dateRegistered: new Date().toISOString().split('T')[0],
        createdAt: new Date(),
        aiFingerprint,
        originalContent: type === 'text' ? content : null,
      };

      await db.collection('protected_content').insertOne(newContent);
      
      // Create alert for new content
      await db.collection('alerts').insertOne({
        id: uuidv4(),
        type: 'content',
        severity: 'low',
        message: `New content "${name}" has been fingerprinted and protected`,
        read: false,
        createdAt: new Date(),
      });

      return NextResponse.json({ success: true, data: newContent }, { status: 201 });
    }

    // Scan content for matches on the web
    if (pathParts[0] === 'scan') {
      const body = await request.json();
      const { contentId } = body;

      if (!contentId) {
        return NextResponse.json({ error: 'Content ID is required' }, { status: 400 });
      }

      // Get the content from database
      const content = await db.collection('protected_content').findOne({ id: contentId });
      
      if (!content) {
        return NextResponse.json({ error: 'Content not found' }, { status: 404 });
      }

      let scanResults = {
        matchesFound: 0,
        matches: [],
        scannedAt: new Date()
      };

      try {
        if (content.type === 'text' && content.originalContent) {
          // Search web for similar text content
          const keyPhrases = content.aiFingerprint?.keyPhrases || [];
          const searchQuery = keyPhrases.length > 0 
            ? keyPhrases.slice(0, 3).join(' ') 
            : content.originalContent.slice(0, 100);
          
          const webResults = await searchWebForContent(searchQuery, 'text');
          
          if (webResults.success && webResults.items.length > 0) {
            // Calculate similarity for each result
            for (const item of webResults.items) {
              const similarity = calculateTextSimilarity(content.originalContent, item.snippet || '');
              if (similarity > 30) {
                scanResults.matches.push({
                  url: item.link,
                  title: item.title,
                  snippet: item.snippet,
                  similarity,
                  source: item.displayLink
                });
              }
            }
            scanResults.matchesFound = scanResults.matches.length;
          }
        } else if (content.type === 'image' && content.imageBase64) {
          // Search web for similar images using Cloud Vision
          const visionResults = await detectImageOnWeb(content.imageBase64);
          
          if (visionResults.success) {
            const allMatches = [
              ...visionResults.pagesWithMatchingImages,
              ...visionResults.fullMatchingImages,
              ...visionResults.partialMatchingImages
            ];
            
            scanResults.matches = allMatches.slice(0, 10).map(match => ({
              url: match.url || match.pageUrl,
              title: match.pageTitle || 'Unknown',
              similarity: match.score ? Math.round(match.score * 100) : 85,
              source: new URL(match.url || match.pageUrl).hostname
            }));
            scanResults.matchesFound = scanResults.matches.length;
          }
        }
      } catch (err) {
        console.error('Web scan failed:', err);
        // Return partial results even if scan fails
      }

      // Update content status based on results
      let newStatus = 'protected';
      let matchDetails = null;
      
      if (scanResults.matchesFound > 0) {
        const topMatch = scanResults.matches[0];
        newStatus = topMatch.similarity >= 80 ? 'confirmed_violation' : 'possible_match';
        matchDetails = {
          url: topMatch.url,
          similarity: topMatch.similarity,
          detectedDate: new Date().toISOString().split('T')[0]
        };
        
        // Create alert for potential violation
        await db.collection('alerts').insertOne({
          id: uuidv4(),
          type: 'content',
          severity: topMatch.similarity >= 80 ? 'high' : 'medium',
          message: `Potential match found for "${content.name}" on ${topMatch.source} (${topMatch.similarity}% similar)`,
          read: false,
          createdAt: new Date(),
        });
      }

      await db.collection('protected_content').updateOne(
        { id: contentId },
        { 
          $set: { 
            status: newStatus,
            matchDetails,
            lastScanned: new Date(),
            scanResults
          } 
        }
      );

      // Update threat timeline
      const today = new Date().toISOString().split('T')[0];
      await db.collection('threat_timeline').updateOne(
        { date: today },
        { 
          $inc: { 
            threats: scanResults.matchesFound,
            contentViolations: scanResults.matchesFound,
            scans: 1
          },
          $setOnInsert: { date: today }
        },
        { upsert: true }
      );

      return NextResponse.json({ 
        success: true, 
        data: {
          contentId,
          status: newStatus,
          ...scanResults
        }
      });
    }

    // Analyze text content with AI
    if (pathParts[0] === 'analyze') {
      const body = await request.json();
      const { content, type } = body;

      if (!content) {
        return NextResponse.json({ error: 'Content is required' }, { status: 400 });
      }

      const analysis = await analyzeContent(content, type || 'fingerprint');
      return NextResponse.json({ success: true, data: analysis });
    }

    // Mark alert as read
    if (pathParts[0] === 'alerts' && pathParts[1] && pathParts[2] === 'read') {
      const alertId = pathParts[1];
      await db.collection('alerts').updateOne(
        { id: alertId },
        { $set: { read: true } }
      );
      return NextResponse.json({ success: true });
    }

    // Update voice alert status
    if (pathParts[0] === 'voice-alerts' && pathParts[1]) {
      const alertId = pathParts[1];
      const body = await request.json();
      const { status } = body;

      if (!['pending', 'flagged', 'dismissed', 'mine'].includes(status)) {
        return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
      }

      await db.collection('voice_alerts').updateOne(
        { id: alertId },
        { $set: { status, updatedAt: new Date() } }
      );

      return NextResponse.json({ success: true });
    }

    // Register voice sample
    if (pathParts[0] === 'voice-sample') {
      const body = await request.json();
      const { filename, duration, transcription } = body;

      let voiceprint = null;
      if (transcription) {
        try {
          voiceprint = await analyzeContent(transcription, 'voice');
        } catch (err) {
          console.error('Voice analysis failed:', err);
        }
      }

      const voiceSample = {
        id: uuidv4(),
        filename,
        duration,
        voiceprint,
        registeredAt: new Date(),
      };

      await db.collection('voice_samples').insertOne(voiceSample);
      
      // Create alert
      await db.collection('alerts').insertOne({
        id: uuidv4(),
        type: 'voice',
        severity: 'low',
        message: 'Voice sample registered successfully. Monitoring enabled.',
        read: false,
        createdAt: new Date(),
      });

      return NextResponse.json({ success: true, data: voiceSample });
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get('path') || '';
  const pathParts = path.split('/').filter(Boolean);

  try {
    const db = await getDb();

    // Delete content
    if (pathParts[0] === 'content' && pathParts[1]) {
      const contentId = pathParts[1];
      await db.collection('protected_content').deleteOne({ id: contentId });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
