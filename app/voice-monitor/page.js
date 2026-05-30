'use client';

import { useState, useEffect } from 'react';
import { 
  Mic, 
  Upload, 
  Play, 
  Pause, 
  AlertTriangle, 
  Check, 
  X, 
  ExternalLink,
  User,
  Image as ImageIcon,
  Flag,
  Loader2
} from 'lucide-react';
import { AuthProvider } from '@/lib/authContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import WaveformVisual from '@/components/ui/WaveformVisual';

const platformIcons = {
  youtube: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  tiktok: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  ),
  soundcloud: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c-.009-.06-.05-.1-.1-.1m-.899.828c-.06 0-.091.037-.104.094L0 14.479l.165 1.308c.014.057.045.094.09.094s.089-.037.099-.094l.21-1.308-.21-1.319c-.01-.057-.054-.09-.09-.09m1.83-1.229c-.06 0-.12.037-.12.1l-.21 2.563.21 2.458c0 .06.06.1.12.1.06 0 .105-.04.12-.1l.24-2.458-.24-2.563c-.015-.06-.06-.1-.12-.1m.945-.089c-.075 0-.135.06-.15.135l-.193 2.64.195 2.505c.016.075.075.135.15.135.074 0 .135-.06.15-.135l.21-2.505-.21-2.64c-.015-.075-.075-.135-.15-.135m.96-.135c-.09 0-.15.075-.165.165l-.165 2.775.165 2.505c.015.09.075.165.165.165.09 0 .165-.075.18-.165l.195-2.505-.18-2.775c-.015-.09-.09-.165-.18-.165m1.005-.135c-.105 0-.18.09-.195.195l-.15 2.895.15 2.475c.015.105.09.195.195.195.09 0 .18-.09.195-.195l.165-2.475-.165-2.91c-.015-.09-.105-.18-.195-.18m1.02-.12c-.12 0-.21.105-.225.225l-.135 3.015.135 2.46c.015.12.105.225.225.225.12 0 .21-.105.225-.225l.15-2.46-.135-3.015c-.015-.12-.12-.225-.24-.225m1.02-.045c-.12 0-.225.12-.24.255l-.12 3.06.12 2.43c.015.135.12.24.24.24s.225-.105.255-.24l.12-2.43-.12-3.06c-.03-.135-.135-.255-.255-.255m1.08.165c-.15 0-.255.12-.27.27l-.09 2.88.09 2.385c.015.15.12.27.27.27.135 0 .255-.12.27-.27l.105-2.385-.105-2.865c-.015-.15-.135-.285-.27-.285m1.02-.36c-.15 0-.27.135-.285.285l-.075 3.225.075 2.34c.015.165.135.285.285.285.165 0 .285-.12.3-.285l.09-2.34-.09-3.225c-.015-.15-.135-.285-.3-.285m1.095.195c-.165 0-.3.15-.315.315l-.06 3.015.06 2.28c.015.165.15.315.315.315.165 0 .3-.15.315-.315l.075-2.28-.075-3.015c-.015-.165-.15-.315-.315-.315m1.02-.435c-.165 0-.315.165-.33.345l-.045 3.45.045 2.22c.015.18.165.33.33.33.18 0 .315-.15.345-.33l.045-2.22-.045-3.45c-.03-.18-.165-.345-.345-.345m1.17.21c-.18 0-.33.165-.345.36l-.03 3.285.03 2.19c.015.18.165.36.345.36.195 0 .345-.18.36-.36l.03-2.19-.03-3.285c-.015-.195-.165-.36-.36-.36m1.11-.585c-.18 0-.345.18-.36.375l-.015 3.855.015 2.13c.015.21.18.375.36.375.195 0 .36-.165.375-.375l.015-2.13-.015-3.855c-.015-.21-.18-.375-.375-.375m1.11-.105c-.195 0-.36.195-.375.405v6.045c.015.21.18.405.375.405.21 0 .375-.195.39-.405l.015-3.03-.015-3.015c-.015-.21-.18-.405-.39-.405m1.245.75c-.045-.015-.09-.015-.135-.015-.09 0-.18.03-.255.09-.12.09-.195.255-.195.42l-.015 2.79.015 2.07c.015.255.195.45.45.465.06 0 .12-.015.165-.045.165-.075.27-.24.285-.42l.015-2.085-.015-2.79c-.015-.195-.12-.375-.3-.465m1.005.195c-.195 0-.375.195-.405.42l-.015 2.595.015 2.025c.03.225.21.42.405.42.21 0 .39-.195.42-.42l.015-2.025-.015-2.595c-.03-.225-.21-.42-.42-.42m1.005-.555c-.21 0-.405.21-.435.45v5.7c.03.255.225.45.435.45.225 0 .42-.195.45-.45l.015-2.85-.015-2.85c-.03-.255-.225-.45-.45-.45m1.095.36c-.225 0-.42.21-.45.465l-.015 2.985.015 2.01c.03.255.225.465.45.465.24 0 .435-.21.465-.465l.015-2.01-.015-2.985c-.03-.255-.225-.465-.465-.465m1.005-.72c-.24 0-.45.225-.465.48v6.315c.015.27.225.48.465.48.255 0 .465-.21.48-.48l.015-3.165-.015-3.165c-.015-.255-.225-.48-.48-.48m1.14.54c-.24 0-.465.225-.495.495v5.76c.03.285.255.495.495.495.27 0 .48-.21.51-.495l.015-2.895-.015-2.865c-.03-.285-.24-.495-.51-.495m4.695 1.155c-.39 0-.75.105-1.065.3-.12-.81-.78-1.44-1.59-1.44-.27 0-.525.075-.75.195-.105.06-.135.12-.135.195v5.145c0 .09.06.165.15.18h3.39c.975 0 1.77-.795 1.77-1.77s-.795-1.77-1.77-1.77"/>
    </svg>
  ),
};

