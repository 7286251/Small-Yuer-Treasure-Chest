import React, { useState, useEffect } from 'react';
import { Server, CheckCircle2, XCircle, AlertCircle, Activity, Key, Cpu } from 'lucide-react';
import { validateApiConnection, configureGenAI } from '../services/geminiService';
import CustomSelect from './CustomSelect';

interface ApiControlPanelProps {
  onHeightChange?: (height: number) => void;
}

const MODELS = [
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash (推荐)' },
  { id: 'gemini-2.5-flash-lite-latest', name: 'Gemini 2.5 Lite' },
  { id: 'gemini-3-pro-preview', name: 'Gemini 3.0 Pro' },
  { id: 'veo-3.1-generate-preview', name: 'Veo 3.1 Video (High Quality)' },
  { id: 'veo-3.1-fast-generate-preview', name: 'Veo 3.1 Video (Fast)' },
];

const ApiControlPanel: React.FC<ApiControlPanelProps> = () => {
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState('gemini-2.5-flash');
  const [status, setStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
  
  // Load from localStorage on mount
  useEffect(() => {
    const storedKey = localStorage.getItem('custom_api_key');
    const storedModel = localStorage.getItem('custom_model');
    
    if (storedKey) setApiKey(storedKey);
    if (storedModel && MODELS.some(m => m.id === storedModel)) setModel(storedModel);
    
    if (storedKey) {
        validateKey(storedKey, storedModel || 'gemini-2.5-flash');
    }
  }, []);

  const validateKey = async (key: string, modelId: string) => {
    if (!key) {
        setStatus('idle');
        return;
    }
    setStatus('checking');
    const isValid = await validateApiConnection(key, modelId);
    
    if (isValid) {
        setStatus('valid');
        configureGenAI(key, modelId);
        localStorage.setItem('custom_api_key', key);
        localStorage.setItem('custom_model', modelId);
    } else {
        setStatus('invalid');
    }
  };

  const handleKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setApiKey(val);
    const timer = setTimeout(() => {
        if (val.length > 10) validateKey(val, model);
    }, 1000);
    return () => clearTimeout(timer);
  };

  const handleModelChange = (val: string) => {
    setModel(val);
    if (apiKey) validateKey(apiKey, val);
  };

  const modelOptions = MODELS.map(m => ({ value: m.id, label: m.name }));

  return (
    // Updated: Uses bg-[var(--card-bg)] and text-[var(--text-color)] to inherit Golden Theme
    <div className="fixed top-0 left-0 right-0 z-[60] bg-[var(--card-bg)] text-[var(--text-color)] border-b-2 border-[var(--border-color)] shadow-xl transition-all duration-300 theme-shadow backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 h-12 flex items-center justify-between text-xs md:text-sm font-mono">
        
        {/* Left: Branding & Status */}
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-[var(--primary-color)]">
                <Server size={16} />
                <span className="font-bold tracking-wider uppercase hidden sm:inline">Core System</span>
            </div>
            
            <div className="h-6 w-[1px] bg-[var(--border-color)] opacity-30"></div>

            <div className="flex items-center gap-2">
                <span className={`flex h-2.5 w-2.5 rounded-full ${
                    status === 'checking' ? 'bg-yellow-400 animate-pulse' :
                    status === 'valid' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]' :
                    status === 'invalid' ? 'bg-red-500' : 'bg-gray-500'
                }`}></span>
                <span className="font-bold opacity-80">
                    {status === 'idle' && '未连接'}
                    {status === 'checking' && '检测中...'}
                    {status === 'valid' && '系统就绪'}
                    {status === 'invalid' && '连接失败'}
                </span>
            </div>
        </div>

        {/* Center: Input & Selector */}
        <div className="flex-1 max-w-2xl mx-4 flex items-center gap-2">
            <div className="relative flex-1 group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none text-[var(--text-color)] opacity-50">
                    <Key size={12} />
                </div>
                <input 
                    type="password" 
                    value={apiKey}
                    onChange={handleKeyChange}
                    placeholder="输入 Gemini API Key (AIza...)"
                    className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded text-[var(--text-color)] pl-8 pr-2 py-1 focus:ring-1 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] transition-all text-xs"
                />
            </div>
            
            <div className="relative w-32 md:w-56">
                <CustomSelect 
                    value={model}
                    onChange={handleModelChange}
                    options={modelOptions}
                    className="text-xs"
                />
            </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
             {status === 'valid' ? (
                <div className="flex items-center gap-1 text-green-500 animate-in fade-in">
                    <Activity size={14} className="animate-bounce" />
                    <span className="hidden sm:inline font-bold">Online</span>
                </div>
             ) : (
                <button 
                    onClick={() => validateKey(apiKey, model)}
                    className="px-3 py-1 bg-[var(--primary-color)] text-black font-bold rounded hover:opacity-80 transition-opacity disabled:opacity-50"
                    disabled={status === 'checking' || !apiKey}
                >
                    检测
                </button>
             )}
        </div>
      </div>
    </div>
  );
};

export default ApiControlPanel;