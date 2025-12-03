export interface CollectibleItem {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  dateAdded: number;
}

export interface WishlistItem {
  id: string;
  name: string;
  note: string;
  imageUrl?: string;
  isAcquired: boolean;
}

export type ViewState = 'inventory' | 'add' | 'wishlist' | 'profile' | 'public-profile' | 'profile-setup' | 'friends' | 'visiting-profile';

export interface GeneratedMetadata {
  name: string;
  category: string;
  description: string;
}

export interface UserProfile {
  id: string;
  name: string;
  nickname: string;
  email: string;
  avatarUrl: string;
  following: string[]; // List of IDs
}