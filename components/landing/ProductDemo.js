'use client';

import { useState, useEffect } from 'react';
import { 
  Fingerprint, 
  Mic, 
  Upload, 
  Check, 
  Shield, 
  AlertTriangle,
  Play,
  FileText,
  Search,
  Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const FingerprintDemo = () => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2500);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const steps = [
    { label: 'Upload Content', icon: Upload },
    { label: 'AI Analysis', icon: Search },
    { label: 'Generate Fingerprint', icon: Fingerprint },
    { label: 'Protected', icon: Shield },
  ];

  return (
    <div className="relative">
      {/* Browser mockup */}
      <div className="bg-[#0A0A0F] rounded-xl border border-white/10 overflow-hidden shadow-2xl">
        {/* Browser header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#0F0F14] border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="bg-[#1a1a1f] rounded-lg px-4 py-1.5 text-xs text-gray-500 flex items-center gap-2">
              <Shield className="h-3 w-3 text-[#CCFF00]" />
              provenance.app/fingerprint
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="p-6 min-h-[300px]">
          {/* Progress steps */}
          <div className="flex items-center justify-between mb-8 px-4">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div 
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                    i <= step 
                      ? 'bg-[#CCFF00] text-black scale-110' 
                      : 'bg-white/5 text-gray-500'
                  }`}
                >
                  {i < step ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <s.icon className="h-5 w-5" />
                  )}
                </div>
                <span className={`text-xs transition-colors ${i <= step ? 'text-white' : 'text-gray-600'}`}>
                  {s.label}
                </span>
                {i < steps.length - 1 && (
                  <div 
                    className={`absolute h-0.5 w-16 top-[42px] transition-all duration-500 ${
                      i < step ? 'bg-[#CCFF00]' : 'bg-white/10'
                    }`}
                    style={{ left: `${(i + 1) * 25 - 8}%` }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Demo content */}
          <div className="bg-[#0F0F14] rounded-xl p-6 border border-white/5">
            {step === 0 && (
              <div className="text-center animate-fade-in">
                <div className="w-20 h-20 rounded-2xl bg-[#CCFF00]/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Upload className="h-10 w-10 text-[#CCFF00]" />
                </div>
                <p className="text-gray-400">Uploading: marketing_copy.txt</p>
                <div className="w-48 h-2 bg-white/10 rounded-full mx-auto mt-3 overflow-hidden">
                  <div className="h-full bg-[#CCFF00] rounded-full animate-progress" />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="text-center animate-fade-in">
                <div className="w-20 h-20 rounded-2xl bg-[#00E5FF]/10 flex items-center justify-center mx-auto mb-4">
                  <Search className="h-10 w-10 text-[#00E5FF] animate-spin-slow" />
                </div>
                <p className="text-gray-400">Analyzing content with Gemini AI...</p>
                <div className="flex justify-center gap-1 mt-3">
                  {[0, 1, 2].map((i) => (
                    <div 
                      key={i} 
                      className="w-2 h-2 bg-[#00E5FF] rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="text-center animate-fade-in">
                <div className="w-20 h-20 rounded-2xl bg-[#CCFF00]/10 flex items-center justify-center mx-auto mb-4">
                  <Fingerprint className="h-10 w-10 text-[#CCFF00]" />
                </div>
                <p className="text-white font-mono text-lg mb-2">CFP-2025-X7K9M2</p>
                <p className="text-gray-500 text-sm">Unique fingerprint generated</p>
              </div>
            )}

            {step === 3 && (
              <div className="text-center animate-fade-in">
                <div className="w-20 h-20 rounded-2xl bg-[#CCFF00]/20 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-10 w-10 text-[#CCFF00]" />
                </div>
                <p className="text-[#CCFF00] font-semibold text-lg mb-2">Content Protected!</p>
                <p className="text-gray-500 text-sm">Now monitoring for unauthorized use</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Play/Pause button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
      >
        {isPlaying ? (
          <div className="flex gap-0.5">
            <div className="w-1 h-4 bg-white rounded-full" />
            <div className="w-1 h-4 bg-white rounded-full" />
          </div>
        ) : (
          <Play className="h-4 w-4 text-white" fill="white" />
        )}
      </button>
    </div>
  );
};

const VoiceMonitorDemo = () => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2500);

    return () => clearInterval(timer);
  }, [isPlaying]);

  // Waveform bars
  const WaveformBars = ({ active = false, color = '#CCFF00' }) => (
    <div className="flex items-center justify-center gap-[3px] h-12">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="w-1 rounded-full transition-all duration-150"
          style={{
            backgroundColor: color,
            height: active ? `${Math.random() * 100}%` : '20%',
            opacity: active ? 1 : 0.3,
            animation: active ? `waveform 0.5s ease-in-out infinite ${i * 0.05}s` : 'none',
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="relative">
      {/* Browser mockup */}
      <div className="bg-[#0A0A0F] rounded-xl border border-white/10 overflow-hidden shadow-2xl">
        {/* Browser header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#0F0F14] border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="bg-[#1a1a1f] rounded-lg px-4 py-1.5 text-xs text-gray-500 flex items-center gap-2">
              <Shield className="h-3 w-3 text-[#CCFF00]" />
              provenance.app/voice-monitor
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="p-6 min-h-[300px]">
          {step === 0 && (
            <div className="animate-fade-in">
              <div className="text-center mb-6">
                <Mic className="h-8 w-8 text-[#00E5FF] mx-auto mb-2" />
                <p className="text-white font-medium">Recording Voice Sample</p>
              </div>
              <div className="bg-[#0F0F14] rounded-xl p-4 border border-white/5">
                <WaveformBars active={true} color="#00E5FF" />
              </div>
              <p className="text-center text-gray-500 text-sm mt-3">Recording: 0:15 / 0:30</p>
            </div>
          )}

          {step === 1 && (
            <div className="animate-fade-in">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-[#CCFF00]/10 flex items-center justify-center mx-auto mb-3">
                  <Check className="h-8 w-8 text-[#CCFF00]" />
                </div>
                <p className="text-white font-medium">Voice Sample Registered</p>
                <p className="text-gray-500 text-sm">Creating voice fingerprint...</p>
              </div>
              <div className="bg-[#0F0F14] rounded-xl p-4 border border-[#CCFF00]/30">
                <WaveformBars active={false} color="#CCFF00" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <p className="text-white font-medium">Monitoring Platforms</p>
                <span className="text-xs text-[#CCFF00]">Live</span>
              </div>
              <div className="space-y-3">
                {['YouTube', 'TikTok', 'SoundCloud'].map((platform, i) => (
                  <div key={platform} className="flex items-center justify-between bg-[#0F0F14] rounded-lg p-3 border border-white/5">
                    <span className="text-gray-400">{platform}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
                      <span className="text-xs text-gray-500">Scanning...</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <p className="text-white font-medium">Voice Match Detected!</p>
                  <p className="text-gray-500 text-sm">92% match on TikTok</p>
                </div>
              </div>
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm">tiktok.com/@user/video/123</span>
                  <span className="text-red-400 font-bold">92%</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white text-xs">
                    Flag Violation
                  </Button>
                  <Button size="sm" variant="outline" className="text-xs border-white/20">
                    Review
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Play/Pause button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
      >
        {isPlaying ? (
          <div className="flex gap-0.5">
            <div className="w-1 h-4 bg-white rounded-full" />
            <div className="w-1 h-4 bg-white rounded-full" />
          </div>
        ) : (
          <Play className="h-4 w-4 text-white" fill="white" />
        )}
      </button>
    </div>
  );
};

export default function ProductDemo() {
  const [activeTab, setActiveTab] = useState('fingerprint');

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Tab buttons */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setActiveTab('fingerprint')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
            activeTab === 'fingerprint'
              ? 'bg-[#CCFF00] text-black'
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <Fingerprint className="h-5 w-5" />
          Content Fingerprinting
        </button>
        <button
          onClick={() => setActiveTab('voice')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
            activeTab === 'voice'
              ? 'bg-[#00E5FF] text-black'
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <Mic className="h-5 w-5" />
          Voice Monitor
        </button>
      </div>

      {/* Demo content */}
      <div className="relative">
        {activeTab === 'fingerprint' ? <FingerprintDemo /> : <VoiceMonitorDemo />}
      </div>
    </div>
  );
}
