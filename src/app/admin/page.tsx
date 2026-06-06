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

  const [newMember, setNewMember] = useState<Partial<Member>>({ name: '', role: '', imageUrl: '' });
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
      membersInfo: newCommunity.membersInfo || '',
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
    if (!newMember.name) return;
    const member: Member = {
      id: Math.random().toString(36).substr(2, 9),
      name: newMember.name || '',
      role: newMember.role || '',
      imageUrl: newMember.imageUrl || 'https://picsum.photos/seed/member/200'
    };
    setNewCommunity({ ...newCommunity, members: [...(newCommunity.members || []), member] });
    setNewMember({ name: '', role: '', imageUrl: '' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
                <CardDescription>Create a group and its members</CardDescription>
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
                    <Label>Description</Label>
                    <Textarea value={newCommunity.description} onChange={e => setNewCommunity({...newCommunity, description: e.target.value})} placeholder="Enter group bio..." />
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <UserPlus className="w-4 h-4" /> Add Member Profile
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="space-y-2">
                      <Label>Name</Label>
                      <Input value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})} placeholder="Member Name" />
                    </div>
                    <div className="space-y-2">
                      <Label>Role</Label>
                      <Input value={newMember.role} onChange={e => setNewMember({...newMember, role: e.target.value})} placeholder="Main Vocal" />
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1" onClick={() => fileInputRef.current?.click()}>
                        <ImageIcon className="w-4 h-4 mr-2" /> {newMember.imageUrl ? 'Photo Set' : 'Add Photo'}
                      </Button>
                      <Button onClick={handleAddMemberToNew} className="bg-accent text-white px-4">Add</Button>
                      <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept="image/*" />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {newCommunity.members?.map((m, i) => (
                      <div key={i} className="flex items-center gap-2 bg-slate-100 p-2 rounded-xl">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={m.imageUrl} />
                          <AvatarFallback>{m.name[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-bold">{m.name}</span>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => {
                          setNewCommunity({...newCommunity, members: newCommunity.members?.filter((_, idx) => idx !== i)});
                        }}>
                          <Trash2 className="w-3 h-3 text-red-500" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <Button onClick={handleCreateCommunity} className="w-full bg-primary hover:bg-primary/90 rounded-full h-11">
                  <Plus className="w-4 h-4 mr-2" /> Finalize & Create Community
                </Button>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              {communities.map(c => (
                <Card key={c.id} className="border-none shadow-sm rounded-2xl overflow-hidden flex flex-col md:flex-row">
                  <div className="w-full md:w-48 h-32 md:h-auto bg-slate-100 relative">
                    <img src={c.logoUrl} className="w-full h-full object-cover" alt={c.name} />
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-xl mb-1">{c.name}</h3>
                      <p className="text-sm text-muted-foreground italic mb-2">{c.slogan}</p>
                      <div className="flex -space-x-2 mt-2">
                        {c.members?.slice(0, 5).map((m, i) => (
                          <Avatar key={i} className="w-8 h-8 border-2 border-white">
                            <AvatarImage src={m.imageUrl} />
                            <AvatarFallback>{m.name[0]}</AvatarFallback>
                          </Avatar>
                        ))}
                        {(c.members?.length || 0) > 5 && (
                          <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">
                            +{(c.members?.length || 0) - 5}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" className="rounded-full">
                        <Edit className="w-4 h-4 mr-2" /> Edit
                      </Button>
                      <Button variant="destructive" size="sm" className="rounded-full" onClick={() => handleDeleteCommunity(c.id)}>
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-primary/5">
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Current Role</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map(u => (
                      <TableRow key={u.id}>
                        <TableCell className="font-medium">{u.username}</TableCell>
                        <TableCell className="capitalize">{u.role}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => {
                              store.updateUserRole(u.id, u.role === 'artist' ? 'fan' : 'artist');
                              setUsers(store.getUsers());
                              toast({ title: "Role Updated", description: `${u.username} is now a ${u.role === 'artist' ? 'fan' : 'artist'}.` });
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
