import { v4 as uuidv4 } from 'uuid';

// Generate fingerprint ID
export function generateFingerprintId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'CFP-2025-';
  for (let i = 0; i < 6; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

// Mock protected content
export const mockProtectedContent = [
  {
    id: uuidv4(),
    name: 'Marketing Campaign Voice Over',
    type: 'audio',
    dateRegistered: '2025-06-10',
    fingerprintId: 'CFP-2025-A3F9K2',
    status: 'protected',
    fileSize: '2.4 MB',
  },
  {
    id: uuidv4(),
    name: 'Brand Logo Design v3',
    type: 'image',
    dateRegistered: '2025-06-08',
    fingerprintId: 'CFP-2025-B7X2M9',
    status: 'possible_match',
    fileSize: '1.2 MB',
    matchDetails: {
      url: 'https://suspicious-site.com/stolen-logo.png',
      similarity: 94,
      detectedDate: '2025-06-12',
    },
  },
  {
    id: uuidv4(),
    name: 'Product Description Copy',
    type: 'text',
    dateRegistered: '2025-06-05',
    fingerprintId: 'CFP-2025-C4K8P1',
    status: 'confirmed_violation',
    fileSize: '12 KB',
    matchDetails: {
      url: 'https://competitor-store.com/product/xyz',
      similarity: 98,
      detectedDate: '2025-06-11',
    },
  },
  {
    id: uuidv4(),
    name: 'Podcast Intro Music',
    type: 'audio',
    dateRegistered: '2025-06-01',
    fingerprintId: 'CFP-2025-D9L3Q7',
    status: 'protected',
    fileSize: '3.8 MB',
  },
  {
    id: uuidv4(),
    name: 'AI Generated Artwork Series',
    type: 'image',
    dateRegistered: '2025-05-28',
    fingerprintId: 'CFP-2025-E2N5R4',
    status: 'protected',
    fileSize: '8.5 MB',
  },
];

// Mock voice match alerts
export const mockVoiceAlerts = [
  {
    id: uuidv4(),
    platform: 'youtube',
    url: 'https://youtube.com/watch?v=abc123',
    matchConfidence: 87,
    detectedDate: '2025-06-13',
    title: 'AI Tutorial Using Your Voice',
    duration: '12:34',
    status: 'pending',
  },
  {
    id: uuidv4(),
    platform: 'tiktok',
    url: 'https://tiktok.com/@user/video/123',
    matchConfidence: 92,
    detectedDate: '2025-06-12',
    title: 'Product Review Clone',
    duration: '0:45',
    status: 'pending',
  },
  {
    id: uuidv4(),
    platform: 'soundcloud',
    url: 'https://soundcloud.com/track/456',
    matchConfidence: 78,
    detectedDate: '2025-06-11',
    title: 'Voice Sample in Music Track',
    duration: '3:22',
    status: 'dismissed',
  },
  {
    id: uuidv4(),
    platform: 'youtube',
    url: 'https://youtube.com/watch?v=def456',
    matchConfidence: 95,
    detectedDate: '2025-06-10',
    title: 'Unauthorized Podcast Clone',
    duration: '45:12',
    status: 'flagged',
  },
];

// Mock threat timeline data (last 30 days)
export const mockThreatTimeline = [
  { date: 'Jun 1', threats: 2, contentViolations: 1, voiceMatches: 1 },
  { date: 'Jun 5', threats: 3, contentViolations: 2, voiceMatches: 1 },
  { date: 'Jun 8', threats: 1, contentViolations: 0, voiceMatches: 1 },
  { date: 'Jun 10', threats: 5, contentViolations: 3, voiceMatches: 2 },
  { date: 'Jun 12', threats: 4, contentViolations: 2, voiceMatches: 2 },
  { date: 'Jun 13', threats: 2, contentViolations: 1, voiceMatches: 1 },
  { date: 'Jun 15', threats: 3, contentViolations: 1, voiceMatches: 2 },
];

// Mock alerts for dashboard
export const mockDashboardAlerts = [
  {
    id: uuidv4(),
    type: 'content',
    severity: 'high',
    message: 'Your brand logo was found on suspicious-site.com with 94% similarity',
    timestamp: '2 hours ago',
    read: false,
  },
  {
    id: uuidv4(),
    type: 'voice',
    severity: 'medium',
    message: 'Potential voice clone detected on TikTok with 92% match',
    timestamp: '5 hours ago',
    read: false,
  },
  {
    id: uuidv4(),
    type: 'content',
    severity: 'high',
    message: 'Your product copy appears on competitor-store.com',
    timestamp: '1 day ago',
    read: true,
  },
  {
    id: uuidv4(),
    type: 'voice',
    severity: 'low',
    message: 'Voice similarity detected on SoundCloud - likely false positive',
    timestamp: '2 days ago',
    read: true,
  },
  {
    id: uuidv4(),
    type: 'content',
    severity: 'medium',
    message: 'Web scan complete: 3 potential matches found for your artwork',
    timestamp: '3 days ago',
    read: true,
  },
];

// Calculate security score
export function calculateSecurityScore(protectedContent, voiceRegistered) {
  let score = 50; // Base score
  
  // Add points for protected content
  const contentCount = protectedContent.length;
  score += Math.min(contentCount * 5, 25);
  
  // Add points for voice registration
  if (voiceRegistered) score += 15;
  
  // Subtract points for violations
  const violations = protectedContent.filter(c => 
    c.status === 'possible_match' || c.status === 'confirmed_violation'
  ).length;
  score -= violations * 10;
  
  return Math.max(0, Math.min(100, score));
}
