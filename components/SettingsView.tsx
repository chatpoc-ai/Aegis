import React from 'react';
import { AppConfig } from '../types';
import { Save, RefreshCw, Server, Shield, Monitor } from 'lucide-react';

interface SettingsViewProps {
  config: AppConfig;
  onSave: (config: AppConfig) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ config, onSave }) => {
  const [formData, setFormData] = React.useState<AppConfig>(config);
  const [isDirty, setIsDirty] = React.useState(false);

  const handleChange = (key: keyof AppConfig, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    setIsDirty(true);
  };

  const handleSave = () => {
    onSave(formData);
    setIsDirty(false);
    alert("Configuration saved successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">System Configuration</h2>
          <p className="text-slate-400 text-sm mt-1">Manage recording targets, storage, and encryption policies.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={!isDirty}
          className={`flex items-center space-x-2 px-6 py-2.5 rounded-lg font-medium transition-all ${
            isDirty 
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/50' 
              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }`}
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Target Processes */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex items-start space-x-4 mb-6">
            <div className="p-2 bg-indigo-500/10 rounded-lg">
                <Monitor className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
                <h3 className="text-lg font-medium text-white">Target Selection</h3>
                <p className="text-sm text-slate-500">Define which processes automatically trigger recording.</p>
            </div>
        </div>
        <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-300">Monitored Process Names (comma separated)</label>
            <textarea 
                value={formData.targetProcesses.join(', ')}
                onChange={(e) => handleChange('targetProcesses', e.target.value.split(',').map(s => s.trim()))}
                className="w-full h-24 bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all font-mono"
            />
            <div className="flex items-center space-x-2 text-xs text-slate-500">
                <RefreshCw className="w-3 h-3" />
                <span>Supports regex patterns for advanced matching.</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Performance */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-6">
                <Server className="w-5 h-5 text-indigo-400" />
                <h3 className="font-medium text-white">Performance & Storage</h3>
            </div>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Capture Resolution</label>
                    <select 
                        value={formData.resolution}
                        onChange={(e) => handleChange('resolution', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:border-indigo-500 outline-none"
                    >
                        <option value="720p">720p (Standard HD)</option>
                        <option value="1080p">1080p (Full HD)</option>
                        <option value="4k">4K (Ultra HD)</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Frame Rate (FPS)</label>
                    <input 
                        type="number" 
                        value={formData.fps}
                        onChange={(e) => handleChange('fps', parseInt(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:border-indigo-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Chunk Size (Minutes)</label>
                    <input 
                        type="number" 
                        value={formData.chunkSizeMinutes}
                        onChange={(e) => handleChange('chunkSizeMinutes', parseInt(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:border-indigo-500 outline-none"
                    />
                </div>
            </div>
        </div>

        {/* Security */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-6">
                <Shield className="w-5 h-5 text-indigo-400" />
                <h3 className="font-medium text-white">Security & Compliance</h3>
            </div>
            
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-white">AES-256 Encryption</p>
                        <p className="text-xs text-slate-500">Encrypt chunks before writing to disk.</p>
                    </div>
                    <button 
                        onClick={() => handleChange('encryptionEnabled', !formData.encryptionEnabled)}
                        className={`w-11 h-6 rounded-full transition-colors relative ${formData.encryptionEnabled ? 'bg-indigo-600' : 'bg-slate-700'}`}
                    >
                        <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.encryptionEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Server Upload Endpoint (OSS/S3)</label>
                    <input 
                        type="text" 
                        value={formData.serverUrl}
                        onChange={(e) => handleChange('serverUrl', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:border-indigo-500 outline-none font-mono text-slate-400"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Auto-Purge Local Data (Days)</label>
                    <input 
                        type="number" 
                        value={formData.autoPurgeDays}
                        onChange={(e) => handleChange('autoPurgeDays', parseInt(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:border-indigo-500 outline-none"
                    />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;