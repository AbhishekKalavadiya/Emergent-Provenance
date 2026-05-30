'use client';

import { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Key,
  Moon,
  Sun,
  Globe,
  Trash2,
  Save,
  Mail
} from 'lucide-react';
import { AuthProvider, useAuth } from '@/lib/authContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function SettingsContent() {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    name: user?.name || '',
    email: user?.email || '',
    notifications: {
      emailAlerts: true,
      pushNotifications: true,
      weeklyReport: false,
      marketingEmails: false,
    },
    security: {
      twoFactorAuth: false,
      loginAlerts: true,
    },
    scanning: {
      autoScan: true,
      scanFrequency: 'daily',
      platforms: ['youtube', 'tiktok', 'soundcloud'],
    },
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // Mock save
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateNotification = (key, value) => {
    setSettings(prev => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: value }
    }));
  };

  const updateSecurity = (key, value) => {
    setSettings(prev => ({
      ...prev,
      security: { ...prev.security, [key]: value }
    }));
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <SettingsIcon className="h-7 w-7 text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="profile" className="gap-2">
            <User className="h-4 w-4" /> Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="h-4 w-4" /> Security
          </TabsTrigger>
          <TabsTrigger value="scanning" className="gap-2">
            <Globe className="h-4 w-4" /> Scanning
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-base">Profile Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="h-10 w-10 text-primary" />
                </div>
                <div>
                  <Button variant="outline" size="sm">Change Avatar</Button>
                  <p className="text-xs text-muted-foreground mt-1">JPG, PNG max 2MB</p>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Display Name</label>
                  <Input 
                    value={settings.name}
                    onChange={(e) => setSettings(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input 
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSave} className="gap-2">
                  {saved ? <><Save className="h-4 w-4" /> Saved!</> : <><Save className="h-4 w-4" /> Save Changes</>}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-base">Notification Preferences</CardTitle>
              <CardDescription>Control how you receive alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium">Email Alerts</p>
                  <p className="text-sm text-muted-foreground">Get notified about security threats via email</p>
                </div>
                <Switch 
                  checked={settings.notifications.emailAlerts}
                  onCheckedChange={(v) => updateNotification('emailAlerts', v)}
                />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive instant browser notifications</p>
                </div>
                <Switch 
                  checked={settings.notifications.pushNotifications}
                  onCheckedChange={(v) => updateNotification('pushNotifications', v)}
                />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium">Weekly Security Report</p>
                  <p className="text-sm text-muted-foreground">Get a summary of your security status</p>
                </div>
                <Switch 
                  checked={settings.notifications.weeklyReport}
                  onCheckedChange={(v) => updateNotification('weeklyReport', v)}
                />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">Marketing Emails</p>
                  <p className="text-sm text-muted-foreground">Product updates and tips</p>
                </div>
                <Switch 
                  checked={settings.notifications.marketingEmails}
                  onCheckedChange={(v) => updateNotification('marketingEmails', v)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-base">Security Settings</CardTitle>
              <CardDescription>Protect your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Switch 
                  checked={settings.security.twoFactorAuth}
                  onCheckedChange={(v) => updateSecurity('twoFactorAuth', v)}
                />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium">Login Alerts</p>
                  <p className="text-sm text-muted-foreground">Get notified of new sign-ins</p>
                </div>
                <Switch 
                  checked={settings.security.loginAlerts}
                  onCheckedChange={(v) => updateSecurity('loginAlerts', v)}
                />
              </div>
              <div className="py-3">
                <Button variant="outline" className="gap-2">
                  <Key className="h-4 w-4" /> Change Password
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-destructive/30 mt-6">
            <CardHeader>
              <CardTitle className="text-base text-destructive">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Delete Account</p>
                  <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                </div>
                <Button variant="destructive" className="gap-2">
                  <Trash2 className="h-4 w-4" /> Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Scanning Tab */}
        <TabsContent value="scanning">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-base">Web Scanning Preferences</CardTitle>
              <CardDescription>Configure how we scan for your content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium">Automatic Scanning</p>
                  <p className="text-sm text-muted-foreground">Automatically scan for matches</p>
                </div>
                <Switch 
                  checked={settings.scanning.autoScan}
                  onCheckedChange={(v) => setSettings(prev => ({
                    ...prev,
                    scanning: { ...prev.scanning, autoScan: v }
                  }))}
                />
              </div>
              <div className="py-3 border-b border-border">
                <p className="font-medium mb-3">Scan Frequency</p>
                <div className="flex gap-2">
                  {['hourly', 'daily', 'weekly'].map((freq) => (
                    <Button
                      key={freq}
                      variant={settings.scanning.scanFrequency === freq ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSettings(prev => ({
                        ...prev,
                        scanning: { ...prev.scanning, scanFrequency: freq }
                      }))}
                      className="capitalize"
                    >
                      {freq}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="py-3">
                <p className="font-medium mb-3">Platforms to Monitor</p>
                <div className="space-y-2">
                  {['YouTube', 'TikTok', 'SoundCloud', 'Instagram', 'Twitter/X'].map((platform) => (
                    <div key={platform} className="flex items-center justify-between py-2">
                      <span>{platform}</span>
                      <Switch 
                        checked={settings.scanning.platforms.includes(platform.toLowerCase().replace('/', ''))}
                        onCheckedChange={(v) => {
                          const key = platform.toLowerCase().replace('/', '');
                          setSettings(prev => ({
                            ...prev,
                            scanning: {
                              ...prev.scanning,
                              platforms: v 
                                ? [...prev.scanning.platforms, key]
                                : prev.scanning.platforms.filter(p => p !== key)
                            }
                          }));
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <AuthProvider>
      <DashboardLayout>
        <SettingsContent />
      </DashboardLayout>
    </AuthProvider>
  );
}
