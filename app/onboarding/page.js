'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Mic, Image, FileText, Video, Music, Upload, Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { AuthProvider, useAuth } from '@/lib/authContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import WaveformVisual from '@/components/ui/WaveformVisual';

const contentTypes = [
  { id: 'voice', label: 'AI Voice', icon: Mic, description: 'Voice overs, podcasts, narration' },
  { id: 'video', label: 'AI Video', icon: Video, description: 'Generated or edited videos' },
  { id: 'copy', label: 'AI Copy', icon: FileText, description: 'Articles, marketing copy, scripts' },
  { id: 'images', label: 'AI Images', icon: Image, description: 'Generated artwork, designs' },
  { id: 'music', label: 'AI Music', icon: Music, description: 'Generated audio tracks' },
];

function OnboardingContent() {
  const [step, setStep] = useState(1);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [voiceFile, setVoiceFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const { completeOnboarding, user } = useAuth();
  const router = useRouter();

  const toggleType = (id) => {
    setSelectedTypes(prev => 
      prev.includes(id) 
        ? prev.filter(t => t !== id)
        : [...prev, id]
    );
  };

  const handleVoiceUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setVoiceFile(file);
    }
  };

  const handleComplete = () => {
    completeOnboarding({
      contentTypes: selectedTypes,
      voiceSample: voiceFile ? voiceFile.name : null,
    });
    router.push('/dashboard');
  };

  const handleSkip = () => {
    completeOnboarding({
      contentTypes: selectedTypes,
      voiceSample: null,
    });
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl space-y-8 fade-in">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2">
          {[1, 2].map((s) => (
            <div
              key={s}
              className={`h-2 w-16 rounded-full transition-colors ${
                s <= step ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        {/* Logo */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="h-7 w-7 text-primary" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Welcome to Provenance, {user?.name}!</h1>
          <p className="text-muted-foreground mt-1">Let's set up your content protection</p>
        </div>

        {/* Step 1: Content Types */}
        {step === 1 && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">1</span>
                Tell us what you create
              </CardTitle>
              <CardDescription>Select the types of AI content you produce</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {contentTypes.map((type) => (
                <div
                  key={type.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-colors cursor-pointer ${
                    selectedTypes.includes(type.id)
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-muted-foreground/50'
                  }`}
                  onClick={() => toggleType(type.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                      selectedTypes.includes(type.id) ? 'bg-primary/20' : 'bg-muted'
                    }`}>
                      <type.icon className={`h-5 w-5 ${
                        selectedTypes.includes(type.id) ? 'text-primary' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <div>
                      <p className="font-medium">{type.label}</p>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                  <Switch 
                    checked={selectedTypes.includes(type.id)} 
                    onCheckedChange={() => toggleType(type.id)}
                  />
                </div>
              ))}

              <div className="flex justify-end pt-4">
                <Button 
                  onClick={() => setStep(2)}
                  disabled={selectedTypes.length === 0}
                  className="gap-2"
                >
                  Continue <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Voice Sample */}
        {step === 2 && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">2</span>
                Upload your voice sample
              </CardTitle>
              <CardDescription>Help us protect your voice identity (10-30 seconds)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!voiceFile ? (
                <label className="block">
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Mic className="h-6 w-6 text-primary" />
                    </div>
                    <p className="font-medium mb-1">Upload audio file</p>
                    <p className="text-sm text-muted-foreground mb-4">MP3, WAV, M4A up to 10MB</p>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" /> Choose File
                    </Button>
                  </div>
                  <input
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={handleVoiceUpload}
                  />
                </label>
              ) : (
                <div className="border border-border rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Check className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{voiceFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {(voiceFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setVoiceFile(null)}>
                      Remove
                    </Button>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <WaveformVisual isPlaying={false} barCount={30} height={40} />
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-4">
                <Button variant="ghost" onClick={() => setStep(1)} className="gap-2">
                  <ChevronLeft className="h-4 w-4" /> Back
                </Button>
                <div className="flex gap-2">
                  <Button variant="ghost" onClick={handleSkip}>
                    Skip for now
                  </Button>
                  <Button onClick={handleComplete} className="gap-2">
                    Complete Setup <Check className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <AuthProvider>
      <OnboardingContent />
    </AuthProvider>
  );
}
