import { Community, UserProfile, Post, FanLetter, LiveStream, DMRequest, ChatMessage, UserRole, Member } from './types';
import { PlaceHolderImages } from './placeholder-images';

// Initial Mock Data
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
    id: 'p3',
    communityId: '1',
    authorId: 'admin-ciel',
    authorName: 'CEO_CIEL',
    authorRole: 'admin',
    type: 'announcement',
    content: 'BIG NEWS! BONFIRE\'s world tour dates have been released. Check the schedule now!',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    likes: 5400,
    commentsCount: 890
  },
  {
    id: 'p2',
    communityId: '1',
    authorId: 'fan-1',
    authorName: 'SkyFan_99',
    authorRole: 'admin',
    type: 'fan',
    content: 'BONFIRE best boys! Kael looked so cool today.',
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    likes: 34,
    commentsCount: 2
  },
  {
    id: 'p4',
    communityId: '2',
    authorId: 'user-mina',
    authorName: 'Mina',
    authorRole: 'artist',
    type: 'media',
    content: 'Behind the scenes from our latest MV shoot! 🐰✨',
    imageUrl: 'https://picsum.photos/seed/mv-shoot/600/800',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    likes: 890,
    commentsCount: 12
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
  },
  {
    id: 'l2',
    communityId: '2',
    artistId: 'user-mina',
    artistName: 'Mina',
    title: 'X-HARE Dance Practice (Uncut)',
    isLive: false,
    replayUrl: '#',
    thumbnailUrl: 'https://picsum.photos/seed/live2/800/450',
    createdAt: new Date(Date.now() - 172800000).toISOString()
  }
];

const INITIAL_USERS: UserProfile[] = [
  { id: 'admin-ciel', username: 'CEO_CIEL', role: 'admin', isVerified: true, bio: 'Founding CEO of CIEL Entertainment. Welcome to the Skyverse.', avatarUrl: 'https://picsum.photos/seed/ceo/200' },
  { id: 'user-kael', username: 'Kael_Bonfire', role: 'artist', isVerified: true, bio: 'Main vocalist of BONFIRE. Singing for the stars.', avatarUrl: 'https://picsum.photos/seed/kael/200' },
  { id: 'user-leo', username: 'Leo_Bonfire', role: 'artist', isVerified: true, bio: 'Main dancer of BONFIRE. Dancing with passion.', avatarUrl: 'https://picsum.photos/seed/leo/200' },
  { id: 'fan-1', username: 'SkyFan_99', role: 'admin', isVerified: true, hasPremiumDM: true, bio: 'Just a dreamer living in the CIEL world.', avatarUrl: 'https://picsum.photos/seed/fan1/200' }
];

export class SkyverseStore {
  private communities: Community[] = [...INITIAL_COMMUNITIES];
  private posts: Post[] = [...INITIAL_POSTS];
  private users: UserProfile[] = [...INITIAL_USERS];
  private fanLetters: FanLetter[] = [];
  private lives: LiveStream[] = [...INITIAL_LIVES];
  private dmRequests: DMRequest[] = [
    {
      id: 'dm1',
      senderId: 'fan-1',
      senderName: 'SkyFan_99',
      receiverId: 'user-kael',
      receiverName: 'Kael',
      receiverAvatar: 'https://picsum.photos/seed/kael/100/100',
      status: 'accepted',
      createdAt: new Date().toISOString()
    }
  ];

  getCommunities() { return this.communities; }
  getCommunity(id: string) { return this.communities.find(c => c.id === id); }
  updateCommunity(updated: Community) {
    this.communities = this.communities.map(c => c.id === updated.id ? updated : c);
  }
  addCommunity(c: Community) { this.communities.push(c); }
  deleteCommunity(id: string) { this.communities = this.communities.filter(c => c.id !== id); }

  getPosts(communityId: string) { return this.posts.filter(p => p.communityId === communityId); }
  getAllPosts() { return [...this.posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); }
  addPost(p: Post) { this.posts.unshift(p); }
  deletePost(id: string) { this.posts = this.posts.filter(p => p.id !== id); }

  getUsers() { return this.users; }
  getUser(id: string) { return this.users.find(u => u.id === id); }
  updateUser(userId: string, data: Partial<UserProfile>) {
    this.users = this.users.map(u => u.id === userId ? { ...u, ...data } : u);
  }
  updateUserRole(userId: string, role: UserRole) {
    this.users = this.users.map(u => u.id === userId ? { ...u, role } : u);
  }

  getFanLetters(communityId: string) { return this.fanLetters.filter(f => f.communityId === communityId); }
  addFanLetter(f: FanLetter) { this.fanLetters.unshift(f); }

  getLives(communityId?: string) { 
    if (communityId) return this.lives.filter(l => l.communityId === communityId); 
    return this.lives;
  }
  addLive(l: LiveStream) { this.lives.unshift(l); }

  getDMRequests(userId: string) { 
    return this.dmRequests.filter(r => r.senderId === userId || r.receiverId === userId); 
  }
  addDMRequest(r: DMRequest) { this.dmRequests.push(r); }
}

export const store = new SkyverseStore();
