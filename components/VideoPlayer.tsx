import React, { useState, useRef, useEffect } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, Bot, Send, RotateCw, FileText } from 'lucide-react';
import { Recording } from '../types';
import { analyzeRecordingMetadata } from '../services/geminiService';

interface VideoPlayerProps {
  recording: Recording | null;
  onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ recording, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [userQuery, setUserQuery] = useState('');
  const [showAnalysisPanel, setShowAnalysisPanel] = useState(false);

  useEffect(() => {
    if (!recording) return;
    setAiAnalysis('');
    setIsPlaying(true);
    // Auto-analyze on load
    handleAiAnalysis();
  }, [recording]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(progress);
    }
  };

  const handleAiAnalysis = async (query?: string) => {
    if (!recording) return;
    setIsAnalyzing(true);
    setShowAnalysisPanel(true);
    
    // Slight delay to simulate processing if no query
    if (!query) await new Promise(r => setTimeout(r, 600));

    const result = await analyzeRecordingMetadata(recording, query);
    setAiAnalysis(result);
    setIsAnalyzing(false);
    setUserQuery('');
  };

  if (!recording) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-4 lg:p-10">
      <div className="bg-slate-900 w-full max-w-6xl h-[85vh] rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-slate-800 relative">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-slate-950/50 hover:bg-red-500/80 text-white rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Area */}
        <div className={`flex-1 flex flex-col bg-black relative transition-all duration-300 ${showAnalysisPanel ? 'lg:w-2/3' : 'w-full'}`}>
          <div className="flex-1 relative flex items-center justify-center">
            {recording.videoUrl ? (
              <video
                ref={videoRef}
                src={recording.videoUrl}
                className="w-full h-full object-contain"
                onTimeUpdate={handleTimeUpdate}
                onEnded={() => setIsPlaying(false)}
                autoPlay
              />
            ) : (
              <div className="text-slate-500 flex flex-col items-center">
                <FileText className="w-12 h-12 mb-4 opacity-50" />
                <p>Video source not available in this demo.</p>
              </div>
            )}
            
            {/* Custom Controls Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="h-1 bg-slate-700 rounded-full mb-4 cursor-pointer overflow-hidden group">
                <div 
                  className="h-full bg-indigo-500 relative" 
                  style={{ width: `${progress}%` }}
                >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-lg scale-0 group-hover:scale-100 transition-all"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button onClick={togglePlay} className="text-white hover:text-indigo-400 transition-colors">
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </button>
                  <button onClick={() => setIsMuted(!isMuted)} className="text-white hover:text-indigo-400 transition-colors">
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <span className="text-sm text-slate-300 font-mono">
                     {Math.floor(videoRef.current?.currentTime || 0)}s / {recording.duration}s
                  </span>
                </div>
                
                <div className="flex items-center space-x-3">
                   <button 
                    onClick={() => setShowAnalysisPanel(!showAnalysisPanel)}
                    className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${showAnalysisPanel ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                   >
                     <Bot className="w-4 h-4" />
                     <span>AI Insights</span>
                   </button>
                   <button className="text-white hover:text-indigo-400 transition-colors">
                    <Maximize className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Header Info */}
          <div className="p-4 bg-slate-900 border-t border-slate-800">
            <h2 className="text-lg font-bold text-white truncate">{recording.windowTitle}</h2>
            <div className="flex items-center space-x-4 mt-1 text-sm text-slate-400">
                <span className="bg-slate-800 px-2 py-0.5 rounded text-xs text-slate-300 border border-slate-700">{recording.processName}</span>
                <span>{new Date(recording.startTime).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* AI Analysis Sidebar */}
        {showAnalysisPanel && (
          <div className="w-full lg:w-[400px] bg-slate-900 border-l border-slate-800 flex flex-col transition-all">
            <div className="p-4 border-b border-slate-800 bg-slate-800/50 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-indigo-400">
                <Bot className="w-5 h-5" />
                <span className="font-semibold text-white">Gemini Compliance Agent</span>
              </div>
              <button 
                onClick={() => handleAiAnalysis()}
                className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
                title="Regenerate Summary"
              >
                <RotateCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-sm leading-relaxed">
              {isAnalyzing && !aiAnalysis ? (
                 <div className="flex flex-col items-center justify-center h-40 space-y-3 opacity-50">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
                    <span className="text-xs">Analyzing compliance vectors...</span>
                 </div>
              ) : (
                <div className="prose prose-invert prose-sm max-w-none">
                  <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 whitespace-pre-wrap">
                    {aiAnalysis}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-800 bg-slate-800/30">
              <div className="relative">
                <input
                  type="text"
                  value={userQuery}
                  onChange={(e) => setUserQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAiAnalysis(userQuery)}
                  placeholder="Ask about this recording..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-4 pr-10 py-3 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                  disabled={isAnalyzing}
                />
                <button 
                  onClick={() => handleAiAnalysis(userQuery)}
                  disabled={!userQuery.trim() || isAnalyzing}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 text-center">
                AI analysis powered by Google Gemini 2.5 Flash
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;