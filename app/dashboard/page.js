'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Shield, 
  Fingerprint, 
  Mic, 
  AlertTriangle, 
  TrendingUp, 
  ChevronRight,
  FileText,
  Volume2,
  Plus,
  Loader2
} from 'lucide-react';
import { AuthProvider } from '@/lib/authContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import SecurityGauge from '@/components/ui/SecurityGauge';
import { calculateSecurityScore } from '@/lib/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

function DashboardContent() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalContent: 0, violations: 0, voiceAlerts: 0 });
  const [alerts, setAlerts] = useState([]);
  const [protectedContent, setProtectedContent] = useState([]);
  const [threatTimeline, setThreatTimeline] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch stats
      const statsRes = await fetch('/api?path=stats');
      const statsData = await statsRes.json();
      if (statsData.success) {
        setStats(statsData.data);
      }

      // Fetch alerts
      const alertsRes = await fetch('/api?path=alerts');
      const alertsData = await alertsRes.json();
      if (alertsData.success) {
        setAlerts(alertsData.data || []);
      }

      // Fetch protected content
      const contentRes = await fetch('/api?path=content');
      const contentData = await contentRes.json();
      if (contentData.success) {
        setProtectedContent(contentData.data || []);
      }

      // Fetch threat timeline
      const timelineRes = await fetch('/api?path=threat-timeline');
      const timelineData = await timelineRes.json();
      if (timelineData.success) {
        setThreatTimeline(timelineData.data || []);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const securityScore = calculateSecurityScore(
    protectedContent, 
    localStorage.getItem('provenance_voice_registered') === 'true',
    alerts
  );

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'medium': return <AlertTriangle className="h-4 w-4 text-[#00E5FF]" />;
      default: return <AlertTriangle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/fingerprint" className="flex-1 sm:flex-none">
          <Button className="gap-2 w-full sm:w-auto">
            <Fingerprint className="h-4 w-4" /> Fingerprint New Content
          </Button>
        </Link>
        <Link href="/voice-monitor" className="flex-1 sm:flex-none">
          <Button variant="outline" className="gap-2 w-full sm:w-auto">
            <Mic className="h-4 w-4" /> Upload Voice Sample
          </Button>
        </Link>
      </div>

      {/* Top Row - Score and Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Security Score */}
        <Card className="border-border fade-in stagger-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">Security Score</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <SecurityGauge score={securityScore} size={180} />
          </CardContent>
        </Card>

        {/* Content Violations */}
        <Card className="border-border fade-in stagger-2">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium">Content Violations</CardTitle>
              <div className="h-8 w-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                <FileText className="h-4 w-4 text-destructive" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-destructive">{stats.violations}</div>
            <p className="text-sm text-muted-foreground mt-1">Detected this month</p>
            <Link href="/fingerprint" className="text-sm text-primary hover:text-[#B3E600] flex items-center gap-1 mt-3">
              View all <ChevronRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        {/* Voice Matches */}
        <Card className="border-border fade-in stagger-3">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium">Voice Matches</CardTitle>
              <div className="h-8 w-8 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center">
                <Mic className="h-4 w-4 text-[#00E5FF]" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-[#00E5FF]">{stats.voiceAlerts}</div>
            <p className="text-sm text-muted-foreground mt-1">Pending review</p>
            <Link href="/voice-monitor" className="text-sm text-primary hover:text-[#B3E600] flex items-center gap-1 mt-3">
              View all <ChevronRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row - Chart and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Threat Timeline */}
        <Card className="border-border fade-in stagger-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-medium">Threat Timeline</CardTitle>
                <CardDescription>Threats detected over the last 30 days</CardDescription>
              </div>
              <TrendingUp className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              {threatTimeline.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={threatTimeline}>
                    <defs>
                      <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#CCFF00" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#CCFF00" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="date" 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12}
                      tickLine={false}
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="threats" 
                      stroke="#CCFF00" 
                      fillOpacity={1} 
                      fill="url(#colorThreats)" 
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-20" />
                    <p>No threat data yet</p>
                    <p className="text-sm">Start fingerprinting content to see trends</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Live Alerts Feed */}
        <Card className="border-border fade-in stagger-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-medium">Live Alerts Feed</CardTitle>
                <CardDescription>Recent security notifications</CardDescription>
              </div>
              <Shield className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {alerts.length > 0 ? (
                alerts.map((alert) => (
                  <div 
                    key={alert.id} 
                    className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                      !alert.read ? 'bg-primary/5' : 'bg-muted/30'
                    }`}
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {getSeverityIcon(alert.severity)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${!alert.read ? 'font-medium' : ''}`}>
                        {alert.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                        <span className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground capitalize">
                          {alert.type}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-48 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Shield className="h-12 w-12 mx-auto mb-2 opacity-20" />
                    <p>No alerts yet</p>
                    <p className="text-sm">Your content is being monitored</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AuthProvider>
      <DashboardLayout>
        <DashboardContent />
      </DashboardLayout>
    </AuthProvider>
  );
}
