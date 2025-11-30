import React, { useState, useMemo } from 'react';
import { 
  Activity, 
  Database, 
  Server,
  Filter
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

// Types & Mock Data
import { Recording, ViewState, AppConfig } from './types';
import { MOCK_RECORDINGS, MOCK_USER, DEFAULT_CONFIG } from './constants';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCard from './components/StatCard';
import RecordingCard from './components/RecordingCard';
import VideoPlayer from './components/VideoPlayer';
import SettingsView from './components/SettingsView';

// Recharts Data
const ACTIVITY_DATA = [
  { time: '08:00', sessions: 2 },
  { time: '10:00', sessions: 5 },
  { time: '12:00', sessions: 3 },
  { time: '14:00', sessions: 8 },
  { time: '16:00', sessions: 4 },
  { time: '18:00', sessions: 1 },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [recordings] = useState<Recording[]>(MOCK_RECORDINGS);
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  const [selectedRecording, setSelectedRecording] = useState<Recording | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Derived State
  const filteredRecordings = useMemo(() => {
    return recordings.filter(rec => 
      rec.processName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.windowTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.tags.some(tag => tag.includes(searchQuery.toLowerCase()))
    );
  }, [recordings, searchQuery]);

  const stats = [
    { label: 'Active Sessions', value: 3, change: 12, trend: 'up' as const, icon: Activity },
    { label: 'Storage Used', value: '2.4 TB', change: 5, trend: 'neutral' as const, icon: Database },
    { label: 'Upload Queue', value: 1, change: -50, trend: 'down' as const, icon: Server },
  ];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        <Header user={MOCK_USER} onSearch={setSearchQuery} />
        
        <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
          {currentView === 'dashboard' && (
            <div className="max-w-7xl mx-auto space-y-8">
              
              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                  <StatCard key={idx} metric={stat} icon={stat.icon} />
                ))}
              </div>

              {/* Chart & Activity Section */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <h3 className="text-lg font-medium text-white mb-4">Recording Activity (24h)</h3>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={ACTIVITY_DATA}>
                      <defs>
                        <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="time" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                        itemStyle={{ color: '#818cf8' }}
                      />
                      <Area type="monotone" dataKey="sessions" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorSessions)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recordings Grid */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white">Recent Recordings</h3>
                  <button className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <Filter className="w-4 h-4" />
                    <span>Filter</span>
                  </button>
                </div>
                
                {filteredRecordings.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRecordings.map(rec => (
                      <RecordingCard 
                        key={rec.id} 
                        recording={rec} 
                        onPlay={setSelectedRecording} 
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                    <Database className="w-12 h-12 mb-4 opacity-20" />
                    <p>No recordings found matching "{searchQuery}"</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentView === 'settings' && (
            <SettingsView config={config} onSave={setConfig} />
          )}
        </div>
      </main>

      {/* Video Player Modal */}
      {selectedRecording && (
        <VideoPlayer 
          recording={selectedRecording} 
          onClose={() => setSelectedRecording(null)} 
        />
      )}
    </div>
  );
};

export default App;