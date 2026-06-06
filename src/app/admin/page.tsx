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
import { Plus, Trash2, Edit, Save, UserPlus, Image as ImageIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [editingCommunity, setEditingCommunity] = useState<Community | null>(null);
  
  // Form State
  const [newCommunity, setNewCommunity] = useState<Partial<Community>>({
    name: '', slogan: '', description: '', logoUrl: '', bannerUrl: '', membersInfo: '', members: []
  });

  const [newMember, setNewMember] = useState<Partial<Member>>({ name: '', description: '', imageUrl: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCommunities(store.getCommunities());
    setUsers(store.getUsers());
  }, []);

  const handleCreateCommunity = () => {
    if (!newCommunity.name) return;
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

  const handleMemberFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewMember({ ...newMember, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <AppShell userRole="admin">
      <div className="p-4 md:p-8">
        <h1 className="text-3xl font-bold font-headline mb-8 text-accent">Admin Dashboard</h1>

        <Tabs defaultValue="communities" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-xl shadow-sm">
            <TabsTrigger value="communities" className="rounded-lg">Communities</TabsTrigger>
            <TabsTrigger value="users" className="rounded-lg">User Roles</TabsTrigger>
          </TabsList>

          <TabsContent value="communities" className="space-y-6">
            <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
              <CardHeader className="bg-primary/5">
                <CardTitle className="text-xl">Launch New Community</CardTitle>
                <CardDescription>Create a group and add its member profiles</CardDescription>
              </CardHeader>
              <CardContent className="p-6 grid gap-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Group Name</Label>
                    <Input value={newCommunity.name} onChange={e => setNewCommunity({...newCommunity, name: e.target.value})} placeholder="e.g. CIEL STARS" />
                  </div>
                  <div className="space-y-2">
                    <Label>Slogan</Label>
                    <Input value={newCommunity.slogan} onChange={e => setNewCommunity({...newCommunity, slogan: e.target.value})} placeholder="e.g. Reach for the sky!" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Group Description</Label>
                    <Textarea value={newCommunity.description} onChange={e => setNewCommunity({...newCommunity, description: e.target.value})} placeholder="Enter general group bio..." />
                  </div>
                </div>

                <div className="border-t pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold flex items-center gap-2 text-lg">
                      <UserPlus className="w-5 h-5 text-accent" /> Add Member Profile
                    </h3>
                    <Badge variant="outline" className="text-xs">
                      {newCommunity.members?.length || 0} Members added
                    </Badge>
                  </div>
                  
                  <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Member Name</Label>
                        <Input value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})} placeholder="Full Name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Photo</Label>
                        <div className="flex gap-2">
                          <Button variant="outline" className="flex-1 justify-start gap-2" onClick={() => fileInputRef.current?.click()}>
                            <ImageIcon className="w-4 h-4" /> {newMember.imageUrl ? 'Photo Selected' : 'Choose File'}
                          </Button>
                          <input type="file" ref={fileInputRef} className="hidden" onChange={handleMemberFileChange} accept="image/*" />
                          {newMember.imageUrl && (
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={newMember.imageUrl} />
                              <AvatarFallback>?</AvatarFallback>
                            </Avatar>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Member Description Box</Label>
                      <Textarea 
                        value={newMember.description} 
                        onChange={e => setNewMember({...newMember, description: e.target.value})} 
                        placeholder="Tell the fans about this member..."
                        className="min-h-[100px] bg-white"
                      />
                    </div>
                    <Button onClick={handleAddMemberToNew} className="w-full bg-accent text-white hover:opacity-90">
                      Confirm & Add This Member
                    </Button>
                  </div>

                  {newCommunity.members && newCommunity.members.length > 0 && (
                    <div className="mt-6">
                      <Label className="mb-2 block">Added Members Queue:</Label>
                      <div className="flex flex-wrap gap-3">
                        {newCommunity.members.map((m, i) => (
                          <div key={i} className="flex items-center gap-3 bg-white border border-primary/20 p-2 pr-4 rounded-2xl shadow-sm">
                            <Avatar className="w-10 h-10 shadow-sm">
                              <AvatarImage src={m.imageUrl} />
                              <AvatarFallback>{m.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold">{m.name}</span>
                              <span className="text-[10px] text-muted-foreground truncate max-w-[100px]">{m.description}</span>
                            </div>
                            <Button variant="ghost" size="icon" className="h-7 w-7 ml-2 text-red-500 hover:bg-red-50" onClick={() => {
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

                <div className="pt-4">
                  <Button onClick={handleCreateCommunity} className="w-full bg-primary hover:bg-primary/90 rounded-full h-12 text-lg font-bold">
                    <Plus className="w-5 h-5 mr-2" /> Finalize & Create Community
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <h2 className="text-xl font-bold px-2">Existing Communities</h2>
              {communities.map(c => (
                <Card key={c.id} className="border-none shadow-sm rounded-2xl overflow-hidden flex flex-col md:flex-row bg-white">
                  <div className="w-full md:w-56 h-40 md:h-auto bg-slate-100 relative">
                    <img src={c.logoUrl} className="w-full h-full object-cover" alt={c.name} />
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-2xl mb-1 text-accent">{c.name}</h3>
                      <p className="text-sm text-muted-foreground italic mb-3">{c.slogan}</p>
                      <p className="text-xs text-slate-500 line-clamp-2 mb-4">{c.description}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {c.members?.slice(0, 5).map((m, i) => (
                            <Avatar key={i} className="w-8 h-8 border-2 border-white">
                              <AvatarImage src={m.imageUrl} />
                              <AvatarFallback>{m.name[0]}</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-muted-foreground">
                          {c.members?.length || 0} Members
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-6">
                      <Button variant="outline" size="sm" className="rounded-full px-4 border-accent text-accent">
                        <Edit className="w-4 h-4 mr-2" /> Edit
                      </Button>
                      <Button variant="destructive" size="sm" className="rounded-full px-4" onClick={() => handleDeleteCommunity(c.id)}>
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-primary/10">
                    <TableRow>
                      <TableHead className="font-bold">User</TableHead>
                      <TableHead className="font-bold">Current Role</TableHead>
                      <TableHead className="font-bold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map(u => (
                      <TableRow key={u.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={u.avatarUrl} />
                              <AvatarFallback>{u.username[0]}</AvatarFallback>
                            </Avatar>
                            {u.username}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={u.role === 'admin' ? 'destructive' : u.role === 'artist' ? 'default' : 'secondary'} className="capitalize">
                            {u.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="rounded-full h-8" onClick={() => {
                              const newRole = u.role === 'artist' ? 'fan' : 'artist';
                              store.updateUserRole(u.id, newRole);
                              setUsers(store.getUsers());
                              toast({ title: "Role Updated", description: `${u.username} is now a ${newRole}.` });
                            }}>
                              Change to {u.role === 'artist' ? 'Fan' : 'Artist'}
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
