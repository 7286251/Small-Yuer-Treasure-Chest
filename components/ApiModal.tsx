import React, { useState, useEffect } from 'react';
import { Server, Activity, Key, X, CheckCircle2, AlertCircle, Cpu, ChevronRight } from 'lucide-react';
import { validateApiConnection, configureGenAI } from '../services/geminiService';

interface ApiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MODELS_CATEGORIZED = {
    'Google Gemini': [
        { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
        { id: 'gemini-2.5-flash-lite-latest', name: 'Gemini 2.5 Lite' },
        { id: 'gemini-3-pro-preview', name: 'Gemini 3.0 Pro' },
        { id: 'veo-3.1-generate-preview', name: 'Veo 3.1 Video' },
    ],
    'OpenAI (Config Only)': [
        { id: 'gpt-4o', name: 'GPT-4o' },
        { id: 'gpt-4-turbo', name: 'GPT-4 Turbo' },
        { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' },
        { id: 'o1-preview', name: 'O1 Preview' },
    ],
    'Anthropic (Config Only)': [
        { id: 'claude-3-5-sonnet', name: 'Claude 3.5 Sonnet' },
        { id: 'claude-3-opus', name: 'Claude 3 Opus' },
    ],
    'DeepSeek (Config Only)': [
        { id: 'deepseek-chat', name: 'DeepSeek V3' },
        { id: 'deepseek-coder', name: 'DeepSeek Coder' },
    ],
    'Domestic (Config Only)': [
        { id: 'kimi-moonshot', name: 'Kimi (Moonshot)' },
        { id: 'qwen-max', name: 'Tongyi Qwen Max' },
        { id: 'ernie-4', name: 'Ernie Bot 4.0' },
    ]
};

const ApiModal: React.FC<ApiModalProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState('gemini-2.5-flash');
  const [status, setStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
  const [showModelSelector, setShowModelSelector] = useState(false);
  
  useEffect(() => {
    const storedKey = localStorage.getItem('custom_api_key');
    const storedModel = localStorage.getItem('custom_model');
    
    if (storedKey) setApiKey(storedKey);
    if (storedModel) setModel(storedModel);
    
    if (storedKey) {
        validateKey(storedKey, storedModel || 'gemini-2.5-flash');
    }
  }, []);

  const validateKey = async (key: string, modelId: string) => {
    if (!key) {
        setStatus('idle');
        return;
    }
    // Only check Gemini models effectively, others are just config saves
    if (!modelId.startsWith('gemini') && !modelId.startsWith('veo')) {
        setStatus('valid'); // Assume valid for non-gemini placeholders
        configureGenAI(key, modelId);
        localStorage.setItem('custom_api_key', key);
        localStorage.setItem('custom_model', modelId);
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
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-[var(--card-bg)] w-full max-w-lg rounded-2xl theme-border shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-in zoom-in-95 duration-200 overflow-hidden flex flex-col">
        
        <div className="flex items-center justify-between p-4 border-b-2 border-[var(--border-color)] bg-[var(--primary-color)]">
          <h2 className="text-xl font-black text-black flex items-center gap-2">
              <Server size={24} /> API 配置中心
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-white/50 rounded-lg transition-colors border-2 border-transparent hover:border-black text-black">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6 relative">
            
            {/* Model Selector Overlay */}
            {showModelSelector && (
                <div className="absolute inset-0 bg-[var(--card-bg)] z-10 p-6 overflow-y-auto animate-in fade-in slide-in-from-right-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-black text-lg">选择模型</h3>
                        <button onClick={() => setShowModelSelector(false)} className="p-1 bg-gray-200 rounded-full"><X size={16}/></button>
                    </div>
                    <div className="space-y-6">
                        {Object.entries(MODELS_CATEGORIZED).map(([category, models]) => (
                            <div key={category}>
                                <h4 className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">{category}</h4>
                                <div className="grid grid-cols-1 gap-2">
                                    {models.map(m => (
                                        <button
                                            key={m.id}
                                            onClick={() => {
                                                setModel(m.id);
                                                setShowModelSelector(false);
                                            }}
                                            className={`flex items-center justify-between p-3 rounded-lg border-2 text-sm font-bold transition-all ${model === m.id ? 'border-[var(--primary-color)] bg-[var(--primary-color)]/10 text-[var(--primary-color)]' : 'border-gray-200 hover:border-gray-400'}`}
                                        >
                                            {m.name}
                                            {model === m.id && <CheckCircle2 size={16} />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="space-y-2">
                <label className="text-sm font-bold text-[var(--text-color)] flex items-center gap-2">
                    <Key size={16} /> API Key
                </label>
                <div className="relative">
                    <input 
                        type="password" 
                        value={apiKey}
                        onChange={handleKeyChange}
                        placeholder="输入 API Key..."
                        className="w-full bg-[var(--bg-color)] border-2 border-[var(--border-color)] rounded-xl text-[var(--text-color)] p-3 text-sm focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] outline-none transition-all"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-bold text-[var(--text-color)] flex items-center gap-2">
                    <Cpu size={16} /> 当前模型
                </label>
                <button 
                    onClick={() => setShowModelSelector(true)}
                    className="w-full flex items-center justify-between p-3 border-2 border-[var(--border-color)] rounded-xl bg-[var(--bg-color)] text-[var(--text-color)] hover:bg-black/5 transition-colors"
                >
                    <span className="font-bold">{model}</span>
                    <ChevronRight size={16} className="text-gray-400" />
                </button>
            </div>

            <div className="pt-4 border-t-2 border-[var(--border-color)] flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {status === 'checking' && <span className="text-xs font-bold text-yellow-600 animate-pulse">连接测试中...</span>}
                    {status === 'valid' && <span className="text-xs font-bold text-green-600 flex items-center gap-1"><CheckCircle2 size={14}/> 连接成功</span>}
                    {status === 'invalid' && <span className="text-xs font-bold text-red-600 flex items-center gap-1"><AlertCircle size={14}/> 连接失败</span>}
                    {status === 'idle' && <span className="text-xs font-bold text-gray-400">未验证</span>}
                </div>
                
                <button 
                    onClick={() => validateKey(apiKey, model)}
                    disabled={status === 'checking' || !apiKey}
                    className="px-6 py-2 bg-[var(--text-color)] text-[var(--bg-color)] font-bold rounded-lg hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    验证并保存
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ApiModal;