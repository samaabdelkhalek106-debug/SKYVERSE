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
import { Plus, Trash2, Edit, Image as ImageIcon, CheckCircle2, Globe, Sparkles, UserPlus, X, Home as HomeIcon, Type, Palette, MousePointer2, Type as TypeIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [appLogo, setAppLogo] = useState('');
  const [heroImage, setHeroImage] = useState('');
  const [heroHeadline, setHeroHeadline] = useState('');
  const [heroSubtext, setHeroSubtext] = useState('');
  
  const [newCommunity, setNewCommunity] = useState<Partial<Community>>({
    name: '', slogan: '', description: '', logoUrl: '', bannerUrl: '', members: [], socialHighlights: [], nameColor: '#092a43', brandColor: '#d5e8f6', accentColor: '#092a43', joinButtonText: 'Join Community', fanLabelText: 'Fans', joinButtonTextColor: '#092a43', fanLabelTextColor: '#64748b'
  });

  const [editingCommunity, setEditingCommunity] = useState<Community | null>(null);

  const [memberDraft, setMemberDraft] = useState<Partial<Member>>({ name: '', description: '', imageUrl: '' });

  const appLogoInputRef = useRef<HTMLInputElement>(null);
  const heroImageInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const memberPhotoRef = useRef<HTMLInputElement>(null);
  const editLogoInputRef = useRef<HTMLInputElement>(null);
  const editBannerInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCommunities(store.getCommunities());
    setUsers(store.getUsers());
    setAppLogo(store.getAppLogo());
    setHeroImage(store.getHeroImageUrl());
    setHeroHeadline(store.getHeroHeadline());
    setHeroSubtext(store.getHeroSubtext());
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

  const handleHeroImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        store.setHeroImageUrl(result);
        setHeroImage(result);
        toast({ title: "Home Hero Updated", description: "The home page banner has been updated." });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveHeroText = () => {
    store.setHeroHeadline(heroHeadline);
    store.setHeroSubtext(heroSubtext);
    toast({ title: "Hero Text Saved", description: "Home page content has been updated." });
  };

  const handleAddMemberToDraft = () => {
    if (!memberDraft.name) {
      toast({ title: "Error", description: "Member name is required." });
      return;
    }
    const newMember: Member = {
      id: Math.random().toString(36).substr(2, 9),
      name: memberDraft.name || '',
      description: memberDraft.description || '',
      imageUrl: memberDraft.imageUrl || 'https://picsum.photos/seed/member/400/400'
    };
    setNewCommunity({ ...newCommunity, members: [...(newCommunity.members || []), newMember] });
    setMemberDraft({ name: '', description: '', imageUrl: '' });
  };

  const removeMemberFromDraft = (id: string) => {
    setNewCommunity({ ...newCommunity, members: newCommunity.members?.filter(m => m.id !== id) });
  };

  const handleMemberPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMemberDraft({ ...memberDraft, imageUrl: reader.result as string });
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
      artistIds: (newCommunity.members || []).map(m => m.id),
      members: newCommunity.members || [],
      socialHighlights: newCommunity.socialHighlights || [],
      nameColor: newCommunity.nameColor || '#092a43',
      brandColor: newCommunity.brandColor || '#d5e8f6',
      accentColor: newCommunity.accentColor || '#092a43',
      joinButtonText: newCommunity.joinButtonText || 'Join Community',
      fanLabelText: newCommunity.fanLabelText || 'Fans',
      joinButtonTextColor: newCommunity.joinButtonTextColor || '#092a43',
      fanLabelTextColor: newCommunity.fanLabelTextColor || '#64748b'
    };
    store.addCommunity(comm);
    setCommunities([...communities, comm]);
    setNewCommunity({ name: '', slogan: '', description: '', logoUrl: '', bannerUrl: '', members: [], socialHighlights: [], nameColor: '#092a43', brandColor: '#d5e8f6', accentColor: '#092a43', joinButtonText: 'Join Community', fanLabelText: 'Fans', joinButtonTextColor: '#092a43', fanLabelTextColor: '#64748b' });
    toast({ title: "Community Created", description: `${comm.name} is now live.` });
  };

  const handleUpdateCommunity = () => {
    if (!editingCommunity) return;
    store.updateCommunity(editingCommunity.id, editingCommunity);
    setCommunities(communities.map(c => c.id === editingCommunity.id ? editingCommunity : c));
    setEditingCommunity(null);
    toast({ title: "Community Updated", description: "Changes have been saved." });
  };

  const handleDeleteCommunity = (id: string) => {
    store.deleteCommunity(id);
    setCommunities(communities.filter(c => c.id !== id));
    toast({ title: "Community Deleted" });
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'banner', isEditing: boolean = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (isEditing && editingCommunity) {
          if (type === 'logo') setEditingCommunity({ ...editingCommunity, logoUrl: result });
          if (type === 'banner') setEditingCommunity({ ...editingCommunity, bannerUrl: result });
        } else {
          if (type === 'logo') setNewCommunity({ ...newCommunity, logoUrl: result });
          if (type === 'banner') setNewCommunity({ ...newCommunity, bannerUrl: result });
        }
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

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="rounded-[2rem] border-none shadow-xl overflow-hidden bg-white">
            <CardHeader className="bg-primary/10">
              <CardTitle className="flex items-center gap-2 text-accent"><Sparkles className="w-5 h-5" /> Global App Branding</CardTitle>
              <CardDescription>Upload your own app logo from your gallery.</CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="flex items-center gap-6">
                <Avatar className="w-20 h-20 rounded-2xl shadow-lg ring-4 ring-primary/20">
                  <AvatarImage src={appLogo} className="object-cover" />
                  <AvatarFallback>SKY</AvatarFallback>
                </Avatar>
                <div className="space-y-4">
                  <Button onClick={() => appLogoInputRef.current?.click()} className="bg-accent text-white rounded-full">
                    <ImageIcon className="w-4 h-4 mr-2" /> Change App Logo
                  </Button>
                  <input type="file" ref={appLogoInputRef} onChange={handleAppLogoChange} className="hidden" accept="image/*" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-none shadow-xl overflow-hidden bg-white">
            <CardHeader className="bg-primary/10">
              <CardTitle className="flex items-center gap-2 text-accent"><HomeIcon className="w-5 h-5" /> Home Page Hero</CardTitle>
              <CardDescription>Change the visual banner and text on the landing page.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-2xl shadow-lg ring-4 ring-primary/20 overflow-hidden bg-slate-100 shrink-0">
                  <img src={heroImage} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-4">
                  <Button onClick={() => heroImageInputRef.current?.click()} className="bg-accent text-white rounded-full">
                    <ImageIcon className="w-4 h-4 mr-2" /> Change Hero Image
                  </Button>
                  <input type="file" ref={heroImageInputRef} onChange={handleHeroImageChange} className="hidden" accept="image/*" />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Type className="w-4 h-4" /> Hero Headline</Label>
                  <Input value={heroHeadline} onChange={e => setHeroHeadline(e.target.value)} placeholder="e.g. Reach the Sky with Your Idols" />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Type className="w-4 h-4" /> Hero Subtext</Label>
                  <Textarea value={heroSubtext} onChange={e => setHeroSubtext(e.target.value)} placeholder="e.g. Connect directly with CIEL Entertainment artists..." className="min-h-[80px]" />
                </div>
                <Button onClick={handleSaveHeroText} className="w-full bg-primary text-accent hover:opacity-90">Save Hero Content</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="communities" className="space-y-6">
          <TabsList className="bg-white rounded-2xl p-1 shadow-sm">
            <TabsTrigger value="communities" className="rounded-xl px-8 font-bold">Communities</TabsTrigger>
            <TabsTrigger value="users" className="rounded-xl px-8 font-bold">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="communities" className="space-y-8">
            <Card className="rounded-[2.5rem] border-none shadow-xl bg-white">
              <CardContent className="p-8 space-y-8">
                <h2 className="text-2xl font-bold text-accent">Create New Community</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <Label className="font-bold">Group Name</Label>
                    <Input value={newCommunity.name} onChange={e => setNewCommunity({...newCommunity, name: e.target.value})} placeholder="e.g. SKYLINE" />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="font-bold">Join Button Text</Label>
                        <Input value={newCommunity.joinButtonText} onChange={e => setNewCommunity({...newCommunity, joinButtonText: e.target.value})} placeholder="e.g. Join Community" />
                      </div>
                      <div className="space-y-2">
                        <Label className="font-bold">Fans Label Text</Label>
                        <Input value={newCommunity.fanLabelText} onChange={e => setNewCommunity({...newCommunity, fanLabelText: e.target.value})} placeholder="e.g. Fans" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="font-bold flex items-center gap-2"><TypeIcon className="w-4 h-4" /> Join Text Color</Label>
                        <div className="flex items-center gap-3">
                          <Input type="color" value={newCommunity.joinButtonTextColor} onChange={e => setNewCommunity({...newCommunity, joinButtonTextColor: e.target.value})} className="w-12 h-10 p-1" />
                          <span className="text-xs font-mono text-muted-foreground">{newCommunity.joinButtonTextColor}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="font-bold flex items-center gap-2"><TypeIcon className="w-4 h-4" /> Fan Label Color</Label>
                        <div className="flex items-center gap-3">
                          <Input type="color" value={newCommunity.fanLabelTextColor} onChange={e => setNewCommunity({...newCommunity, fanLabelTextColor: e.target.value})} className="w-12 h-10 p-1" />
                          <span className="text-xs font-mono text-muted-foreground">{newCommunity.fanLabelTextColor}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="font-bold flex items-center gap-2"><Palette className="w-4 h-4" /> Name Color</Label>
                        <div className="flex items-center gap-3">
                          <Input type="color" value={newCommunity.nameColor} onChange={e => setNewCommunity({...newCommunity, nameColor: e.target.value})} className="w-12 h-10 p-1" />
                          <span className="text-xs font-mono text-muted-foreground">{newCommunity.nameColor}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="font-bold flex items-center gap-2"><MousePointer2 className="w-4 h-4" /> Brand Color</Label>
                        <div className="flex items-center gap-3">
                          <Input type="color" value={newCommunity.brandColor} onChange={e => setNewCommunity({...newCommunity, brandColor: e.target.value})} className="w-12 h-10 p-1" />
                          <span className="text-xs font-mono text-muted-foreground">{newCommunity.brandColor}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="font-bold flex items-center gap-2"><Palette className="w-4 h-4" /> Tabs & Accent Color</Label>
                        <div className="flex items-center gap-3">
                          <Input type="color" value={newCommunity.accentColor} onChange={e => setNewCommunity({...newCommunity, accentColor: e.target.value})} className="w-12 h-10 p-1" />
                          <span className="text-xs font-mono text-muted-foreground">{newCommunity.accentColor}</span>
                        </div>
                      </div>
                    </div>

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
                    {newCommunity.bannerUrl && <div className="h-16 w-full rounded-xl overflow-hidden mt-2"><img src={newCommunity.bannerUrl} className="w-full h-full object-cover" /></div>}
                  </div>
                </div>

                <div className="pt-8 border-t space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2"><UserPlus className="w-5 h-5 text-primary" /> Member Introductions</h3>
                  
                  <div className="bg-slate-50 p-6 rounded-3xl space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Member Name</Label>
                        <Input value={memberDraft.name} onChange={e => setMemberDraft({...memberDraft, name: e.target.value})} placeholder="e.g. J-Hope" />
                      </div>
                      <div className="space-y-2">
                        <Label>Photo</Label>
                        <Button variant="outline" onClick={() => memberPhotoRef.current?.click()} className="w-full">Upload Photo</Button>
                        <input type="file" ref={memberPhotoRef} onChange={handleMemberPhotoChange} className="hidden" accept="image/*" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Detailed Bio / Description</Label>
                      <Textarea value={memberDraft.description} onChange={e => setMemberDraft({...memberDraft, description: e.target.value})} placeholder="Write a charming introduction..." className="min-h-[100px]" />
                    </div>
                    <Button onClick={handleAddMemberToDraft} className="w-full bg-primary text-accent hover:opacity-90">Confirm & Add Member</Button>
                  </div>

                  {newCommunity.members && newCommunity.members.length > 0 && (
                    <div className="grid md:grid-cols-2 gap-4">
                      {newCommunity.members.map((m, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-white border border-primary/20 rounded-2xl">
                          <div className="flex items-center gap-3">
                            <Avatar><AvatarImage src={m.imageUrl} /></Avatar>
                            <div className="min-w-0">
                              <p className="font-bold text-sm truncate">{m.name}</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" onClick={() => removeMemberFromDraft(m.id)}><X className="w-4 h-4 text-red-500" /></Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button onClick={handleCreateCommunity} className="w-full bg-accent text-white rounded-full h-14 font-bold text-lg">Launch Community</Button>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <h2 className="text-2xl font-bold text-accent px-2">Manage Communities</h2>
              {communities.map(c => (
                <Card key={c.id} className="rounded-3xl border-none shadow-md overflow-hidden flex flex-col md:flex-row bg-white">
                  <div className="w-full md:w-48 h-32 md:h-auto"><img src={c.logoUrl} className="w-full h-full object-cover" /></div>
                  <div className="flex-1 p-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold" style={{ color: c.nameColor }}>{c.name}</h3>
                      <p className="text-sm text-muted-foreground">{c.slogan}</p>
                    </div>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="icon" className="rounded-full" onClick={() => setEditingCommunity(c)}><Edit className="w-4 h-4" /></Button>
                        </DialogTrigger>
                        {editingCommunity && editingCommunity.id === c.id && (
                          <DialogContent className="max-w-2xl rounded-3xl p-8">
                            <DialogHeader>
                              <DialogTitle className="text-2xl font-bold">Edit {editingCommunity.name}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-6 overflow-y-auto max-h-[70vh] pr-2">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Name</Label>
                                  <Input value={editingCommunity.name} onChange={e => setEditingCommunity({...editingCommunity, name: e.target.value})} />
                                </div>
                                <div className="space-y-2">
                                  <Label>Name Color</Label>
                                  <div className="flex items-center gap-2">
                                    <Input type="color" value={editingCommunity.nameColor} onChange={e => setEditingCommunity({...editingCommunity, nameColor: e.target.value})} className="w-12 h-10 p-1" />
                                    <span className="text-xs font-mono">{editingCommunity.nameColor}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Join Button Text</Label>
                                  <Input value={editingCommunity.joinButtonText} onChange={e => setEditingCommunity({...editingCommunity, joinButtonText: e.target.value})} />
                                </div>
                                <div className="space-y-2">
                                  <Label>Fans Label Text</Label>
                                  <Input value={editingCommunity.fanLabelText} onChange={e => setEditingCommunity({...editingCommunity, fanLabelText: e.target.value})} />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Join Text Color</Label>
                                  <div className="flex items-center gap-2">
                                    <Input type="color" value={editingCommunity.joinButtonTextColor} onChange={e => setEditingCommunity({...editingCommunity, joinButtonTextColor: e.target.value})} className="w-12 h-10 p-1" />
                                    <span className="text-xs font-mono">{editingCommunity.joinButtonTextColor}</span>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label>Fan Label Color</Label>
                                  <div className="flex items-center gap-2">
                                    <Input type="color" value={editingCommunity.fanLabelTextColor} onChange={e => setEditingCommunity({...editingCommunity, fanLabelTextColor: e.target.value})} className="w-12 h-10 p-1" />
                                    <span className="text-xs font-mono">{editingCommunity.fanLabelTextColor}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Brand Color (Join & Fans)</Label>
                                  <div className="flex items-center gap-2">
                                    <Input type="color" value={editingCommunity.brandColor} onChange={e => setEditingCommunity({...editingCommunity, brandColor: e.target.value})} className="w-12 h-10 p-1" />
                                    <span className="text-xs font-mono">{editingCommunity.brandColor}</span>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label>Tabs & Accent Color</Label>
                                  <div className="flex items-center gap-2">
                                    <Input type="color" value={editingCommunity.accentColor} onChange={e => setEditingCommunity({...editingCommunity, accentColor: e.target.value})} className="w-12 h-10 p-1" />
                                    <span className="text-xs font-mono">{editingCommunity.accentColor}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label>Slogan</Label>
                                <Input value={editingCommunity.slogan} onChange={e => setEditingCommunity({...editingCommunity, slogan: e.target.value})} />
                              </div>
                              <div className="space-y-2">
                                <Label>Description</Label>
                                <Textarea value={editingCommunity.description} onChange={e => setEditingCommunity({...editingCommunity, description: e.target.value})} />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Logo</Label>
                                  <Button variant="outline" onClick={() => editLogoInputRef.current?.click()} className="w-full">Change Logo</Button>
                                  <input type="file" ref={editLogoInputRef} onChange={e => handleImageFileChange(e, 'logo', true)} className="hidden" accept="image/*" />
                                </div>
                                <div className="space-y-2">
                                  <Label>Banner</Label>
                                  <Button variant="outline" onClick={() => editBannerInputRef.current?.click()} className="w-full">Change Banner</Button>
                                  <input type="file" ref={editBannerInputRef} onChange={e => handleImageFileChange(e, 'banner', true)} className="hidden" accept="image/*" />
                                </div>
                              </div>
                              <Button onClick={handleUpdateCommunity} className="w-full bg-accent text-white rounded-xl h-12">Save Changes</Button>
                            </div>
                          </DialogContent>
                        )}
                      </Dialog>
                      <Button variant="outline" size="icon" className="rounded-full" onClick={() => handleDeleteCommunity(c.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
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
