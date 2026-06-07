import { Community, UserProfile, Post, LiveStream, DMRequest, UserRole, Moment } from './types';
import { PlaceHolderImages } from './placeholder-images';

const INITIAL_COMMUNITIES: Community[] = [
  {
    id: '1',
    name: 'BONFIRE',
    slogan: 'Light up your heart!',
    description: 'The hottest group under CIEL Ent. Known for their explosive performances and soulful vocals.',
    logoUrl: PlaceHolderImages.find(i => i.id === 'bonfire-logo')?.imageUrl || '',
    bannerUrl: PlaceHolderImages.find(i => i.id === 'banner-default')?.imageUrl || '',
    membersInfo: 'Kael, Leo',
    artistIds: ['user-kael', 'user-leo'],
    nameColor: '#092a43',
    brandColor: '#d5e8f6',
    accentColor: '#092a43',
    joinButtonText: 'Join Community',
    fanLabelText: 'Fans',
    joinButtonTextColor: '#092a43',
    fanLabelTextColor: '#64748b',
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
  { id: 'admin-ciel', username: 'CEO_CIEL', role: 'admin', isVerified: true, bio: 'Founding CEO of CIEL Entertainment.', avatarUrl: 'https://picsum.photos/seed/ceo/200', bannerUrl: 'https://picsum.photos/seed/ceo-banner/1200/400', appLanguage: 'English', preferredTranslationLanguage: 'English' },
  { id: 'user-kael', username: 'Kael_Bonfire', role: 'artist', isVerified: true, bio: 'Main vocalist of BONFIRE.', avatarUrl: 'https://picsum.photos/seed/kael/200', bannerUrl: 'https://picsum.photos/seed/kael-banner/1200/400', appLanguage: 'Korean', preferredTranslationLanguage: 'English' },
  { id: 'fan-1', username: 'SkyFan_99', role: 'admin', isVerified: true, hasPremiumDM: true, bio: 'Just a dreamer.', avatarUrl: 'https://picsum.photos/seed/fan1/200', bannerUrl: 'https://picsum.photos/seed/fan1-banner/1200/400', appLanguage: 'English', preferredTranslationLanguage: 'English' }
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
      content: '여러분, 새로운 미디어가 올라왔습니다! 확인해보세요.',
      translatedContent: 'Everyone, new media has been uploaded! Check it out.',
      imageUrl: 'https://picsum.photos/seed/content/800/600',
      createdAt: new Date().toISOString(),
      likes: 500,
      commentsCount: 20
    },
    {
      id: 'p2',
      communityId: '1',
      authorId: 'admin-ciel',
      authorName: 'CEO_CIEL',
      authorRole: 'admin',
      type: 'announcement',
      content: 'Welcome to SKYVERSE! We are excited to launch this new platform for fans and artists.',
      translatedContent: 'SKYVERSE에 오신 것을 환영합니다! 팬과 아티스트를 위한 이 새로운 플랫폼을 출시하게 되어 기쁩니다.',
      createdAt: new Date().toISOString(),
      likes: 1200,
      commentsCount: 45
    }
  ];
  private moments: Moment[] = [
    {
      id: 'm1',
      communityId: '1',
      artistId: 'user-kael',
      artistName: 'Kael',
      artistAvatar: 'https://picsum.photos/seed/kael/200',
      mediaUrl: 'https://picsum.photos/seed/moment1/1080/1920',
      type: 'image',
      createdAt: new Date().toISOString(),
      likes: 850,
      commentsCount: 120
    }
  ];
  private users: UserProfile[] = [...INITIAL_USERS];
  private lives: LiveStream[] = [
    { id: 'live-1', communityId: '1', artistId: 'user-kael', artistName: 'Kael', title: 'Afternoon Chat with Fans', thumbnailUrl: 'https://picsum.photos/seed/live1/600/400', isLive: true },
    { id: 'past-1', communityId: '1', artistId: 'user-kael', artistName: 'Kael', title: 'Last Week Concert Behind', thumbnailUrl: 'https://picsum.photos/seed/past1/600/400', isLive: false, hasTranslation: true, videoUrl: 'https://example.com/video.mp4' }
  ];
  private dmRequests: DMRequest[] = [
    { id: 'dm-1', senderId: 'fan-1', senderName: 'SkyFan_99', receiverId: 'user-kael', receiverName: 'Kael', receiverAvatar: 'https://picsum.photos/seed/kael/200', status: 'accepted', createdAt: new Date().toISOString() }
  ];
  private appLogo: string = PlaceHolderImages.find(img => img.id === 'app-logo-main')?.imageUrl || '';
  private heroImageUrl: string = 'https://picsum.photos/seed/skyverse/1200/600';
  private heroHeadline: string = 'Reach the Sky with Your Idols';
  private heroSubtext: string = 'Connect directly with CIEL Entertainment artists, watch exclusive lives, and join a global fandom.';

  getAppLogo() { return this.appLogo; }
  setAppLogo(logo: string) { this.appLogo = logo; }

  getHeroImageUrl() { return this.heroImageUrl; }
  setHeroImageUrl(url: string) { this.heroImageUrl = url; }

  getHeroHeadline() { return this.heroHeadline; }
  setHeroHeadline(text: string) { this.heroHeadline = text; }

  getHeroSubtext() { return this.heroSubtext; }
  setHeroSubtext(text: string) { this.heroSubtext = text; }

  getCommunities() { return this.communities; }
  getCommunity(id: string) { return this.communities.find(c => c.id === id); }
  addCommunity(c: Community) { this.communities.push(c); }
  updateCommunity(id: string, data: Partial<Community>) {
    this.communities = this.communities.map(c => c.id === id ? { ...c, ...data } : c);
  }
  deleteCommunity(id: string) { this.communities = this.communities.filter(c => c.id !== id); }

  addPost(p: Post) { this.posts.unshift(p); }
  deletePost(id: string) { this.posts = this.posts.filter(p => p.id !== id); }
  getPosts(communityId: string) { return this.posts.filter(p => p.communityId === communityId); }
  getAllPosts() { return [...this.posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); }

  getMoments(communityId: string) {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return this.moments.filter(m => m.communityId === communityId && new Date(m.createdAt) > twentyFourHoursAgo);
  }
  addMoment(m: Moment) { 
    this.moments.unshift({
      ...m,
      likes: 0,
      commentsCount: 0
    }); 
  }

  getUsers() { return this.users; }
  getUser(id: string) { return this.users.find(u => u.id === id); }
  updateUserRole(userId: string, role: UserRole) { this.users = this.users.map(u => u.id === userId ? { ...u, role } : u); }
  updateUser(userId: string, data: Partial<UserProfile>) { this.users = this.users.map(u => u.id === userId ? { ...u, ...data } : u); }

  getLives() { return this.lives; }
  getDMRequests(userId: string) { 
    return this.dmRequests.filter(dm => dm.senderId === userId || dm.receiverId === userId); 
  }
}

export const store = new SkyverseStore();
