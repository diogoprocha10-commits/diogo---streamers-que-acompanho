export type Platform = 'Twitch' | 'YouTube' | 'Kick';

export interface Streamer {
  id: string;
  name: string;
  username: string;
  description: string;
  platform: Platform;
  channelUrl: string;
  avatarUrl: string;
  bannerUrl?: string;
  category: string;
  isLive: boolean;
  isFavorite: boolean;
  isFeatured: boolean;
  hoursWatched: number;
  scheduleNote: string;
}

export interface EpicClip {
  id: string;
  title: string;
  streamerId: string;
  streamerName: string;
  streamerUsername: string;
  game: string;
  duration: string;
  dateLabel: string;
  clipUrl: string;
  thumbnailUrl: string;
  notes: string;
}

export type StreamerFilter = 'all' | 'favorites' | 'live';
