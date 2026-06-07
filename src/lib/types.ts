export type UserRole = 'fan' | 'artist' | 'admin';

export interface UserProfile {
  id: string;
  username: string;
  role: UserRole;
  isVerified: boolean;
  avatarUrl?: string;
  bannerUrl?: string;
  bio?: string;
  hasPremiumDM?: boolean;
  appLanguage?: string;
  preferredTranslationLanguage?: string;
}

export interface Member {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
}

export interface SocialHighlight {
  id: string;
  platform: 'Instagram' | 'YouTube' | 'TikTok' | 'Twitter';
  url: string;
  previewUrl: string;
  title: string;
}

export interface Community {
  id: string;
  name: string;
  slogan: string;
  description: string;
  logoUrl: string;
  bannerUrl: string;
  membersInfo: string;
  artistIds: string[];
  members?: Member[];
  socialHighlights?: SocialHighlight[];
  nameColor?: string;
  brandColor?: string;
  accentColor?: string;
  joinButtonText?: string;
  fanLabelText?: string;
  joinButtonTextColor?: string;
  fanLabelTextColor?: string;
}

export type PostType = 'highlight' | 'announcement' | 'fan' | 'artist' | 'media' | 'fanletter';

export interface Post {
  id: string;
  communityId: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  authorAvatar?: string;
  type: PostType;
  content: string;
  translatedContent?: string;
  imageUrl?: string;
  videoUrl?: string;
  createdAt: string;
  likes: number;
  commentsCount: number;
  recipientName?: string;
  letterConfig?: {
    background: string;
    stickers?: string[];
  };
}

export interface Moment {
  id: string;
  communityId: string;
  artistId: string;
  artistName: string;
  artistAvatar?: string;
  mediaUrl: string;
  type: 'image' | 'video';
  createdAt: string;
  likes: number;
  commentsCount: number;
}

export interface LiveStream {
  id: string;
  communityId: string;
  artistId: string;
  artistName: string;
  title: string;
  thumbnailUrl: string;
  isLive: boolean;
  videoUrl?: string;
  hasTranslation?: boolean;
}

export interface DMRequest {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  receiverAvatar?: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}
