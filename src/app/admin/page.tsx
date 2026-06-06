'use client';

import { useState, useEffect, useRef } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { store } from '@/lib/store';
import { Community, UserProfile, Member } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2, Edit, Save, UserPlus, Image as ImageIcon, CheckCircle2, XCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [editingCommunity, setEditingCommunity] = useState<Community | null>(null);
  
  // Create Form State
  const [newCommunity, setNewCommunity] = useState<Partial<Community>>({
    name: '', slogan: '', description: '', logoUrl: '', bannerUrl: '', membersInfo: '', members: []
  });

  const [newMember, setNewMember] = useState<Partial<Member>>({ name: '', description: '', imageUrl: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCommunities(store.getCommunities());
    setUsers(store.getUsers());
  }, []);

  const handleCreateCommunity = () => {
    if (!newCommunity.name) {
      toast({ title: "Validation Error", description: "Community name is required.", variant: "destructive" });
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
      members: newCommunity.members || []
    };
    store.addCommunity(comm);
    setCommunities([...communities, comm]);
    setNewCommunity({ name: '', slogan: '', description: '', logoUrl: '', bannerUrl: '', membersInfo: '', members: [] });
    toast({ title: "Community Created", description: `Added ${comm.name} to SKYVERSE.` });
  };

  const handleDeleteCommunity = (id: string) => {
    store.deleteCommunity(id);
    setCommunities(communities.filter(c => c.id !== id));
    toast({ title: "Community Deleted" });
  };

  const handleAddMemberToNew = () => {
    if (!newMember.name) {
      toast({ title: "Missing Name", description: "Please enter a name for the member.", variant: "destructive" });
      return;
    }
    const member: Member = {
      id: Math.random().toString(36).substr(2, 9),
      name: newMember.name || '',
      description: newMember.description || '',
      imageUrl: newMember.imageUrl || `https://picsum.photos/seed/${Math.random()}/400/400`
    };
    setNewCommunity({ ...newCommunity, members: [...(newCommunity.members || []), member] });
    setNewMember({ name: '', description: '', imageUrl: '' });
    toast({ title: "Member Added", description: `Ready to create ${member.name}.` });
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'banner' | 'member') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (type === 'logo') setNewCommunity({ ...newCommunity, logoUrl: result });
        if (type === 'banner') setNewCommunity({ ...newCommunity, bannerUrl: result });
        if (type === 'member') setNewMember({ ...newMember, imageUrl: result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <AppShell userRole="admin">
      <div className="p-4 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-accent">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your SKYVERSE communities, members, and user roles.</p>
          </div>
          <Badge className="w-fit bg-primary text-primary-foreground text-lg py-2 px-6 rounded-2xl shadow-sm border-none">
            <CheckCircle2 className="w-5 h-5 mr-2" /> Administrator Mode
          </Badge>
        </div>

        <Tabs defaultValue="communities" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-2xl shadow-sm h-14 w-full md:w-auto">
            <TabsTrigger value="communities" className="rounded-xl px-8 font-bold h-full">Communities</TabsTrigger>
            <TabsTrigger value="users" className="rounded-xl px-8 font-bold h-full">User Roles</TabsTrigger>
          </TabsList>

          <TabsContent value="communities" className="space-y-12">
            {/* Community Creation Card */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
              <CardHeader className="bg-primary/10 border-b border-primary/20 pb-8">
                <CardTitle className="text-2xl font-bold text-accent">Launch New Community</CardTitle>
                <CardDescription>Upload visuals and build the identity for a new fandom space.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-10">
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-accent font-bold">Group Name</Label>
                      <Input value={newCommunity.name} onChange={e => setNewCommunity({...newCommunity, name: e.target.value})} placeholder="e.g. SKYLINE" className="rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-accent font-bold">Slogan</Label>
                      <Input value={newCommunity.slogan} onChange={e => setNewCommunity({...newCommunity, slogan: e.target.value})} placeholder="e.g. Beyond the horizon" className="rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-accent font-bold">Brand Logo</Label>
                      <div className="flex gap-4">
                        <Button variant="outline" className="flex-1 rounded-xl h-12 border-primary" onClick={() => logoInputRef.current?.click()}>
                          <ImageIcon className="w-4 h-4 mr-2" /> Select Logo
                        </Button>
                        {newCommunity.logoUrl && <Avatar className="w-12 h-12 rounded-xl"><AvatarImage src={newCommunity.logoUrl} /></Avatar>}
                        <input type="file" ref={logoInputRef} className="hidden" onChange={e => handleImageFileChange(e, 'logo')} accept="image/*" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-accent font-bold">Banner Image</Label>
                      <div className="flex flex-col gap-3">
                         <Button variant="outline" className="w-full rounded-xl h-12 border-primary" onClick={() => bannerInputRef.current?.click()}>
                          <ImageIcon className="w-4 h-4 mr-2" /> Select Banner
                        </Button>
                        {newCommunity.bannerUrl && <div className="h-20 w-full rounded-xl overflow-hidden border border-primary/20 shadow-inner relative"><img src={newCommunity.bannerUrl} className="w-full h-full object-cover" /></div>}
                        <input type="file" ref={bannerInputRef} className="hidden" onChange={e => handleImageFileChange(e, 'banner')} accept="image/*" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-accent font-bold">Group Description</Label>
                      <Textarea value={newCommunity.description} onChange={e => setNewCommunity({...newCommunity, description: e.target.value})} placeholder="Tell the story of this community..." className="rounded-xl min-h-[100px]" />
                    </div>
                  </div>
                </div>

                {/* Member Builder */}
                <div className="border-t pt-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold flex items-center gap-2 text-accent">
                      <UserPlus className="w-6 h-6 text-primary" /> Member Introductions
                    </h3>
                  </div>
                  
                  <div className="bg-slate-50 p-8 rounded-[2rem] border-2 border-dashed border-primary/30 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Member Name</Label>
                        <Input value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})} placeholder="Full Name" className="bg-white rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label>Intro Photo</Label>
                        <div className="flex gap-4">
                          <Button variant="outline" className="flex-1 rounded-xl bg-white" onClick={() => fileInputRef.current?.click()}>
                            <ImageIcon className="w-4 h-4 mr-2" /> Choose Photo
                          </Button>
                          {newMember.imageUrl && <Avatar className="w-12 h-12"><AvatarImage src={newMember.imageUrl} /></Avatar>}
                          <input type="file" ref={fileInputRef} className="hidden" onChange={e => handleImageFileChange(e, 'member')} accept="image/*" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Introduction Bio</Label>
                      <Textarea 
                        value={newMember.description} 
                        onChange={e => setNewMember({...newMember, description: e.target.value})} 
                        placeholder="A short profile bio for this member..."
                        className="min-h-[100px] bg-white rounded-xl"
                      />
                    </div>
                    <Button onClick={handleAddMemberToNew} className="w-full bg-accent text-white hover:opacity-90 rounded-xl h-12 font-bold">
                      Add to Community List
                    </Button>
                  </div>

                  {newCommunity.members && newCommunity.members.length > 0 && (
                    <div className="mt-8 space-y-4">
                      <Label className="text-accent font-bold px-2">Members to be added:</Label>
                      <div className="flex flex-wrap gap-4">
                        {newCommunity.members.map((m, i) => (
                          <div key={i} className="flex items-center gap-3 bg-white border border-primary/30 p-3 rounded-2xl shadow-sm pr-4">
                            <Avatar className="w-12 h-12 shadow-sm rounded-xl">
                              <AvatarImage src={m.imageUrl} />
                              <AvatarFallback>{m.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-accent">{m.name}</span>
                              <span className="text-[10px] text-muted-foreground truncate max-w-[120px]">{m.description}</span>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 ml-2 text-red-500 hover:bg-red-50" onClick={() => {
                              setNewCommunity({...newCommunity, members: newCommunity.members?.filter((_, idx) => idx !== i)});
                            }}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-8">
                  <Button onClick={handleCreateCommunity} className="w-full bg-primary hover:bg-primary/90 text-accent rounded-full h-16 text-xl font-bold shadow-lg border-2 border-primary/30">
                    <Plus className="w-6 h-6 mr-2" /> Create & Publish Community
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* List of Communities */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold px-4 text-accent">Active Communities</h2>
              <div className="grid gap-6">
                {communities.map(c => (
                  <Card key={c.id} className="border-none shadow-md rounded-[2rem] overflow-hidden flex flex-col md:flex-row bg-white hover:shadow-xl transition-shadow">
                    <div className="w-full md:w-64 h-48 md:h-auto bg-slate-100 relative group">
                      <img src={c.logoUrl} className="w-full h-full object-cover" alt={c.name} />
                      <div className="absolute inset-0 bg-accent/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <Button variant="secondary" size="sm" className="rounded-full"><ImageIcon className="w-4 h-4 mr-2" /> Change Logo</Button>
                      </div>
                    </div>
                    <div className="flex-1 p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                           <h3 className="font-bold text-3xl text-accent">{c.name}</h3>
                           <Badge variant="outline" className="border-accent text-accent">ID: {c.id}</Badge>
                        </div>
                        <p className="text-lg text-primary-foreground italic mb-4 font-medium">{c.slogan}</p>
                        <p className="text-sm text-slate-500 line-clamp-2 mb-6 leading-relaxed">{c.description}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex -space-x-3">
                            {c.members?.slice(0, 5).map((m, i) => (
                              <Avatar key={i} className="w-10 h-10 border-4 border-white shadow-sm">
                                <AvatarImage src={m.imageUrl} />
                                <AvatarFallback>{m.name[0]}</AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                          <span className="text-xs font-bold text-muted-foreground bg-slate-100 px-3 py-1 rounded-full">
                            {c.members?.length || 0} Members Onboarded
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-4 mt-8">
                        <Button variant="outline" className="rounded-full px-8 h-12 border-accent text-accent hover:bg-accent hover:text-white transition-all">
                          <Edit className="w-4 h-4 mr-2" /> Edit Community
                        </Button>
                        <Button variant="destructive" className="rounded-full px-8 h-12" onClick={() => handleDeleteCommunity(c.id)}>
                          <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-primary/20">
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="font-bold h-16 text-accent px-8">Platform User</TableHead>
                      <TableHead className="font-bold h-16 text-accent">Current Authorization</TableHead>
                      <TableHead className="font-bold h-16 text-accent text-right px-8">Management</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map(u => (
                      <TableRow key={u.id} className="border-slate-100 h-20">
                        <TableCell className="font-medium px-8">
                          <div className="flex items-center gap-4">
                            <Avatar className="w-10 h-10 ring-2 ring-primary/20 ring-offset-2">
                              <AvatarImage src={u.avatarUrl} />
                              <AvatarFallback>{u.username[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                               <span className="font-bold text-accent">{u.username}</span>
                               <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{u.id}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={u.role === 'admin' ? 'destructive' : u.role === 'artist' ? 'default' : 'secondary'} className="capitalize h-7 px-4 rounded-lg">
                            {u.role}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right px-8">
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" size="sm" className="rounded-full h-10 px-6 border-primary text-accent hover:bg-primary/10" onClick={() => {
                              const newRole = u.role === 'artist' ? 'fan' : 'artist';
                              store.updateUserRole(u.id, newRole);
                              setUsers(store.getUsers());
                              toast({ title: "Role Updated", description: `${u.username} is now a ${newRole}.` });
                            }}>
                              Switch to {u.role === 'artist' ? 'Fan' : 'Artist'}
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 text-muted-foreground hover:text-red-500">
                               <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
