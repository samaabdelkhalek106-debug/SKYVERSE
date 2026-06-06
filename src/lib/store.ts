import { Community, UserProfile, Post, LiveStream, DMRequest, UserRole, SocialHighlight } from './types';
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
      { id: 'user-leo', name: 'Leo', description: 'Precision dancer known for his sharp movements and charisma.', imageUrl: 'https://picsum.photos/seed/leo/400/400' }
    ],
    socialHighlights: [
      { id: 'sh1', platform: 'YouTube', url: 'https://youtube.com', previewUrl: 'https://picsum.photos/seed/yt1/600/400', title: 'BONFIRE - "Spark" Official MV' },
      { id: 'sh2', platform: 'Instagram', url: 'https://instagram.com', previewUrl: 'https://picsum.photos/seed/ig1/600/400', title: 'Behind the Scenes: Photobook Shoot' }
    ]
  }
];

const INITIAL_USERS: UserProfile[] = [
  { id: 'admin-ciel', username: 'CEO_CIEL', role: 'admin', isVerified: true, bio: 'Founding CEO of CIEL Entertainment.', avatarUrl: 'https://picsum.photos/seed/ceo/200' },
  { id: 'user-kael', username: 'Kael_Bonfire', role: 'artist', isVerified: true, bio: 'Main vocalist of BONFIRE.', avatarUrl: 'https://picsum.photos/seed/kael/200' },
  { id: 'fan-1', username: 'SkyFan_99', role: 'admin', isVerified: true, hasPremiumDM: true, bio: 'Just a dreamer.', avatarUrl: 'https://picsum.photos/seed/fan1/200' }
];

export class SkyverseStore {
  private communities: Community[] = [...INITIAL_COMMUNITIES];
  private posts: Post[] = [
    {
      id: 'p1',
      communityId: '1',
      authorId: 'user-kael',
      authorName: 'Kael',
      authorRole: 'artist',
      type: 'artist',
      content: 'New media content for you all!',
      imageUrl: 'https://picsum.photos/seed/content/800/600',
      createdAt: new Date().toISOString(),
      likes: 500,
      commentsCount: 20
    }
  ];
  private users: UserProfile[] = [...INITIAL_USERS];
  private appLogo: string = PlaceHolderImages.find(img => img.id === 'app-logo-main')?.imageUrl || '';

  getAppLogo() { return this.appLogo; }
  setAppLogo(logo: string) { this.appLogo = logo; }

  getCommunities() { return this.communities; }
  getCommunity(id: string) { return this.communities.find(c => c.id === id); }
  addCommunity(c: Community) { this.communities.push(c); }
  updateCommunity(id: string, data: Partial<Community>) {
    this.communities = this.communities.map(c => c.id === id ? { ...c, ...data } : c);
  }
  deleteCommunity(id: string) { this.communities = this.communities.filter(c => c.id !== id); }

  addPost(p: Post) { this.posts.unshift(p); }
  getPosts(communityId: string) { return this.posts.filter(p => p.communityId === communityId); }
  getAllPosts() { return [...this.posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); }

  getUsers() { return this.users; }
  getUser(id: string) { return this.users.find(u => u.id === id); }
  updateUserRole(userId: string, role: UserRole) { this.users = this.users.map(u => u.id === userId ? { ...u, role } : u); }
  updateUser(userId: string, data: Partial<UserProfile>) { this.users = this.users.map(u => u.id === userId ? { ...u, ...data } : u); }
}

export const store = new SkyverseStore();
