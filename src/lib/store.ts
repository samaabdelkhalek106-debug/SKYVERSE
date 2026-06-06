import { Community, UserProfile, Post, FanLetter, LiveStream, DMRequest, ChatMessage, UserRole, Member } from './types';
import { PlaceHolderImages } from './placeholder-images';

const INITIAL_COMMUNITIES: Community[] = [
  {
    id: '1',
    name: 'BONFIRE',
    slogan: 'Light up your heart!',
    description: 'The hottest group under CIEL Ent. Known for their explosive performances and soulful vocals.',
    logoUrl: PlaceHolderImages.find(i => i.id === 'bonfire-logo')?.imageUrl || '',
    bannerUrl: PlaceHolderImages.find(i => i.id === 'banner-default')?.imageUrl || '',
    membersInfo: 'Kael, Leo, Shin, Haru',
    artistIds: ['user-kael', 'user-leo'],
    members: [
      { id: 'user-kael', name: 'Kael', description: 'The power vocal who can reach any high note with ease.', imageUrl: 'https://picsum.photos/seed/kael/400/400' },
      { id: 'user-leo', name: 'Leo', description: 'Precision dancer known for his sharp movements and charisma.', imageUrl: 'https://picsum.photos/seed/leo/400/400' },
      { id: 'member-shin', name: 'Shin', description: 'Strategic rapper with a deep voice that commands the stage.', imageUrl: 'https://picsum.photos/seed/shin/400/400' },
      { id: 'member-haru', name: 'Haru', description: 'The visual center who brings a unique artistic flair to the group.', imageUrl: 'https://picsum.photos/seed/haru/400/400' }
    ],
    socialHighlights: [
      { platform: 'Instagram', url: '#', previewUrl: 'https://picsum.photos/seed/insta1/400/400' },
      { platform: 'YouTube', url: '#', previewUrl: 'https://picsum.photos/seed/yt1/400/225' }
    ]
  },
  {
    id: '2',
    name: 'X-HARE',
    slogan: 'Jump to the stars!',
    description: 'Dynamic and energetic performers who bridge the gap between pop and futuristic sounds.',
    logoUrl: PlaceHolderImages.find(i => i.id === 'x-hare-logo')?.imageUrl || '',
    bannerUrl: PlaceHolderImages.find(i => i.id === 'banner-default')?.imageUrl || '',
    membersInfo: 'Mina, Yuki, Sora',
    artistIds: ['user-mina'],
    members: [
      { id: 'user-mina', name: 'Mina', description: 'Experienced leader with a vision for the groups future.', imageUrl: 'https://picsum.photos/seed/mina/400/400' },
      { id: 'member-yuki', name: 'Yuki', description: 'Versatile vocalist with a sweet tone perfect for ballads.', imageUrl: 'https://picsum.photos/seed/yuki/400/400' },
      { id: 'member-sora', name: 'Sora', description: 'The youngest member with incredible energy and potential.', imageUrl: 'https://picsum.photos/seed/sora/400/400' }
    ]
  }
];

const INITIAL_POSTS: Post[] = [
  {
    id: 'p1',
    communityId: '1',
    authorId: 'user-kael',
    authorName: 'Kael',
    authorRole: 'artist',
    type: 'artist',
    content: 'Had a great practice today! Can\'t wait to see you all at the concert.',
    imageUrl: 'https://picsum.photos/seed/practice/600/400',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    likes: 1250,
    commentsCount: 45
  },
  {
    id: 'fl1',
    communityId: '1',
    authorId: 'fan-1',
    authorName: 'SkyFan_99',
    authorRole: 'fan',
    type: 'fanletter',
    content: 'Kael, your voice gives me so much strength! Keep shining!',
    recipientName: 'Kael',
    letterConfig: { background: 'bg-pink-100' },
    createdAt: new Date(Date.now() - 5000000).toISOString(),
    likes: 12,
    commentsCount: 1
  }
];

const INITIAL_LIVES: LiveStream[] = [
  {
    id: 'l1',
    communityId: '1',
    artistId: 'user-kael',
    artistName: 'Kael',
    title: 'Late Night Singing & Q&A',
    isLive: true,
    thumbnailUrl: 'https://picsum.photos/seed/live1/800/450',
    createdAt: new Date().toISOString()
  }
];

const INITIAL_USERS: UserProfile[] = [
  { id: 'admin-ciel', username: 'CEO_CIEL', role: 'admin', isVerified: true, bio: 'Founding CEO of CIEL Entertainment. Welcome to the Skyverse.', avatarUrl: 'https://picsum.photos/seed/ceo/200' },
  { id: 'user-kael', username: 'Kael_Bonfire', role: 'artist', isVerified: true, bio: 'Main vocalist of BONFIRE. Singing for the stars.', avatarUrl: 'https://picsum.photos/seed/kael/200' },
  { id: 'fan-1', username: 'SkyFan_99', role: 'admin', isVerified: true, hasPremiumDM: true, bio: 'Just a dreamer living in the CIEL world.', avatarUrl: 'https://picsum.photos/seed/fan1/200' }
];

export class SkyverseStore {
  private communities: Community[] = [...INITIAL_COMMUNITIES];
  private posts: Post[] = [...INITIAL_POSTS];
  private users: UserProfile[] = [...INITIAL_USERS];
  private lives: LiveStream[] = [...INITIAL_LIVES];
  private dmRequests: DMRequest[] = [
    { id: 'dm1', senderId: 'fan-1', senderName: 'SkyFan_99', receiverId: 'user-kael', receiverName: 'Kael', receiverAvatar: 'https://picsum.photos/seed/kael/100/100', status: 'accepted', createdAt: new Date().toISOString() }
  ];

  getCommunities() { return this.communities; }
  getCommunity(id: string) { return this.communities.find(c => c.id === id); }
  
  addCommunity(c: Community) { 
    this.communities.push(c); 
  }
  
  deleteCommunity(id: string) { 
    this.communities = this.communities.filter(c => c.id !== id); 
  }

  addPost(p: Post) { this.posts.unshift(p); }
  getPosts(communityId: string) { return this.posts.filter(p => p.communityId === communityId); }
  getAllPosts() { return [...this.posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); }
  
  getUsers() { return this.users; }
  getUser(id: string) { return this.users.find(u => u.id === id); }
  
  updateUserRole(userId: string, role: UserRole) { 
    this.users = this.users.map(u => u.id === userId ? { ...u, role } : u); 
  }

  updateUser(userId: string, data: Partial<UserProfile>) { this.users = this.users.map(u => u.id === userId ? { ...u, ...data } : u); }
  
  addLive(l: LiveStream) { this.lives.unshift(l); }
  getLives(communityId?: string) { return communityId ? this.lives.filter(l => l.communityId === communityId) : this.lives; }
  
  getDMRequests(userId: string) { return this.dmRequests.filter(r => r.senderId === userId || r.receiverId === userId); }
  addDMRequest(r: DMRequest) { this.dmRequests.push(r); }
}

export const store = new SkyverseStore();
