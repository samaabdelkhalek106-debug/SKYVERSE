'use client';

import { useState, useEffect, useRef } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { store } from '@/lib/store';
import { Community, UserProfile, Member, SocialHighlight } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2, Edit, Image as ImageIcon, CheckCircle2, Globe, Sparkles } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [appLogo, setAppLogo] = useState('');
  
  const [newCommunity, setNewCommunity] = useState<Partial<Community>>({
    name: '', slogan: '', description: '', logoUrl: '', bannerUrl: '', members: [], socialHighlights: []
  });

  const appLogoInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCommunities(store.getCommunities());
    setUsers(store.getUsers());
    setAppLogo(store.getAppLogo());
  }, []);

  const handleAppLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        store.setAppLogo(result);
        setAppLogo(result);
        toast({ title: "App Logo Updated", description: "Your custom brand logo is now live." });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateCommunity = () => {
    if (!newCommunity.name) {
      toast({ title: "Error", description: "Name is required.", variant: "destructive" });
      return;
    }
    const comm: Community = {
      id: Math.random().toString(36).substr(2, 9),
      name: newCommunity.name || '',
      slogan: newCommunity.slogan || '',
      description: newCommunity.description || '',
      logoUrl: newCommunity.logoUrl || 'https://picsum.photos/seed/logo/200',
      bannerUrl: newCommunity.bannerUrl || 'https://picsum.photos/seed/banner/800/300',
      membersInfo: (newCommunity.members || []).map(m => m.name).join(', '),
      artistIds: [],
      members: newCommunity.members || [],
      socialHighlights: newCommunity.socialHighlights || []
    };
    store.addCommunity(comm);
    setCommunities([...communities, comm]);
    setNewCommunity({ name: '', slogan: '', description: '', logoUrl: '', bannerUrl: '', members: [], socialHighlights: [] });
    toast({ title: "Community Created" });
  };

  const handleDeleteCommunity = (id: string) => {
    store.deleteCommunity(id);
    setCommunities(communities.filter(c => c.id !== id));
    toast({ title: "Community Deleted" });
  };

  const handleAddSocial = () => {
    const highlight: SocialHighlight = {
      id: Math.random().toString(36).substr(2, 9),
      platform: 'YouTube',
      url: 'https://youtube.com',
      previewUrl: 'https://picsum.photos/seed/social/600/400',
      title: 'New Content Promotion'
    };
    setNewCommunity({ ...newCommunity, socialHighlights: [...(newCommunity.socialHighlights || []), highlight] });
    toast({ title: "Social Placeholder Added" });
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'banner') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (type === 'logo') setNewCommunity({ ...newCommunity, logoUrl: result });
        if (type === 'banner') setNewCommunity({ ...newCommunity, bannerUrl: result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <AppShell userRole="admin">
      <div className="p-4 md:p-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-accent">Admin Management</h1>
            <p className="text-muted-foreground">Customize your SKYVERSE experience.</p>
          </div>
          <Badge className="bg-primary text-accent px-4 py-2 rounded-full"><CheckCircle2 className="w-4 h-4 mr-2" /> Admin Mode</Badge>
        </div>

        {/* Global Branding Card */}
        <Card className="rounded-[2rem] border-none shadow-xl overflow-hidden bg-white">
          <CardHeader className="bg-primary/10">
            <CardTitle className="flex items-center gap-2 text-accent"><Sparkles className="w-5 h-5" /> Global App Branding</CardTitle>
            <CardDescription>Update your application's identity across the entire platform.</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex items-center gap-6">
              <Avatar className="w-24 h-24 rounded-2xl shadow-lg ring-4 ring-primary/20 ring-offset-4">
                <AvatarImage src={appLogo} className="object-cover" />
                <AvatarFallback>SKY</AvatarFallback>
              </Avatar>
              <div className="space-y-4">
                <Label className="text-lg font-bold">App Logo from Gallery</Label>
                <div className="flex gap-4">
                  <Button onClick={() => appLogoInputRef.current?.click()} className="bg-accent text-white rounded-full">
                    <ImageIcon className="w-4 h-4 mr-2" /> Upload New Logo
                  </Button>
                  <input type="file" ref={appLogoInputRef} onChange={handleAppLogoChange} className="hidden" accept="image/*" />
                </div>
                <p className="text-xs text-muted-foreground italic">Recommended: Square image, 512x512px</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="communities" className="space-y-6">
          <TabsList className="bg-white rounded-2xl p-1 shadow-sm">
            <TabsTrigger value="communities" className="rounded-xl px-8 font-bold">Communities</TabsTrigger>
            <TabsTrigger value="users" className="rounded-xl px-8 font-bold">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="communities" className="space-y-8">
            <Card className="rounded-[2.5rem] border-none shadow-xl bg-white">
              <CardContent className="p-8 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <Label className="font-bold">Group Name</Label>
                    <Input value={newCommunity.name} onChange={e => setNewCommunity({...newCommunity, name: e.target.value})} placeholder="e.g. SKYLINE" />
                    
                    <Label className="font-bold">Community Logo</Label>
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => logoInputRef.current?.click()} className="flex-1 rounded-xl">Choose Logo</Button>
                      <input type="file" ref={logoInputRef} onChange={e => handleImageFileChange(e, 'logo')} className="hidden" accept="image/*" />
                      {newCommunity.logoUrl && <Avatar className="w-10 h-10"><AvatarImage src={newCommunity.logoUrl} /></Avatar>}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="font-bold">Banner Image</Label>
                    <Button variant="outline" onClick={() => bannerInputRef.current?.click()} className="w-full rounded-xl">Upload Banner</Button>
                    <input type="file" ref={bannerInputRef} onChange={e => handleImageFileChange(e, 'banner')} className="hidden" accept="image/*" />
                    {newCommunity.bannerUrl && <div className="h-16 w-full rounded-xl overflow-hidden"><img src={newCommunity.bannerUrl} className="w-full h-full object-cover" /></div>}
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg flex items-center gap-2"><Globe className="w-5 h-5 text-primary" /> Social Highlights</h3>
                    <Button variant="ghost" onClick={handleAddSocial} className="text-primary font-bold">+ Add Link</Button>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">Promote your YouTube, Instagram, or TikTok content in the Highlights tab.</p>
                  {newCommunity.socialHighlights && newCommunity.socialHighlights.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {newCommunity.socialHighlights.map((sh, i) => (
                        <div key={i} className="bg-slate-50 p-2 rounded-xl border border-dashed border-primary">
                          <img src={sh.previewUrl} className="w-full h-16 object-cover rounded-lg mb-2" />
                          <p className="text-[10px] font-bold truncate">{sh.title}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button onClick={handleCreateCommunity} className="w-full bg-primary text-accent rounded-full h-14 font-bold text-lg">Create Community</Button>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              {communities.map(c => (
                <Card key={c.id} className="rounded-3xl border-none shadow-md overflow-hidden flex flex-col md:flex-row bg-white">
                  <div className="w-full md:w-48 h-32 md:h-auto"><img src={c.logoUrl} className="w-full h-full object-cover" /></div>
                  <div className="flex-1 p-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-accent">{c.name}</h3>
                      <p className="text-sm text-muted-foreground">{c.slogan}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" className="rounded-full"><Edit className="w-4 h-4" /></Button>
                      <Button variant="destructive" size="icon" className="rounded-full" onClick={() => handleDeleteCommunity(c.id)}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card className="rounded-3xl border-none shadow-xl bg-white overflow-hidden">
               <Table>
                <TableHeader className="bg-primary/10">
                  <TableRow>
                    <TableHead className="font-bold text-accent">User</TableHead>
                    <TableHead className="font-bold text-accent">Role</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map(u => (
                    <TableRow key={u.id}>
                      <TableCell className="font-bold">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8"><AvatarImage src={u.avatarUrl} /></Avatar>
                          {u.username}
                        </div>
                      </TableCell>
                      <TableCell><Badge variant="secondary" className="capitalize">{u.role}</Badge></TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => {
                          const newRole = u.role === 'artist' ? 'fan' : 'artist';
                          store.updateUserRole(u.id, newRole);
                          setUsers(store.getUsers());
                        }}>Switch to {u.role === 'artist' ? 'Fan' : 'Artist'}</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
               </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
