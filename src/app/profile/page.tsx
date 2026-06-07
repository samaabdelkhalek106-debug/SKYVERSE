'use client';

import { useState, useEffect, useRef } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { store } from '@/lib/store';
import { UserProfile } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Edit2, Save, X, User, Camera, ShieldCheck, Heart, Image as ImageIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<UserProfile>>({});

  const currentUserId = 'fan-1';

  useEffect(() => {
    const profile = store.getUser(currentUserId);
    if (profile) {
      setUser(profile);
      setFormData(profile);
    }
  }, []);

  const handleSave = () => {
    if (!user) return;
    store.updateUser(currentUserId, formData);
    setUser({ ...user, ...formData } as UserProfile);
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your changes have been saved successfully."
    });
  };

  const handleCancel = () => {
    setFormData(user || {});
    setIsEditing(false);
  };

  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the banner click
    if (isEditing && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleBannerClick = () => {
    if (isEditing && bannerInputRef.current) {
      bannerInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatarUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, bannerUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (!user) return <div className="p-8 text-center">Loading profile...</div>;

  return (
    <AppShell userRole={user.role}>
      <div className="p-4 md:p-8 max-w-2xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold font-headline text-accent">My Profile</h1>
          {!isEditing && (
            <Button onClick={() => setIsEditing(true)} variant="outline" className="rounded-full gap-2 border-accent text-accent hover:bg-accent/5">
              <Edit2 className="w-4 h-4" /> Edit Profile
            </Button>
          )}
        </div>

        <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
          <div className="relative">
            {/* Banner Section */}
            <div 
              className={cn(
                "h-48 relative overflow-hidden group/banner",
                isEditing ? "cursor-pointer" : "cursor-default"
              )}
              onClick={handleBannerClick}
            >
              {(isEditing ? formData.bannerUrl : user.bannerUrl) ? (
                <img 
                  src={isEditing ? formData.bannerUrl : user.bannerUrl} 
                  className="w-full h-full object-cover" 
                  alt="Profile Banner" 
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-primary to-accent opacity-80" />
              )}
              
              {isEditing && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover/banner:opacity-100 transition-opacity">
                  <div className="bg-white/90 backdrop-blur p-3 rounded-2xl shadow-lg flex items-center gap-2">
                    <Camera className="text-accent w-5 h-5" />
                    <span className="font-bold text-xs text-accent">Change Cover</span>
                  </div>
                </div>
              )}
              <input type="file" ref={bannerInputRef} onChange={handleBannerFileChange} className="hidden" accept="image/*" />
            </div>

            {/* Avatar Section - Positioned relative to the card/banner */}
            <div className="absolute -bottom-12 left-8 z-20">
              <div className="relative group" onClick={handleImageClick}>
                <Avatar className={cn(
                  "w-28 h-28 border-4 border-white shadow-xl transition-all",
                  isEditing && "cursor-pointer ring-4 ring-primary/40"
                )}>
                  <AvatarImage 
                    src={isEditing ? formData.avatarUrl : user.avatarUrl} 
                    className="object-cover" 
                  />
                  <AvatarFallback className="bg-secondary text-accent text-2xl font-bold">
                    {user.username[0]}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="text-white w-6 h-6" />
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept="image/*"
                />
              </div>
            </div>
          </div>

          <CardContent className="pt-16 pb-8 px-8">
            {isEditing ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input 
                    id="username"
                    value={formData.username} 
                    onChange={e => setFormData({...formData, username: e.target.value})} 
                    className="rounded-xl border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea 
                    id="bio"
                    value={formData.bio} 
                    onChange={e => setFormData({...formData, bio: e.target.value})} 
                    className="rounded-xl border-slate-200 min-h-[100px] resize-none"
                    placeholder="Tell the world about yourself..."
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <Button onClick={handleSave} className="flex-1 rounded-full h-11 bg-accent text-accent-foreground hover:opacity-90 gap-2">
                    <Save className="w-4 h-4" /> Save Changes
                  </Button>
                  <Button onClick={handleCancel} variant="ghost" className="flex-1 rounded-full h-11 gap-2">
                    <X className="w-4 h-4" /> Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-2xl font-bold text-accent">{user.username}</h2>
                    {user.isVerified && <ShieldCheck className="w-5 h-5 text-blue-500 fill-blue-500/10" />}
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="bg-primary/20 text-accent hover:bg-primary/30 border-none capitalize">
                      {user.role}
                    </Badge>
                    {user.hasPremiumDM && (
                      <Badge variant="outline" className="border-yellow-500 text-yellow-600 flex items-center gap-1">
                        <Heart className="w-3 h-3 fill-yellow-500" /> Premium DM
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-3xl">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">About Me</h3>
                  <p className="text-slate-700 leading-relaxed">
                    {user.bio || "No bio yet. Tell the Skyverse about yourself!"}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center border-t pt-6">
                  <div>
                    <div className="font-bold text-xl text-accent">24</div>
                    <div className="text-xs text-muted-foreground">Posts</div>
                  </div>
                  <div>
                    <div className="font-bold text-xl text-accent">1.2k</div>
                    <div className="text-xs text-muted-foreground">Followers</div>
                  </div>
                  <div>
                    <div className="font-bold text-xl text-accent">85</div>
                    <div className="text-xs text-muted-foreground">Following</div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {!isEditing && (
          <div className="mt-8 space-y-4">
            <h3 className="font-bold text-lg text-accent px-2">Account Settings</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start rounded-2xl h-14 px-4 bg-white shadow-sm hover:bg-slate-50">
                <User className="w-5 h-5 mr-3 text-muted-foreground" />
                <span>Account Privacy</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start rounded-2xl h-14 px-4 bg-white shadow-sm hover:bg-slate-50">
                <ShieldCheck className="w-5 h-5 mr-3 text-muted-foreground" />
                <span>Security & Login</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}