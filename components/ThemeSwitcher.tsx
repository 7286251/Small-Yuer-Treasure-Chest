import React, { useState, useMemo } from 'react';
import { X, Palette, Zap, Sparkles, PartyPopper, Grid, Monitor, Moon, Sun, Heart, Leaf, Cpu } from 'lucide-react';
import { ThemeConfig, AtmosphereType } from '../types';
import { generateThemeConfig } from '../services/geminiService';

interface ThemeSwitcherProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: ThemeConfig;
  onThemeChange: (theme: ThemeConfig) => void;
  onOpenVideoUpload: () => void;
}

// --- GENERATE PRESETS ---
const generatePresets = (): ThemeConfig[] => {
    // 1. Manually Defined 2026 Themes (The first 10)
    const themes2026Manual: ThemeConfig[] = [
        {
            id: '2026-cny-red',
            name: '🧨 2026 禧年红',
            style: 'cny',
            categoryName: '2026限定',
            primaryColor: '#D32F2F',
            secondaryColor: '#FFD700',
            bgColor: '#FFEBEE',
            atmosphereEffect: 'money',
            customTextColor: '#B71C1C',
            cssParams: { '--card-bg': '#FFFFFF', '--border-color': '#FFCDD2', '--sidebar-bg': '#FFEBEE' }
        },
        {
            id: '2026-golden-snake',
            name: '🐍 金蛇纳福',
            style: 'neo',
            categoryName: '2026限定',
            primaryColor: '#FFA000',
            secondaryColor: '#212121',
            bgColor: '#FFF8E1',
            atmosphereEffect: 'dragon',
            customTextColor: '#4E342E',
            cssParams: { '--card-bg': '#FFFFFF', '--border-color': '#FFECB3', '--sidebar-bg': '#FFF8E1' }
        },
        {
            id: '2026-wedding-pink',
            name: '💒 2026 囍结连理',
            style: 'soft',
            categoryName: '2026限定',
            primaryColor: '#F06292',
            secondaryColor: '#F8BBD0',
            bgColor: '#FCE4EC',
            atmosphereEffect: 'fireworks',
            customTextColor: '#880E4F',
            cssParams: { '--card-bg': 'rgba(255,255,255,0.9)', '--border-color': '#F48FB1', '--sidebar-bg': '#FCE4EC' }
        },
        {
            id: '2026-cute-sticker',
            name: '🧸 萌趣贴纸',
            style: 'cartoon',
            categoryName: '2026限定',
            primaryColor: '#4DD0E1',
            secondaryColor: '#FFAB91',
            bgColor: '#E0F7FA',
            atmosphereEffect: 'none',
            customTextColor: '#006064',
            cssParams: { '--card-bg': '#FFFFFF', '--border-color': '#4DD0E1', '--radius-md': '28px', '--sidebar-bg': '#E0F7FA' }
        },
        {
            id: '2026-lucky-orange',
            name: '🍊 大吉大利',
            style: 'inflated',
            categoryName: '2026限定',
            primaryColor: '#FF6D00',
            secondaryColor: '#FFD180',
            bgColor: '#FFF3E0',
            atmosphereEffect: 'money',
            customTextColor: '#E65100',
            cssParams: { '--card-bg': '#FFFFFF', '--border-color': '#FFB74D', '--sidebar-bg': '#FFF3E0' }
        },
        {
            id: '2026-future-neon',
            name: '🚀 2026 未来纪元',
            style: 'cyber',
            categoryName: '2026限定',
            primaryColor: '#00E5FF',
            secondaryColor: '#D500F9',
            bgColor: '#0A0A12',
            atmosphereEffect: 'none',
            customTextColor: '#FFFFFF',
            cssParams: { '--card-bg': '#121212', '--border-color': '#00E5FF', '--sidebar-bg': '#000000' }
        },
        {
            id: '2026-spring-green',
            name: '🌱 新春嫩绿',
            style: 'soft',
            categoryName: '2026限定',
            primaryColor: '#66BB6A',
            secondaryColor: '#C8E6C9',
            bgColor: '#F1F8E9',
            atmosphereEffect: 'none',
            customTextColor: '#1B5E20',
            cssParams: { '--card-bg': '#FFFFFF', '--border-color': '#A5D6A7', '--sidebar-bg': '#F1F8E9' }
        },
        {
            id: '2026-peace-blue',
            name: '🕊️ 岁岁平安',
            style: 'glass',
            categoryName: '2026限定',
            primaryColor: '#42A5F5',
            secondaryColor: '#BBDEFB',
            bgColor: '#E3F2FD',
            atmosphereEffect: 'none',
            customTextColor: '#0D47A1',
            cssParams: { '--card-bg': 'rgba(255,255,255,0.8)', '--border-color': '#90CAF9', '--sidebar-bg': '#E3F2FD' }
        },
        {
            id: '2026-royal-purple',
            name: '🔮 紫气东来',
            style: 'luminous-gradient',
            categoryName: '2026限定',
            primaryColor: '#AB47BC',
            secondaryColor: '#E1BEE7',
            bgColor: '#F3E5F5',
            atmosphereEffect: 'fireworks',
            customTextColor: '#4A148C',
            cssParams: { '--card-bg': '#FFFFFF', '--border-color': '#CE93D8', '--sidebar-bg': '#F3E5F5' }
        },
        {
            id: '2026-retro-poster',
            name: '📜 复古年画',
            style: 'retro',
            categoryName: '2026限定',
            primaryColor: '#8D6E63',
            secondaryColor: '#FFCC80',
            bgColor: '#EFEBE9',
            atmosphereEffect: 'god',
            customTextColor: '#3E2723',
            cssParams: { '--card-bg': '#FFFFFF', '--border-color': '#8D6E63', '--sidebar-bg': '#EFEBE9' }
        }
    ];

    // 2. Algorithmically Generate 40 more themes to reach 50 total for 2026
    const themes2026Generated: ThemeConfig[] = [];
    const newYearAdjectives = ['欢腾', '璀璨', '祥和', '富贵', '锦绣', '鸿运', '团圆', '希望', '梦想', '荣耀', '至尊', '玲珑', '琉璃', '缤纷', '闪耀'];
    const newYearNouns = ['灯笼', '烟花', '剪纸', '舞狮', '锦鲤', '桃花', '红包', '瑞雪', '春风', '福字', '元宝', '中国结', '春联', '鞭炮', '糖果'];
    
    // Color palettes suitable for CNY (Red, Gold, Pink, Purple, Orange)
    const cnyPalettes = [
        { p: '#E53935', s: '#FFEB3B', bg: '#FFEBEE', t: '#B71C1C' }, // Red/Yellow
        { p: '#D81B60', s: '#F8BBD0', bg: '#FCE4EC', t: '#880E4F' }, // Pink/Rose
        { p: '#FB8C00', s: '#FFE0B2', bg: '#FFF3E0', t: '#E65100' }, // Orange
        { p: '#8E24AA', s: '#E1BEE7', bg: '#F3E5F5', t: '#4A148C' }, // Purple
        { p: '#FDD835', s: '#FFF9C4', bg: '#FFFDE7', t: '#F57F17' }, // Gold
        { p: '#C62828', s: '#FFCDD2', bg: '#FFEBEE', t: '#B71C1C' }, // Dark Red
        { p: '#FF5252', s: '#FF4081', bg: '#FFF0F5', t: '#880E4F' }, // Vibrant Red/Pink
        { p: '#00C853', s: '#B9F6CA', bg: '#E8F5E9', t: '#1B5E20' }, // Lucky Green
    ];

    for (let i = 0; i < 40; i++) {
        const adj = newYearAdjectives[i % newYearAdjectives.length];
        const noun = newYearNouns[i % newYearNouns.length];
        const palette = cnyPalettes[i % cnyPalettes.length];
        
        // Vary the background slightly to ensure uniqueness
        const uniqueId = `2026-gen-${i}`;
        
        themes2026Generated.push({
            id: uniqueId,
            name: `${i % 2 === 0 ? '🧧' : '✨'} ${adj}${noun} ${2026+i}`, // e.g. 欢腾灯笼 2026
            style: i % 3 === 0 ? 'cny' : (i % 3 === 1 ? 'soft' : 'glass'),
            categoryName: '2026限定',
            primaryColor: palette.p,
            secondaryColor: palette.s,
            bgColor: palette.bg,
            atmosphereEffect: i % 4 === 0 ? 'fireworks' : (i % 4 === 1 ? 'money' : (i % 4 === 2 ? 'dragon' : 'none')),
            customTextColor: palette.t,
            cssParams: { 
                '--card-bg': i % 3 === 2 ? 'rgba(255,255,255,0.8)' : '#FFFFFF', 
                '--border-color': palette.s, 
                '--sidebar-bg': palette.bg 
            }
        });
    }

    const themes2026 = [...themes2026Manual, ...themes2026Generated];

    const presets: ThemeConfig[] = [];
    const colorPalettes = [
        { name: 'Red', primary: '#FF5252', bg: '#FFF0F0' },
        { name: 'Blue', primary: '#2196F3', bg: '#E3F2FD' },
        { name: 'Green', primary: '#4CAF50', bg: '#E8F5E9' },
        { name: 'Purple', primary: '#9C27B0', bg: '#F3E5F5' },
        { name: 'Orange', primary: '#FF9800', bg: '#FFF3E0' },
        { name: 'Teal', primary: '#009688', bg: '#E0F2F1' },
        { name: 'Pink', primary: '#E91E63', bg: '#FCE4EC' },
        { name: 'Gray', primary: '#607D8B', bg: '#ECEFF1' },
        { name: 'Indigo', primary: '#3F51B5', bg: '#E8EAF6' },
        { name: 'Cyan', primary: '#00BCD4', bg: '#E0F7FA' },
        { name: 'Lime', primary: '#CDDC39', bg: '#F9FBE7' },
        { name: 'Amber', primary: '#FFC107', bg: '#FFF8E1' },
    ];

    const styles: {id: string, name: string, type: any, dark: boolean}[] = [
        { id: 'flat', name: 'Flat', type: 'default', dark: false },
        { id: 'dark', name: 'Dark', type: 'dark', dark: true },
        { id: 'neo', name: 'Neo', type: 'neo', dark: true },
        { id: 'soft', name: 'Soft', type: 'soft', dark: false },
        { id: 'glass', name: 'Glass', type: 'glass', dark: false },
    ];

    let idCounter = 1;

    // Generate standard combos
    styles.forEach(style => {
        colorPalettes.forEach(c => {
             presets.push({
                id: `theme-${idCounter++}`,
                name: `${c.name} ${style.name}`,
                style: style.type,
                primaryColor: c.primary,
                secondaryColor: style.dark ? '#ffffff' : c.primary,
                bgColor: style.dark ? '#121212' : c.bg,
                categoryName: style.name,
                atmosphereEffect: 'none',
                customTextColor: style.dark ? '#E0E0E0' : '#333',
                cssParams: style.dark ? {
                    '--card-bg': '#1E1E1E',
                    '--border-color': '#333',
                    '--sidebar-bg': '#1E1E1E',
                    '--text-color': '#E0E0E0'
                } : {
                    '--card-bg': '#ffffff',
                    '--border-color': c.bg,
                    '--sidebar-bg': '#ffffff',
                    '--text-color': '#333'
                }
            });
            
            if (style.id === 'dark') {
                 presets.push({
                    id: `theme-${idCounter++}`,
                    name: `Deep ${c.name}`,
                    style: style.type,
                    primaryColor: c.primary,
                    secondaryColor: '#aaa',
                    bgColor: '#000000',
                    categoryName: 'Deep Dark',
                    atmosphereEffect: 'none',
                    customTextColor: '#fff',
                    cssParams: { '--card-bg': '#111', '--border-color': c.primary, '--sidebar-bg': '#000' }
                });
            }
        });
    });

    // Specials
    const specials: ThemeConfig[] = [
        {
            id: 'lucky-cat',
            style: 'cny',
            primaryColor: '#FF5252',
            secondaryColor: '#FFB74D',
            bgColor: '#FFF8F0',
            name: '🧧 招财猫 (新年)',
            categoryName: 'Featured',
            atmosphereEffect: 'money',
            customTextColor: '#4E342E',
            cssParams: { '--card-bg': '#FFFFFF', '--border-color': '#FFE0E0', '--radius-md': '20px', '--sidebar-bg': '#FFFFFF' }
        },
        {
            id: 'china-red',
            style: 'cny',
            primaryColor: '#D32F2F',
            secondaryColor: '#FFD700',
            bgColor: '#8B0000',
            name: '🏮 中国红',
            categoryName: 'Featured',
            atmosphereEffect: 'dragon',
            customTextColor: '#FFD700',
            cssParams: { '--card-bg': '#B71C1C', '--border-color': '#FFD700', '--sidebar-bg': '#B71C1C', '--text-color': '#FFD700' }
        },
        {
            id: 'boundless',
            style: 'glass',
            primaryColor: '#2563EB',
            secondaryColor: '#60A5FA',
            bgColor: '#F3F4F6',
            name: '💎 无界 OS',
            categoryName: 'Featured',
            atmosphereEffect: 'none',
            customTextColor: '#1F2937',
            cssParams: { '--card-bg': 'rgba(255, 255, 255, 0.7)', '--border-color': 'rgba(255, 255, 255, 0.5)', '--radius-md': '24px', '--sidebar-bg': 'rgba(255, 255, 255, 0.6)' }
        },
        {
            id: 'aurora',
            style: 'luminous-gradient',
            primaryColor: '#8B5CF6',
            secondaryColor: '#EC4899',
            bgColor: '#0F172A',
            name: '🌌 极光',
            categoryName: 'Featured',
            atmosphereEffect: 'fireworks',
            customTextColor: '#F8FAFC',
            bgPattern: 'linear-gradient(to right bottom, #0f172a, #1e1b4b, #312e81)',
            cssParams: { '--card-bg': 'rgba(30, 41, 59, 0.7)', '--border-color': 'rgba(139, 92, 246, 0.3)', '--sidebar-bg': 'rgba(15, 23, 42, 0.8)' }
        }
    ];

    return [...themes2026, ...specials, ...presets];
};