const platformColors = {
  youtube: 'bg-red-500/10 text-red-500',
  tiktok: 'bg-pink-500/10 text-pink-500',
  soundcloud: 'bg-[#00E5FF]/10 text-[#00E5FF]',
};

function VoiceMonitorContent() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [voiceSample, setVoiceSample] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingAlertId, setPlayingAlertId] = useState(null);

  useEffect(() => {
    fetchVoiceAlerts();
    // Check for stored voice sample
    const hasVoice = localStorage.getItem('provenance_voice_registered');
    if (hasVoice) {
      setVoiceSample({ name: 'voice_sample.mp3' });
    }
  }, []);

  const fetchVoiceAlerts = async () => {
    try {
      const res = await fetch('/api?path=voice-alerts');
      const data = await res.json();
      if (data.success) {
        setAlerts(data.data || []);
      }
    } catch (error) {
      console.error('Failed to fetch voice alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setVoiceSample(file);
      localStorage.setItem('provenance_voice_registered', 'true');
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePhoto(file);
    }
  };

  const handleAlertAction = async (alertId, action) => {
    try {
      await fetch(`/api?path=voice-alerts/${alertId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: action }),
      });
      
      setAlerts(prev => prev.map(alert => {
        if (alert.id === alertId) {
          return { ...alert, status: action };
        }
        return alert;
      }));
    } catch (error) {
      console.error('Failed to update alert:', error);
    }
  };

  const pendingAlerts = alerts.filter(a => a.status === 'pending');
  const monthlyMatches = alerts.length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            <Mic className="h-6 md:h-7 w-6 md:w-7 text-primary" />
            Voice & Likeness Monitor
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mt-1">Protect your voice and identity across platforms</p>
        </div>
        <div className="bg-primary/10 rounded-lg px-4 py-2 self-start sm:self-auto">
          <p className="text-sm text-muted-foreground">Matches this month</p>
          <p className="text-2xl font-bold text-[#CCFF00]">{monthlyMatches}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Identity Vault */}
        <Card className="border-border lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Identity Vault</CardTitle>
            <CardDescription>Your registered voice and likeness</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Voice Sample */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Mic className="h-4 w-4" /> Voice Sample
              </label>
              {voiceSample ? (
                <div className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium truncate">{voiceSample.name}</span>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <WaveformVisual isPlaying={isPlaying} barCount={25} height={35} />
                  </div>
                  <label>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <span>Update Sample</span>
                    </Button>
                    <input
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={handleVoiceUpload}
                    />
                  </label>
                </div>
              ) : (
                <label className="block">
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <Upload className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-sm font-medium">Upload voice sample</p>
                    <p className="text-xs text-muted-foreground">10-30 seconds, MP3 or WAV</p>
                  </div>
                  <input
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={handleVoiceUpload}
                  />
                </label>
              )}
            </div>

            {/* Profile Photo */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <ImageIcon className="h-4 w-4" /> Profile Photo
              </label>
              {profilePhoto ? (
                <div className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-16 w-16 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                      <User className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium truncate">{profilePhoto.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(profilePhoto.size / 1024).toFixed(0)} KB
                      </p>
                    </div>
                  </div>
                  <label>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <span>Update Photo</span>
                    </Button>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handlePhotoUpload}
                    />
                  </label>
                </div>
              ) : (
                <label className="block">
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-sm font-medium">Upload profile photo</p>
                    <p className="text-xs text-muted-foreground">JPG or PNG, max 5MB</p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                </label>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Voice Match Alerts */}
        <Card className="border-border lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Voice Match Alerts</CardTitle>
                <CardDescription>{pendingAlerts.length} alerts pending review</CardDescription>
              </div>
              {pendingAlerts.length > 0 && (
                <Badge variant="outline" className="bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30">
                  {pendingAlerts.length} New
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {alerts.length > 0 ? (
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {alerts.map((alert) => (
                  <div 
                    key={alert.id}
                    className={`border rounded-lg p-4 transition-colors ${
                      alert.status === 'pending' 
                        ? 'border-[#00E5FF]/30 bg-[#00E5FF]/5' 
                        : alert.status === 'flagged'
                          ? 'border-destructive/30 bg-destructive/5'
                          : 'border-border bg-muted/30'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Platform Icon */}
                      <div className={`h-12 w-12 rounded-lg flex items-center justify-center flex-shrink-0 ${platformColors[alert.platform] || 'bg-muted'}`}>
                        {platformIcons[alert.platform]}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="capitalize font-medium">{alert.platform}</span>
                          <span className="text-xs text-muted-foreground">• {alert.detectedDate}</span>
                          {alert.status === 'flagged' && (
                            <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30 text-xs">
                              Flagged
                            </Badge>
                          )}
                          {alert.status === 'dismissed' && (
                            <Badge variant="outline" className="text-xs">Dismissed</Badge>
                          )}
                          {alert.status === 'mine' && (
                            <Badge variant="outline" className="bg-[#CCFF00]/10 text-[#CCFF00] border-[#CCFF00]/30 text-xs">
                              Mine
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-medium mb-1 truncate">{alert.title}</h3>
                        <a 
                          href={alert.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:underline flex items-center gap-1 mb-2"
                        >
                          {alert.url?.slice(0, 40)}...
                          <ExternalLink className="h-3 w-3" />
                        </a>

                        {/* Waveform Preview */}
                        <div className="bg-muted/50 rounded-lg p-2 mb-3 flex items-center gap-3">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8 flex-shrink-0"
                            onClick={() => setPlayingAlertId(playingAlertId === alert.id ? null : alert.id)}
                          >
                            {playingAlertId === alert.id ? (
                              <Pause className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </Button>
                          <div className="flex-1">
                            <WaveformVisual 
                              isPlaying={playingAlertId === alert.id} 
                              barCount={30} 
                              height={30} 
                            />
                          </div>
                          <span className="text-xs text-muted-foreground flex-shrink-0">{alert.duration}</span>
                        </div>

                        {/* Match Confidence & Actions */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Match confidence:</span>
                            <span className={`font-bold ${
                              alert.matchConfidence >= 90 ? 'text-destructive' :
                              alert.matchConfidence >= 80 ? 'text-[#00E5FF]' : 'text-muted-foreground'
                            }`}>
                              {alert.matchConfidence}%
                            </span>
                          </div>

                          {alert.status === 'pending' && (
                            <div className="flex flex-wrap items-center gap-2">
                              <Button 
                                variant="destructive" 
                                size="sm"
                                className="gap-1 text-xs sm:text-sm"
                                onClick={() => handleAlertAction(alert.id, 'flagged')}
                              >
                                <Flag className="h-3 w-3" /> Flag
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="text-xs sm:text-sm"
                                onClick={() => handleAlertAction(alert.id, 'mine')}
                              >
                                Mine
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                className="text-xs sm:text-sm"
                                onClick={() => handleAlertAction(alert.id, 'dismissed')}
                              >
                                Dismiss
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Mic className="h-12 w-12 mx-auto mb-2 opacity-20" />
                  <p>No voice matches detected</p>
                  <p className="text-sm">Upload a voice sample to start monitoring</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function VoiceMonitorPage() {
  return (
    <AuthProvider>
      <DashboardLayout>
        <VoiceMonitorContent />
      </DashboardLayout>
    </AuthProvider>
  );
}
