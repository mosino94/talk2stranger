export type ThemeMode = 'light' | 'dark';
export type MatchMode = 'voice' | 'chat';
export type AppView = 'landing' | 'app' | 'info';
export type MainTab = 'home' | 'friends' | 'history' | 'settings';
export type SessionState = 'idle' | 'searching' | 'on_call' | 'chatting';

export interface StrangerProfile {
  id: string;
  name: string;
  anonymousLabel: string;
  country: string;
  flag: string;
  avatar: string;
  isAnonymousAvatar?: boolean;
  online: boolean;
  lastSeen?: string;
  interests: string[];
  trustScore: number;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'stranger' | 'system';
  text?: string;
  imageUrl?: string;
  time: string;
  status?: 'sent' | 'delivered' | 'read';
}

export interface FriendRequestItem {
  id: string;
  user: StrangerProfile;
  direction: 'received' | 'sent';
  timeAgo: string;
}

export interface HistoryItem {
  id: string;
  user: StrangerProfile;
  type: 'call' | 'chat';
  summary: string;
  duration: string;
  dateLabel: string;
}

export interface UserPreferences {
  language: string;
  region: string;
  interests: string[];
  hideIpRelay: boolean;
  profanityFilter: boolean;
  notifications: boolean;
  anonymousAvatarMode: boolean;
}
