
export interface Author {
  id: string;
  name: string;
  username: string;
  avatar: string;
  verified?: boolean;
}

export interface Post {
  id: string;
  author: Author;
  content: string;
  timestamp: string;
  likes: number;
  replies: number;
  images: string[];
  itemCount?: string;
  tags?: string[];
}

export interface Connection {
  id: string;
  name: string;
  role: string;
  avatar: string;
  verified: boolean;
  followers: number;
  projects: number;
}

export interface Reminder {
  id: string;
  text: string;
  completed: boolean;
  isHighlighted: boolean;
  timestamp: number;
}

export interface PrintRequest {
  id: string;
  fileName: string;
  printerName: string;
  pages: string;
  isColor: boolean;
  isDuplex: boolean;
  totalPrice: number;
  status: 'pending' | 'printing' | 'ready' | 'cancelled';
  timestamp: number;
  archived?: boolean;
}

export interface SidebarConfig {
  title: string;
  maxPosts?: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  groundingUrls?: { uri: string; title: string }[];
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export interface GeneratedVideo {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export interface Transcription {
  role: 'user' | 'assistant';
  text: string;
}
