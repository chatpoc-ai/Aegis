import { AppConfig, Recording, RecordingStatus } from './types';

export const APP_NAME = "Aegis";

export const MOCK_USER = {
  id: 'u-123',
  name: 'Security Admin',
  role: 'admin' as const,
  avatar: 'https://picsum.photos/id/64/100/100'
};

export const DEFAULT_CONFIG: AppConfig = {
  targetProcesses: ['chrome.exe', 'wps.exe', 'finance_app_v2'],
  fps: 30,
  resolution: '1080p',
  chunkSizeMinutes: 10,
  serverUrl: 'https://oss.aliyun.com/aegis-bucket',
  encryptionEnabled: true,
  autoPurgeDays: 30
};

// Generate some realistic looking mock recordings
export const MOCK_RECORDINGS: Recording[] = [
  {
    id: 'rec-001',
    processName: 'finance_app_v2',
    windowTitle: 'Q3 Financial Report - Edit Mode',
    startTime: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    duration: 1240,
    fileSize: 450 * 1024 * 1024,
    status: RecordingStatus.COMPLETED,
    thumbnailUrl: 'https://picsum.photos/id/1/400/225',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', // Public domain sample
    tags: ['audit', 'finance']
  },
  {
    id: 'rec-002',
    processName: 'wps.exe',
    windowTitle: 'Confidential Memo.docx',
    startTime: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    duration: 3600,
    fileSize: 1200 * 1024 * 1024,
    status: RecordingStatus.COMPLETED,
    thumbnailUrl: 'https://picsum.photos/id/20/400/225',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    tags: ['doc-review']
  },
  {
    id: 'rec-003',
    processName: 'chrome.exe',
    windowTitle: 'Internal Admin Portal',
    startTime: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    duration: 300,
    fileSize: 50 * 1024 * 1024,
    status: RecordingStatus.RECORDING,
    thumbnailUrl: 'https://picsum.photos/id/3/400/225',
    tags: ['active']
  },
  {
    id: 'rec-004',
    processName: 'terminal',
    windowTitle: 'root@kylin-os:~',
    startTime: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    duration: 180,
    fileSize: 40 * 1024 * 1024,
    status: RecordingStatus.FAILED,
    thumbnailUrl: 'https://picsum.photos/id/4/400/225',
    tags: ['error', 'system']
  },
  {
    id: 'rec-005',
    processName: 'finance_app_v2',
    windowTitle: 'Payroll_2024.xlsx',
    startTime: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    duration: 900,
    fileSize: 320 * 1024 * 1024,
    status: RecordingStatus.UPLOADING,
    thumbnailUrl: 'https://picsum.photos/id/5/400/225',
    tags: ['uploading']
  }
];