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
  Loader2,
  Bell,
  X,
  ExternalLink,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { AuthProvider } from '@/lib/authContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SecurityGauge from '@/components/ui/SecurityGauge';
import { calculateSecurityScore } from '@/lib/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

function DashboardContent() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalContent: 0, violations: 0, voiceAlerts: 0 });
  const [alerts, setAlerts] = useState([]);
  const [protectedContent, setProtectedContent] = useState([]);
  const [threatTimeline, setThreatTimeline] = useState([]);
  const [selectedAlert, setSelectedAlert] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, alertsRes, contentRes, timelineRes] = await Promise.all([
        fetch('/api?path=stats'),
        fetch('/api?path=alerts'),
        fetch('/api?path=content'),
        fetch('/api?path=threat-timeline')
      ]);

      const [statsData, alertsData, contentData, timelineData] = await Promise.all([
        statsRes.json(),
        alertsRes.json(),
        contentRes.json(),
        timelineRes.json()
      ]);

      if (statsData.success) setStats(statsData.data);
      if (alertsData.success) setAlerts(alertsData.data || []);
      if (contentData.success) setProtectedContent(contentData.data || []);
      if (timelineData.success) setThreatTimeline(timelineData.data || []);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAlertAsRead = async (alertId) => {
    try {
      await fetch(`/api?path=alerts/${alertId}/read`, { method: 'POST' });
      setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, read: true } : a));
    } catch (error) {
      console.error('Failed to mark alert as read:', error);
    }
  };

  const dismissAlert = async (alertId) => {
    setAlerts(prev => prev.filter(a => a.id !== alertId));
    setSelectedAlert(null);
  };

  const securityScore = calculateSecurityScore(
    protectedContent, 
    localStorage.getItem('provenance_voice_registered') === 'true',
    alerts
  );

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-500 bg-red-500/10 border-red-500/30';
      case 'medium': return 'text-[#00E5FF] bg-[#00E5FF]/10 border-[#00E5FF]/30';
      default: return 'text-[#CCFF00] bg-[#CCFF00]/10 border-[#CCFF00]/30';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'medium': return <Bell className="h-4 w-4 text-[#00E5FF]" />;
      default: return <CheckCircle2 className="h-4 w-4 text-[#CCFF00]" />;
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
          <Button className="gap-2 w-full sm:w-auto bg-[#CCFF00] text-black hover:bg-[#B3E600]">
            <Fingerprint className="h-4 w-4" /> Fingerprint New Content
          </Button>
        </Link>
        <Link href="/voice-monitor" className="flex-1 sm:flex-none">
          <Button variant="outline" className="gap-2 w-full sm:w-auto border-[#00E5FF]/50 text-[#00E5FF] hover:bg-[#00E5FF]/10">
            <Mic className="h-4 w-4" /> Upload Voice Sample
          </Button>
        </Link>
      </div>

      {/* Top Row - Score and Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Security Score */}
        <Card className="border-border bg-card/50 backdrop-blur">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#CCFF00]" />
              Security Score
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center py-4">
            <SecurityGauge score={securityScore} size={180} />
          </CardContent>
        </Card>

        {/* Content Violations */}
        <Card className="border-border bg-card/50 backdrop-blur">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium">Content Violations</CardTitle>
              <div className="h-10 w-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-red-500" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold text-red-500">{stats.violations}</div>
            <p className="text-sm text-muted-foreground mt-1">Detected this month</p>
            <Link href="/fingerprint" className="inline-flex items-center gap-1 text-sm text-[#CCFF00] hover:text-[#B3E600] mt-4">
              View all <ChevronRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        {/* Voice Matches */}
        <Card className="border-border bg-card/50 backdrop-blur">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium">Voice Matches</CardTitle>
              <div className="h-10 w-10 rounded-xl bg-[#00E5FF]/10 flex items-center justify-center">
                <Mic className="h-5 w-5 text-[#00E5FF]" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold text-[#00E5FF]">{stats.voiceAlerts}</div>
            <p className="text-sm text-muted-foreground mt-1">Pending review</p>
            <Link href="/voice-monitor" className="inline-flex items-center gap-1 text-sm text-[#CCFF00] hover:text-[#B3E600] mt-4">
              View all <ChevronRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row - Chart and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Threat Timeline */}
        <Card className="border-border bg-card/50 backdrop-blur">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-medium flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#CCFF00]" />
                  Threat Timeline
                </CardTitle>
                <CardDescription>Last 30 days activity</CardDescription>
              </div>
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
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis 
                      dataKey="date" 
                      stroke="rgba(255,255,255,0.3)" 
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="rgba(255,255,255,0.3)" 
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#0F0F14', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        color: '#fff'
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
                    <TrendingUp className="h-12 w-12 mx-auto mb-3 opacity-20" />
                    <p className="font-medium">No threat data yet</p>
                    <p className="text-sm opacity-70">Start fingerprinting content to see trends</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Live Alerts Feed */}
        <Card className="border-border bg-card/50 backdrop-blur">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-medium flex items-center gap-2">
                  <Bell className="h-4 w-4 text-[#00E5FF]" />
                  Live Alerts
                </CardTitle>
                <CardDescription>
                  {alerts.filter(a => !a.read).length} unread notifications
                </CardDescription>
              </div>
              {alerts.length > 0 && (
                <Badge variant="outline" className="bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30">
                  {alerts.filter(a => !a.read).length} New
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              {alerts.length > 0 ? (
                alerts.slice(0, 5).map((alert) => (
                  <div 
                    key={alert.id} 
                    onClick={() => { setSelectedAlert(alert); markAlertAsRead(alert.id); }}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all hover:scale-[1.01] ${
                      !alert.read 
                        ? 'bg-white/5 border-white/10' 
                        : 'bg-transparent border-transparent hover:bg-white/5'
                    }`}
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {getSeverityIcon(alert.severity)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm line-clamp-2 ${!alert.read ? 'font-medium text-white' : 'text-gray-400'}`}>
                        {alert.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                        <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${getSeverityColor(alert.severity)}`}>
                          {alert.type}
                        </Badge>
                      </div>
                    </div>
                    {!alert.read && (
                      <div className="w-2 h-2 rounded-full bg-[#00E5FF] flex-shrink-0 mt-2" />
                    )}
                  </div>
                ))
              ) : (
                <div className="h-48 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Bell className="h-12 w-12 mx-auto mb-3 opacity-20" />
                    <p className="font-medium">No alerts yet</p>
                    <p className="text-sm opacity-70">Your content is being monitored</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#0F0F14] rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
            {/* Header */}
            <div className={`p-4 border-b border-white/10 ${
              selectedAlert.severity === 'high' ? 'bg-red-500/10' :
              selectedAlert.severity === 'medium' ? 'bg-[#00E5FF]/10' : 'bg-[#CCFF00]/10'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getSeverityIcon(selectedAlert.severity)}
                  <div>
                    <h3 className="font-semibold capitalize">{selectedAlert.type} Alert</h3>
                    <p className="text-xs text-muted-foreground">{selectedAlert.timestamp}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedAlert(null)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <p className="text-gray-300">{selectedAlert.message}</p>
              
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={getSeverityColor(selectedAlert.severity)}>
                  {selectedAlert.severity} severity
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {selectedAlert.type}
                </Badge>
              </div>

              {selectedAlert.url && (
                <a 
                  href={selectedAlert.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#00E5FF] hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  View source
                </a>
              )}
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-white/10 flex gap-3">
              {selectedAlert.type === 'content' && (
                <Link href="/fingerprint" className="flex-1">
                  <Button className="w-full bg-[#CCFF00] text-black hover:bg-[#B3E600]">
                    View Content
                  </Button>
                </Link>
              )}
              {selectedAlert.type === 'voice' && (
                <Link href="/voice-monitor" className="flex-1">
                  <Button className="w-full bg-[#00E5FF] text-black hover:bg-[#00B8D4]">
                    View Voice Alert
                  </Button>
                </Link>
              )}
              <Button 
                variant="outline" 
                className="flex-1 border-white/20"
                onClick={() => dismissAlert(selectedAlert.id)}
              >
                Dismiss
              </Button>
            </div>
          </div>
        </div>
      )}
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
