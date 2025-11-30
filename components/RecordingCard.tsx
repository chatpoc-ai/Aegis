import React from 'react';
import { Play, Clock, HardDrive, Monitor } from 'lucide-react';
import { Recording, RecordingStatus } from '../types';

interface RecordingCardProps {
  recording: Recording;
  onPlay: (recording: Recording) => void;
}

const RecordingCard: React.FC<RecordingCardProps> = ({ recording, onPlay }) => {
  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const getStatusColor = (status: RecordingStatus) => {
    switch (status) {
      case RecordingStatus.COMPLETED: return 'bg-green-500 text-green-950';
      case RecordingStatus.RECORDING: return 'bg-amber-500 text-amber-950 animate-pulse';
      case RecordingStatus.UPLOADING: return 'bg-blue-500 text-blue-950';
      case RecordingStatus.FAILED: return 'bg-red-500 text-red-950';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="group bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-900/20 transition-all duration-300">
      {/* Thumbnail Section */}
      <div className="relative aspect-video bg-slate-950 overflow-hidden">
        <img 
          src={recording.thumbnailUrl} 
          alt={recording.windowTitle} 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        
        <div className="absolute top-3 right-3">
          <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${getStatusColor(recording.status)}`}>
            {recording.status}
          </span>
        </div>

        {recording.status === RecordingStatus.COMPLETED && (
          <button 
            onClick={() => onPlay(recording)}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <div className="bg-indigo-600/90 hover:bg-indigo-500 text-white p-4 rounded-full shadow-lg transform group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 fill-current pl-1" />
            </div>
          </button>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0 pr-4">
            <h4 className="text-white font-semibold truncate" title={recording.windowTitle}>
              {recording.windowTitle}
            </h4>
            <div className="flex items-center space-x-2 mt-1">
              <Monitor className="w-3 h-3 text-slate-500" />
              <p className="text-xs text-slate-400 font-mono truncate">{recording.processName}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 mt-4 pt-3 border-t border-slate-800">
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{formatDuration(recording.duration)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <HardDrive className="w-3 h-3" />
            <span>{(recording.fileSize / 1024 / 1024).toFixed(1)} MB</span>
          </div>
          <div>
            {new Date(recording.startTime).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecordingCard;