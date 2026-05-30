import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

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

    // Register new content
    if (pathParts[0] === 'content') {
      const body = await request.json();
      const { name, type, fileSize } = body;

      if (!name || !type) {
        return NextResponse.json({ error: 'Name and type are required' }, { status: 400 });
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
      };

      await db.collection('protected_content').insertOne(newContent);
      return NextResponse.json({ success: true, data: newContent }, { status: 201 });
    }

    // Scan content
    if (pathParts[0] === 'scan') {
      const body = await request.json();
      const { contentId } = body;

      if (!contentId) {
        return NextResponse.json({ error: 'Content ID is required' }, { status: 400 });
      }

      // Simulate scan result
      const scanResult = {
        contentId,
        scannedAt: new Date(),
        matchesFound: Math.floor(Math.random() * 3),
        status: Math.random() > 0.7 ? 'possible_match' : 'protected',
      };

      // Update content status if match found
      if (scanResult.status === 'possible_match') {
        await db.collection('protected_content').updateOne(
          { id: contentId },
          { 
            $set: { 
              status: 'possible_match',
              matchDetails: {
                url: `https://suspicious-site-${Math.floor(Math.random() * 1000)}.com/content`,
                similarity: 85 + Math.floor(Math.random() * 14),
                detectedDate: new Date().toISOString().split('T')[0],
              }
            } 
          }
        );
      }

      return NextResponse.json({ success: true, data: scanResult });
    }

    // Update alert status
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

    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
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
