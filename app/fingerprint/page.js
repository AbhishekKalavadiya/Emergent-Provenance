'use client';

import { useState, useCallback } from 'react';
import { 
  Fingerprint, 
  Upload, 
  FileText, 
  Image as ImageIcon, 
  Music, 
  Video, 
  Copy, 
  Check, 
  Search, 
  AlertTriangle, 
  Shield, 
  ExternalLink,
  X,
  Eye
} from 'lucide-react';
import { AuthProvider } from '@/lib/authContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockProtectedContent, generateFingerprintId } from '@/lib/mockData';

function FingerprintContent() {
  const [protectedContent, setProtectedContent] = useState(mockProtectedContent);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [generatedId, setGeneratedId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [scanningId, setScanningId] = useState(null);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'text': return <FileText className="h-4 w-4" />;
      case 'image': return <ImageIcon className="h-4 w-4" />;
      case 'audio': return <Music className="h-4 w-4" />;
      case 'video': return <Video className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'protected':
        return <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/30">Protected</Badge>;
      case 'possible_match':
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/30">Possible Match</Badge>;
      case 'confirmed_violation':
        return <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30">Confirmed Violation</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  }, []);

  const handleFileInput = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFile = (file) => {
    setUploadedFile(file);
    // Simulate fingerprint generation
    setTimeout(() => {
      const newId = generateFingerprintId();
      setGeneratedId(newId);
    }, 1000);
  };

  const copyToClipboard = (id) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleScanWeb = (contentId) => {
    setScanningId(contentId);
    // Simulate web scan
    setTimeout(() => {
      setScanningId(null);
      // Randomly update status for demo
      setProtectedContent(prev => prev.map(c => {
        if (c.id === contentId && c.status === 'protected') {
          return { ...c, status: Math.random() > 0.7 ? 'possible_match' : 'protected' };
        }
        return c;
      }));
    }, 3000);
  };

  const addToLibrary = () => {
    if (!uploadedFile || !generatedId) return;
    
    const fileType = uploadedFile.type.startsWith('image/') ? 'image' :
                     uploadedFile.type.startsWith('audio/') ? 'audio' :
                     uploadedFile.type.startsWith('video/') ? 'video' : 'text';
    
    const newContent = {
      id: Date.now().toString(),
      name: uploadedFile.name,
      type: fileType,
      dateRegistered: new Date().toISOString().split('T')[0],
      fingerprintId: generatedId,
      status: 'protected',
      fileSize: `${(uploadedFile.size / 1024 / 1024).toFixed(2)} MB`,
    };
    
    setProtectedContent([newContent, ...protectedContent]);
    setUploadedFile(null);
    setGeneratedId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <Fingerprint className="h-6 md:h-7 w-6 md:w-7 text-primary" />
          Content Fingerprinting
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mt-1">Protect your content with unique digital fingerprints</p>
      </div>

      {/* Upload Area */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-base">Register New Content</CardTitle>
          <CardDescription>Upload content to generate a unique fingerprint ID</CardDescription>
        </CardHeader>
        <CardContent>
          {!uploadedFile ? (
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                dragActive 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-muted-foreground/50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Upload className="h-7 w-7 text-primary" />
              </div>
              <p className="font-medium mb-1">Drag and drop your content here</p>
              <p className="text-sm text-muted-foreground mb-4">Supports .txt, .mp3, .jpg, .png, .mp4</p>
              <label>
                <Button variant="outline" className="gap-2" asChild>
                  <span><Upload className="h-4 w-4" /> Browse Files</span>
                </Button>
                <input
                  type="file"
                  accept=".txt,.mp3,.mp4,.jpg,.jpeg,.png,.wav"
                  className="hidden"
                  onChange={handleFileInput}
                />
              </label>
            </div>
          ) : (
            <div className="border border-border rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    {getTypeIcon(uploadedFile.type.split('/')[0])}
                  </div>
                  <div>
                    <p className="font-medium">{uploadedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => {setUploadedFile(null); setGeneratedId(null);}}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {generatedId ? (
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">Generated Fingerprint ID</p>
                  <div className="flex items-center gap-2">
                    <code className="text-lg font-mono font-bold text-primary">{generatedId}</code>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => copyToClipboard(generatedId)}
                    >
                      {copiedId === generatedId ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="bg-muted/50 rounded-lg p-4 flex items-center gap-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
                  <span className="text-sm">Generating fingerprint...</span>
                </div>
              )}

              {generatedId && (
                <div className="flex justify-end">
                  <Button onClick={addToLibrary} className="gap-2">
                    <Shield className="h-4 w-4" /> Add to Protected Library
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Protected Content Library */}
      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">Protected Content Library</CardTitle>
              <CardDescription>{protectedContent.length} items registered</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Content</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Fingerprint ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {protectedContent.map((content) => (
                  <tr key={content.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center">
                          {getTypeIcon(content.type)}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{content.name}</p>
                          <p className="text-xs text-muted-foreground">{content.fileSize}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm capitalize">{content.type}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-muted-foreground">{content.dateRegistered}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <code className="text-sm font-mono text-primary">{content.fingerprintId}</code>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-6 w-6"
                          onClick={() => copyToClipboard(content.fingerprintId)}
                        >
                          {copiedId === content.fingerprintId ? (
                            <Check className="h-3 w-3 text-green-500" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </Button>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(content.status)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        {(content.status === 'possible_match' || content.status === 'confirmed_violation') && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="gap-1 text-yellow-500 hover:text-yellow-400"
                            onClick={() => setSelectedMatch(content)}
                          >
                            <Eye className="h-3 w-3" /> View
                          </Button>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="gap-1"
                          onClick={() => handleScanWeb(content.id)}
                          disabled={scanningId === content.id}
                        >
                          {scanningId === content.id ? (
                            <>
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-primary"></div>
                              Scanning...
                            </>
                          ) : (
                            <><Search className="h-3 w-3" /> Scan</>
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-3">
            {protectedContent.map((content) => (
              <div key={content.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                      {getTypeIcon(content.type)}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{content.name}</p>
                      <p className="text-xs text-muted-foreground">{content.type} • {content.fileSize}</p>
                    </div>
                  </div>
                  {getStatusBadge(content.status)}
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{content.dateRegistered}</span>
                  <div className="flex items-center gap-1">
                    <code className="font-mono text-xs text-primary">{content.fingerprintId}</code>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6"
                      onClick={() => copyToClipboard(content.fingerprintId)}
                    >
                      {copiedId === content.fingerprintId ? (
                        <Check className="h-3 w-3 text-green-500" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2">
                  {(content.status === 'possible_match' || content.status === 'confirmed_violation') && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="flex-1 gap-1 text-yellow-500"
                      onClick={() => setSelectedMatch(content)}
                    >
                      <Eye className="h-3 w-3" /> View Match
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="flex-1 gap-1"
                    onClick={() => handleScanWeb(content.id)}
                    disabled={scanningId === content.id}
                  >
                    {scanningId === content.id ? (
                      <><div className="animate-spin rounded-full h-3 w-3 border-b-2 border-primary"></div> Scanning</>
                    ) : (
                      <><Search className="h-3 w-3" /> Scan Web</>
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Match Details Side Panel */}
      {selectedMatch && selectedMatch.matchDetails && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l border-border shadow-xl">
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Match Details</h2>
                <Button variant="ghost" size="icon" onClick={() => setSelectedMatch(null)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground mb-1">Your Content</p>
                  <p className="font-medium">{selectedMatch.name}</p>
                  <code className="text-xs text-primary">{selectedMatch.fingerprintId}</code>
                </div>

                <div className="flex items-center justify-center">
                  <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  </div>
                </div>

                <div className="p-4 rounded-lg border border-destructive/30 bg-destructive/5">
                  <p className="text-sm text-muted-foreground mb-1">Suspected Match</p>
                  <a 
                    href={selectedMatch.matchDetails.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-1 break-all"
                  >
                    {selectedMatch.matchDetails.url}
                    <ExternalLink className="h-3 w-3 flex-shrink-0" />
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-muted/50 text-center">
                    <p className="text-3xl font-bold text-destructive">{selectedMatch.matchDetails.similarity}%</p>
                    <p className="text-sm text-muted-foreground">Similarity Score</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50 text-center">
                    <p className="text-lg font-medium">{selectedMatch.matchDetails.detectedDate}</p>
                    <p className="text-sm text-muted-foreground">Detected</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-4">
                  <Button className="w-full gap-2 bg-destructive hover:bg-destructive/90">
                    <AlertTriangle className="h-4 w-4" /> Report Violation
                  </Button>
                  <Button variant="outline" className="w-full" onClick={() => setSelectedMatch(null)}>
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FingerprintPage() {
  return (
    <AuthProvider>
      <DashboardLayout>
        <FingerprintContent />
      </DashboardLayout>
    </AuthProvider>
  );
}
