import { Community, UserProfile, Post, FanLetter, LiveStream, DMRequest, ChatMessage, UserRole } from './types';
import { PlaceHolderImages } from './placeholder-images';

// Initial Mock Data
const INITIAL_COMMUNITIES: Community[] = [
  {
    id: '1',
    name: 'BONFIRE',
    slogan: 'Light up your heart!',
    description: 'The hottest group under CIEL Ent.',
    logoUrl: PlaceHolderImages.find(i => i.id === 'bonfire-logo')?.imageUrl || '',
    bannerUrl: PlaceHolderImages.find(i => i.id === 'banner-default')?.imageUrl || '',
    membersInfo: 'Kael, Leo, Shin, Haru',
    artistIds: ['user-kael', 'user-leo']
  },
  {
    id: '2',
    name: 'X-HARE',
    slogan: 'Jump to the stars!',
    description: 'Dynamic and energetic performers.',
    logoUrl: PlaceHolderImages.find(i => i.id === 'x-hare-logo')?.imageUrl || '',
    bannerUrl: PlaceHolderImages.find(i => i.id === 'banner-default')?.imageUrl || '',
    membersInfo: 'Mina, Yuki, Sora',
    artistIds: ['user-mina']
  },
  {
    id: '3',
    name: 'LUVIT',
    slogan: 'Sweet love for you!',
    description: 'Spreading love through music.',
    logoUrl: PlaceHolderImages.find(i => i.id === 'luvit-logo')?.imageUrl || '',
    bannerUrl: PlaceHolderImages.find(i => i.id === 'banner-default')?.imageUrl || '',
    membersInfo: 'Rina, Hana, Lia',
    artistIds: ['user-rina']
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
    createdAt: new Date().toISOString(),
    likes: 1250,
    commentsCount: 45
  },
  {
    id: 'p2',
    communityId: '1',
    authorId: 'fan-1',
    authorName: 'SkyFan_99',
    authorRole: 'fan',
    type: 'fan',
    content: 'BONFIRE best boys! Kael looked so cool today.',
    createdAt: new Date().toISOString(),
    likes: 34,
    commentsCount: 2
  }
];

const INITIAL_USERS: UserProfile[] = [
  { id: 'admin-ciel', username: 'CEO_CIEL', role: 'admin', isVerified: true, bio: 'Founding CEO of CIEL Entertainment. Welcome to the Skyverse.', avatarUrl: 'https://picsum.photos/seed/ceo/200' },
  { id: 'user-kael', username: 'Kael_Bonfire', role: 'artist', isVerified: true, bio: 'Main vocalist of BONFIRE. Singing for the stars.', avatarUrl: 'https://picsum.photos/seed/kael/200' },
  { id: 'fan-1', username: 'SkyFan_99', role: 'fan', isVerified: false, hasPremiumDM: true, bio: 'Just a dreamer living in the CIEL world.', avatarUrl: 'https://picsum.photos/seed/fan1/200' }
];

// Persistent-ish Mock Store (In-memory for session)
export class SkyverseStore {
  private communities: Community[] = [...INITIAL_COMMUNITIES];
  private posts: Post[] = [...INITIAL_POSTS];
  private users: UserProfile[] = [...INITIAL_USERS];
  private fanLetters: FanLetter[] = [];
  private lives: LiveStream[] = [];
  private dmRequests: DMRequest[] = [];

  getCommunities() { return this.communities; }
  getCommunity(id: string) { return this.communities.find(c => c.id === id); }
  updateCommunity(updated: Community) {
    this.communities = this.communities.map(c => c.id === updated.id ? updated : c);
  }
  addCommunity(c: Community) { this.communities.push(c); }
  deleteCommunity(id: string) { this.communities = this.communities.filter(c => c.id !== id); }

  getPosts(communityId: string) { return this.posts.filter(p => p.communityId === communityId); }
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

  getLives(communityId: string) { return this.lives.filter(l => l.communityId === communityId); }
  addLive(l: LiveStream) { this.lives.unshift(l); }

  getDMRequests(receiverId: string) { return this.dmRequests.filter(r => r.receiverId === receiverId); }
  addDMRequest(r: DMRequest) { this.dmRequests.push(r); }
  updateDMStatus(id: string, status: 'accepted' | 'rejected') {
    this.dmRequests = this.dmRequests.map(r => r.id === id ? { ...r, status } : r);
  }
}

export const store = new SkyverseStore();