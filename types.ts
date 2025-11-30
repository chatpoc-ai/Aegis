export enum RecordingStatus {
  RECORDING = 'RECORDING',
  UPLOADING = 'UPLOADING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

export interface Recording {
  id: string;
  processName: string;
  windowTitle: string;
  startTime: string; // ISO String
  duration: number; // Seconds
  fileSize: number; // Bytes
  status: RecordingStatus;
  thumbnailUrl: string;
  videoUrl?: string; // Only present if uploaded
  tags: string[];
}

export interface AppConfig {
  targetProcesses: string[];
  fps: number;
  resolution: '720p' | '1080p' | '4k';
  chunkSizeMinutes: number;
  serverUrl: string;
  encryptionEnabled: boolean;
  autoPurgeDays: number;
}

export interface StatMetric {
  label: string;
  value: string | number;
  change: number; // Percentage
  trend: 'up' | 'down' | 'neutral';
}

export type ViewState = 'dashboard' | 'settings' | 'player';

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'auditor';
  avatar: string;
}