const ALL_PRESETS = generatePresets();
const CATEGORIES = Array.from(new Set(ALL_PRESETS.map(p => p.categoryName)));

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ isOpen, onClose, currentTheme, onThemeChange, onOpenVideoUpload }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedEffect, setSelectedEffect] = useState<AtmosphereType>(currentTheme.atmosphereEffect || 'none');
  const [activeTab, setActiveTab] = useState('gallery'); // 'gallery' | 'ai' | 'settings'
  const [selectedCategory, setSelectedCategory] = useState('2026限定'); // Default to new category

  if (!isOpen) return null;

  const handleGenerate = async () => {
      if(!prompt.trim()) return;
      setIsGenerating(true);
      const config = await generateThemeConfig(prompt);
      if(config) {
          onThemeChange({
              id: `gen-${Date.now()}`,
              name: `AI: ${prompt}`,
              style: 'style-custom',
              categoryName: 'AI Generated',
              primaryColor: config.primaryColor || '#000',
              secondaryColor: config.secondaryColor || '#666',
              bgColor: config.bgColor || '#fff',
              customTextColor: config.customTextColor,
              cssParams: config.cssParams,
              atmosphereEffect: 'none'
          });
          onClose();
      }
      setIsGenerating(false);
  };

  const handleSelectTheme = (theme: ThemeConfig) => {
      onThemeChange({ ...theme, atmosphereEffect: theme.atmosphereEffect });
      onClose();
  };
  
  const handleEffectChange = (val: string) => {
      const effect = val as AtmosphereType;
      setSelectedEffect(effect);
      onThemeChange({ ...currentTheme, atmosphereEffect: effect });
  };

  const filteredPresets = selectedCategory === 'All' 
    ? ALL_PRESETS 
    : ALL_PRESETS.filter(p => p.categoryName === selectedCategory);

  const effectOptions = [
      { value: 'none', label: '无特效' },
      { value: 'fireworks', label: '✨ 璀璨烟花' },
      { value: 'money', label: '💰 暴富元宝' },
      { value: 'dragon', label: '🐉 祥龙献瑞' },
      { value: 'god', label: '🎅 财神驾到' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-[var(--card-bg)] w-full max-w-7xl h-[90vh] rounded-3xl border-2 border-[var(--border-color)] shadow-2xl overflow-hidden flex flex-col animate-pop text-[var(--text-color)]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[var(--border-color)] bg-[var(--sidebar-bg)]">
            <div className="flex items-center gap-4">
                <div className="p-2 bg-[var(--primary-color)] text-white rounded-lg">
                    <Palette size={24}/> 
                </div>
                <h2 className="text-2xl font-black">主题工坊</h2>
            </div>
            
            <div className="flex gap-2">
                 <button onClick={() => setActiveTab('gallery')} className={`px-4 py-2 rounded-full font-bold transition-colors ${activeTab === 'gallery' ? 'bg-[var(--primary-color)] text-white' : 'bg-[var(--bg-color)] border border-[var(--border-color)]'}`}>
                     皮肤库 ({ALL_PRESETS.length})
                 </button>
                 <button onClick={() => setActiveTab('ai')} className={`px-4 py-2 rounded-full font-bold transition-colors ${activeTab === 'ai' ? 'bg-[var(--primary-color)] text-white' : 'bg-[var(--bg-color)] border border-[var(--border-color)]'}`}>
                     AI 定制
                 </button>
                 <button onClick={() => setActiveTab('settings')} className={`px-4 py-2 rounded-full font-bold transition-colors ${activeTab === 'settings' ? 'bg-[var(--primary-color)] text-white' : 'bg-[var(--bg-color)] border border-[var(--border-color)]'}`}>
                     特效设置
                 </button>
            </div>

            <button onClick={onClose} className="p-2 hover:bg-black/10 rounded-full"><X size={22}/></button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden bg-[var(--bg-color)] flex">
            
            {/* Gallery View */}
            {activeTab === 'gallery' && (
                <div className="flex-1 flex flex-col h-full">
                    {/* Category Filter */}
                    <div className="p-4 border-b border-[var(--border-color)] bg-[var(--card-bg)] overflow-x-auto whitespace-nowrap scrollbar-hide flex gap-2">
                        <button onClick={() => setSelectedCategory('All')} className={`px-4 py-1.5 rounded-full text-sm font-bold border transition-colors ${selectedCategory === 'All' ? 'bg-[var(--text-color)] text-[var(--bg-color)]' : 'border-[var(--border-color)] opacity-70'}`}>全部</button>
                        {CATEGORIES.map(cat => (
                             <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-1.5 rounded-full text-sm font-bold border transition-colors ${selectedCategory === cat ? 'bg-[var(--text-color)] text-[var(--bg-color)]' : 'border-[var(--border-color)] opacity-70'}`}>{cat}</button>
                        ))}
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 content-start">
                        {filteredPresets.map(theme => (
                            <button key={theme.id} onClick={() => handleSelectTheme(theme)} className={`relative flex flex-col rounded-2xl border-2 transition-all h-32 overflow-hidden shadow-sm group hover:scale-105 active:scale-95 text-left ${currentTheme.id === theme.id ? 'border-[var(--primary-color)] ring-4 ring-[var(--primary-color)]/20' : 'border-transparent'}`} style={{ background: theme.bgColor }}>
                                {/* Preview Swatches */}
                                <div className="absolute top-2 right-2 flex gap-1 z-10">
                                    <div className="w-5 h-5 rounded-full border border-white/20 shadow-sm" style={{ background: theme.primaryColor }}></div>
                                    <div className="w-5 h-5 rounded-full border border-white/20 shadow-sm" style={{ background: theme.secondaryColor }}></div>
                                </div>
                                
                                <div className="mt-auto p-2 bg-white/90 backdrop-blur-sm w-full border-t border-black/5">
                                    <span className="font-bold text-xs text-black line-clamp-1 block">{theme.name}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* AI Generator View */}
            {activeTab === 'ai' && (
                <div className="flex-1 p-8 flex flex-col items-center justify-center space-y-8 bg-[var(--bg-color)] text-[var(--text-color)]">
                    <div className="w-24 h-24 bg-[var(--primary-color)] rounded-full flex items-center justify-center animate-pulse">
                        <Sparkles size={48} className="text-white"/>
                    </div>
                    <h2 className="text-3xl font-black">AI 灵感生成</h2>
                    <p className="text-lg opacity-70 text-center max-w-lg">输入你想要的风格描述（例如：赛博朋克深海、粉色独角兽梦境、极简黑白建筑），AI 将为您生成专属主题。</p>
                    
                    <div className="w-full max-w-xl flex gap-3">
                        <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="描述你的梦幻主题..." className="flex-1 px-6 py-4 rounded-2xl border-4 border-[var(--border-color)] bg-[var(--card-bg)] text-lg font-bold outline-none focus:border-[var(--primary-color)] text-[var(--text-color)]" />
                        <button onClick={handleGenerate} disabled={isGenerating} className="px-8 py-4 bg-[var(--primary-color)] text-white font-black rounded-2xl text-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed">
                            {isGenerating ? '生成中...' : '立即生成'}
                        </button>
                    </div>
                </div>
            )}

            {/* Settings View */}
            {activeTab === 'settings' && (
                <div className="flex-1 p-8 bg-[var(--bg-color)] text-[var(--text-color)]">
                     <div className="max-w-2xl mx-auto space-y-8">
                        <div className="space-y-4">
                            <h3 className="font-black text-xl flex items-center gap-2 border-b-2 border-[var(--border-color)] pb-2">
                                <PartyPopper size={24}/> 气氛组特效
                            </h3>
                            <p className="opacity-70 font-bold">选择一个全屏动态特效，为您的工具箱增添氛围。</p>
                            <div className="grid grid-cols-1 gap-4">
                                {effectOptions.map(opt => (
                                    <button 
                                        key={opt.value}
                                        onClick={() => handleEffectChange(opt.value)}
                                        className={`flex items-center justify-between p-4 rounded-xl border-2 font-bold transition-all ${selectedEffect === opt.value ? 'border-[var(--primary-color)] bg-[var(--card-bg)] shadow-md text-[var(--primary-color)]' : 'border-[var(--border-color)] text-[var(--text-color)] hover:bg-[var(--card-bg)]'}`}
                                    >
                                        <span>{opt.label}</span>
                                        {selectedEffect === opt.value && <div className="w-3 h-3 rounded-full bg-[var(--primary-color)]"></div>}
                                    </button>
                                ))}
                            </div>
                        </div>
                     </div>
                </div>
            )}

        </div>
      </div>
    </div>
  );
};

export default ThemeSwitcher;
