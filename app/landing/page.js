'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Shield, 
  Fingerprint, 
  Mic, 
  AlertTriangle, 
  Check, 
  ChevronRight,
  Zap,
  Eye,
  Lock,
  Bell,
  BarChart3,
  FileText,
  Image as ImageIcon,
  Music,
  Video,
  ArrowRight,
  Menu,
  X,
  Play
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ProductDemo from '@/components/landing/ProductDemo';

const features = [
  {
    icon: Fingerprint,
    title: 'Content Fingerprinting',
    description: 'Generate unique digital fingerprints for your AI-generated content. Each piece gets a unique ID that proves ownership.',
    color: '#CCFF00',
  },
  {
    icon: Mic,
    title: 'Voice & Likeness Monitor',
    description: 'Upload your voice sample and photo. We monitor platforms for unauthorized clones of your identity.',
    color: '#00E5FF',
  },
  {
    icon: Eye,
    title: 'Web Scanning',
    description: 'Scan the internet for copies of your content. Get alerts when potential matches are found.',
    color: '#CCFF00',
  },
  {
    icon: Bell,
    title: 'Real-time Alerts',
    description: 'Instant notifications when your content or voice appears somewhere unauthorized.',
    color: '#00E5FF',
  },
  {
    icon: BarChart3,
    title: 'Security Dashboard',
    description: 'Track your security score, view threat timelines, and manage all alerts in one place.',
    color: '#CCFF00',
  },
  {
    icon: Lock,
    title: 'Proof of Ownership',
    description: 'Timestamped fingerprints serve as proof that you created the content first.',
    color: '#00E5FF',
  },
];

const contentTypes = [
  { icon: FileText, label: 'AI Copy', desc: 'Articles, scripts, marketing' },
  { icon: ImageIcon, label: 'AI Images', desc: 'Artwork, designs, photos' },
  { icon: Music, label: 'AI Audio', desc: 'Voice overs, music, podcasts' },
  { icon: Video, label: 'AI Video', desc: 'Generated & edited videos' },
];

const steps = [
  {
    step: '01',
    title: 'Upload Your Content',
    description: 'Drag and drop your AI-generated content or paste text directly. We support images, audio, video, and text.',
  },
  {
    step: '02',
    title: 'Get Your Fingerprint',
    description: 'Our AI analyzes your content and generates a unique fingerprint ID that proves ownership.',
  },
  {
    step: '03',
    title: 'Monitor & Protect',
    description: 'We continuously scan for unauthorized use and alert you instantly when matches are found.',
  },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#05050A] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#05050A]/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/landing" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-[#CCFF00]" />
              <span className="font-bold text-xl">Provenance</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm text-gray-400 hover:text-white transition-colors">How it Works</a>
              <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" className="text-gray-300 hover:text-white">Log in</Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-[#CCFF00] text-black hover:bg-[#B3E600] font-semibold">
                  Get Started Free
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0A0F] border-t border-white/5">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-gray-400 hover:text-white py-2">Features</a>
              <a href="#how-it-works" className="block text-gray-400 hover:text-white py-2">How it Works</a>
              <a href="#pricing" className="block text-gray-400 hover:text-white py-2">Pricing</a>
              <div className="pt-4 space-y-2">
                <Link href="/login" className="block">
                  <Button variant="outline" className="w-full">Log in</Button>
                </Link>
                <Link href="/signup" className="block">
                  <Button className="w-full bg-[#CCFF00] text-black hover:bg-[#B3E600]">
                    Get Started Free
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#CCFF00]/5 via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#CCFF00]/5 rounded-full blur-[120px]" />
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
              <Zap className="h-4 w-4 text-[#CCFF00]" />
              <span className="text-sm text-gray-300">Protect your AI-generated content</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6">
              Your Content.{' '}
              <span className="text-[#CCFF00]">Your Proof.</span>
              <br />Your Protection.
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Provenance creates unique digital fingerprints for your AI-generated content, 
              monitors the web for unauthorized use, and helps you prove ownership.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="bg-[#CCFF00] text-black hover:bg-[#B3E600] font-semibold text-lg px-8 h-14 gap-2">
                  Start Protecting Free <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5 text-lg px-8 h-14">
                  See How It Works
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {[
                { value: '10K+', label: 'Contents Protected' },
                { value: '99.9%', label: 'Detection Rate' },
                { value: '<1min', label: 'Fingerprint Time' },
                { value: '24/7', label: 'Monitoring' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-[#CCFF00]">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Types */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-gray-500 mb-8">Protect all types of AI-generated content</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {contentTypes.map((type, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-400">
                <type.icon className="h-5 w-5" />
                <div>
                  <span className="font-medium text-white">{type.label}</span>
                  <span className="hidden sm:inline text-gray-500 ml-2">— {type.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything you need to protect your content
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From fingerprinting to monitoring to alerts — Provenance gives you complete 
              visibility and control over your AI-generated content.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <Card key={i} className="bg-[#0F0F14] border-white/5 hover:border-white/10 transition-colors">
                <CardContent className="p-6">
                  <div 
                    className="h-12 w-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <feature.icon className="h-6 w-6" style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0F]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/20 mb-6">
              <Play className="h-4 w-4 text-[#CCFF00]" />
              <span className="text-sm text-[#CCFF00]">Interactive Demo</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              See Provenance in Action
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Watch how easy it is to protect your content and monitor for unauthorized use
            </p>
          </div>

          <ProductDemo />
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0F]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How Provenance Works
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Three simple steps to protect your AI-generated content
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-[#CCFF00]/10 mb-4">{step.step}</div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 right-0 translate-x-1/2">
                    <ChevronRight className="h-8 w-8 text-white/10" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/signup">
              <Button size="lg" className="bg-[#CCFF00] text-black hover:bg-[#B3E600] font-semibold">
                Start Protecting Your Content
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Start free, upgrade as you grow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <Card className="bg-[#0F0F14] border-white/5">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-2">Starter</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">$0</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {['10 content fingerprints', '1 voice sample', 'Basic dashboard', 'Email alerts'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="h-4 w-4 text-[#CCFF00]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/signup">
                  <Button variant="outline" className="w-full border-white/20">Get Started</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="bg-[#0F0F14] border-[#CCFF00]/50 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#CCFF00] text-black text-xs font-semibold rounded-full">
                POPULAR
              </div>
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-2">Pro</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">$19</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {['100 content fingerprints', '5 voice samples', 'Advanced dashboard', 'Real-time alerts', 'Web scanning', 'Priority support'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="h-4 w-4 text-[#CCFF00]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/signup">
                  <Button className="w-full bg-[#CCFF00] text-black hover:bg-[#B3E600]">Get Started</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Enterprise Plan */}
            <Card className="bg-[#0F0F14] border-white/5">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-2">Enterprise</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">Custom</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {['Unlimited fingerprints', 'Unlimited voice samples', 'Custom integrations', 'API access', 'Dedicated support', 'SLA guarantee'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="h-4 w-4 text-[#CCFF00]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full border-white/20">Contact Sales</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#CCFF00]/10 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to protect your AI content?
          </h2>
          <p className="text-gray-400 mb-10 text-lg">
            Join thousands of creators who trust Provenance to safeguard their work.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-[#CCFF00] text-black hover:bg-[#B3E600] font-semibold text-lg px-10 h-14">
              Get Started Free
            </Button>
          </Link>
          <p className="mt-4 text-sm text-gray-500">No credit card required</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-[#CCFF00]" />
              <span className="font-bold">Provenance</span>
            </div>
            <div className="flex items-center gap-8 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <div className="text-sm text-gray-500">
              © 2025 Provenance. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
