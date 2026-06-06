export type UserRole = 'fan' | 'artist' | 'admin';

export interface UserProfile {
  id: string;
  username: string;
  role: UserRole;
  isVerified: boolean;
  avatarUrl?: string;
  bio?: string;
  hasPremiumDM?: boolean;
}

export interface Member {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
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
  socialHighlights?: { platform: string; url: string; previewUrl: string }[];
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
  imageUrl?: string;
  videoUrl?: string;
  createdAt: string;
  likes: number;
  commentsCount: number;
  recipientName?: string;
  letterConfig?: {
    background: string;
    stickerUrls?: string[];
  };
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface FanLetter {
  id: string;
  communityId: string;
  fanId: string;
  fanName: string;
  recipientMemberId: string;
  recipientMemberName: string;
  content: string;
  background: string;
  stickers: string[];
  imageUrl?: string;
  createdAt: string;
}

export interface LiveStream {
  id: string;
  communityId: string;
  artistId: string;
  artistName: string;
  title: string;
  isLive: boolean;
  replayUrl?: string;
  thumbnailUrl: string;
  createdAt: string;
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

export interface ChatMessage {
  id: string;
  requestId: string;
  senderId: string;
  content: string;
  createdAt: string;
}
