
import React, { useState, useMemo, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ToolCard from './components/ToolCard';
import SubmitModal from './components/SubmitModal';
import VideoUploadModal from './components/VideoUploadModal';
import AboutModal from './components/AboutModal';
import ThemeSwitcher from './components/ThemeSwitcher';
import AdminLoginModal from './components/AdminLoginModal'; 
import MusicPlayer from './components/MusicPlayer';
import ApiModal from './components/ApiModal';
import FunEffects, { EffectType } from './components/FunEffects';
import ReversePromptModal from './components/ReversePromptModal';
import { VirtualGrid } from './components/VirtualGrid'; 
import { TOOLS, CATEGORIES, DATA_VERSION } from './constants';
import { Tool, Category, ThemeConfig, GlobalSettings, AtmosphereType } from './types';
import { FolderPlus, Sparkles, Heart, Zap, Gift, X, Settings, Volume2, Server, LayoutDashboard, PartyPopper, ChevronDown, ChevronUp, Image as ImageIcon, Video, Film } from 'lucide-react';

const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
    marqueeSpeed: 20,
    customMarqueeText: '',
    marqueeStyleClass: '',
    marqueeAnimClass: '',
    siteTitle: '小渝児宝箱',
    siteLogo: '',
    bannerTitle: '2026小渝兒百宝箱', 
    bannerAnimEffect: 'bounce', // Default bounce
    aboutContent: '',
    aboutLogo: '',
    globalTextEffectClass: '',
    enableSmartGreeting: true,
    contactQQ: '307779523',
    contactWechat: 'XiaoYu_R1999',
    enable24HourTime: true // Default 24h
};

// Internal Typewriter Component (Infinite Loop with Multiple Texts)
const TypewriterText: React.FC = () => {
    const TEXTS = [
        "收录 341+ 个超可爱的 AI 工具",
        "让效率飞起来！",
        "发现全球最新 AI 黑科技",
        "每日更新，保持领先",
        "你的专属 AI 导航站",
        "一键复制提示词，轻松创作",
        "视频反推，拆解爆款逻辑",
        "图片反推，还原设计灵感",
        "免费 API 配置教程",
        "前端小白也能轻松部署",
        "2026 新年限定皮肤上线",
        "财神贺岁，好运连连",
        "魔法上网，畅游未来",
        "找工具，就来小渝兒百宝箱",
        "收藏我，不再迷路"
    ];

    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);

    useEffect(() => {
        const handleType = () => {
            const i = loopNum % TEXTS.length;
            const fullText = TEXTS[i];

            setCurrentText(isDeleting 
                ? fullText.substring(0, currentText.length - 1) 
                : fullText.substring(0, currentText.length + 1)
            );

            setTypingSpeed(isDeleting ? 30 : 150);

            if (!isDeleting && currentText === fullText) {
                setTimeout(() => setIsDeleting(true), 2000); // Pause at end
            } else if (isDeleting && currentText === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleType, typingSpeed);
        return () => clearTimeout(timer);
    }, [currentText, isDeleting, loopNum, typingSpeed]);

    return (
        <span className="inline-block min-w-[200px]">
            {currentText}
            <span className="animate-pulse">|</span>
        </span>
    );
};

// Internal Wave Component
const DynamicWave: React.FC = () => {
    return (
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
            <svg className="relative block w-[calc(100%+1.3px)] h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="currentColor" className="text-[var(--primary-color)] opacity-20 animate-wave-slow"></path>
                <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" fill="currentColor" className="text-[var(--primary-color)] opacity-40 animate-wave-medium"></path>
                <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="currentColor" className="text-[var(--primary-color)] opacity-60 animate-wave-fast"></path>
            </svg>
            <style>{`
                @keyframes wave {
                    0% { transform: translateX(0); }
                    50% { transform: translateX(-25%); }
                    100% { transform: translateX(0); }
                }
                .animate-wave-slow { animation: wave 15s cubic-bezier(0.36, 0.45, 0.63, 0.53) infinite; }
                .animate-wave-medium { animation: wave 10s cubic-bezier(0.36, 0.45, 0.63, 0.53) infinite; }
                .animate-wave-fast { animation: wave 7s cubic-bezier(0.36, 0.45, 0.63, 0.53) infinite; }
            `}</style>
        </div>
    );
};

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [transparencyLevel, setTransparencyLevel] = useState<number>(100); 

  const mainScrollRef = useRef<HTMLDivElement>(null); 
  
  // --- VERSION CONTROL & DATA INIT ---
  const [allTools, setAllTools] = useState<Tool[]>(() => {
      const localVer = localStorage.getItem('data_version');
      if (localVer !== DATA_VERSION) {
          localStorage.setItem('data_version', DATA_VERSION);
          localStorage.removeItem('app_tools_data');
          localStorage.removeItem('app_categories_data');
          return TOOLS;
      }
      
      const saved = localStorage.getItem('app_tools_data');
      if (!saved) return TOOLS;
      try {
          const localTools: Tool[] = JSON.parse(saved);
          return localTools.length > 0 ? localTools : TOOLS;
      } catch (e) { return TOOLS; }
  });

  const [categories, setCategories] = useState<Category[]>(() => {
     const localVer = localStorage.getItem('data_version');
     if (localVer !== DATA_VERSION) return CATEGORIES;

     try {
         const saved = localStorage.getItem('app_categories_data');
         if (saved) {
             const parsed: Category[] = JSON.parse(saved);
             return parsed.map(c => {
                 const defaultCat = CATEGORIES.find(dc => dc.id === c.id);
                 return {
                     ...c,
                     icon: defaultCat ? defaultCat.icon : <FolderPlus size={20} />
                 };
             });
         }
         return CATEGORIES;
     } catch { return CATEGORIES; }
  });

  const [globalSettings, setGlobalSettings] = useState<GlobalSettings>(() => {
      try {
          const saved = localStorage.getItem('app_global_settings');
          return saved ? JSON.parse(saved) : DEFAULT_GLOBAL_SETTINGS;
      } catch { return DEFAULT_GLOBAL_SETTINGS; }
  });

  useEffect(() => { localStorage.setItem('app_categories_data', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('app_global_settings', JSON.stringify(globalSettings)); }, [globalSettings]);
  useEffect(() => { localStorage.setItem('app_tools_data', JSON.stringify(allTools)); }, [allTools]);
  
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [editingTool, setEditingTool] = useState<Tool | null>(null); 
  const [isVideoUploadModalOpen, setIsVideoUploadModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isAdminAuthOpen, setIsAdminAuthOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false); 
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [isReversePromptOpen, setIsReversePromptOpen] = useState(false);
  const [reversePromptMode, setReversePromptMode] = useState<'image' | 'video'>('image');

  const [initialSubmitTab, setInitialSubmitTab] = useState<'tool' | 'settings' | 'apk' | 'tutorial' | 'sync'>('tool');
  const [tutorialVideo, setTutorialVideo] = useState<string | null>(null);
  const [activeEffect, setActiveEffect] = useState<AtmosphereType>('none');
  const [backgroundVideo, setBackgroundVideo] = useState<string | null>(null);
  const [isBgMuted, setIsBgMuted] = useState(false); 
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  // Marquee Real-time State
  const [marqueeContent, setMarqueeContent] = useState('');

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
        const saved = localStorage.getItem('user_favorites');
        return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => { localStorage.setItem('user_favorites', JSON.stringify(favorites)); }, [favorites]);

  const toggleFavorite = (toolId: string) => {
    setFavorites(prev => prev.includes(toolId) ? prev.filter(id => id !== toolId) : [...prev, toolId]);
  };

  const [currentTheme, setCurrentTheme] = useState<ThemeConfig>({
    id: 'lucky-cat',
    style: 'cny',
    primaryColor: '#FF5252',
    secondaryColor: '#FFB74D',
    bgColor: '#FFF8F0',
    name: 'Lucky Cat',
    categoryName: 'Preset',
    atmosphereEffect: 'money'
  });

  const handleThemeChange = (newTheme: ThemeConfig) => {
      setCurrentTheme(newTheme);
      setActiveEffect(newTheme.atmosphereEffect || 'none');
      setBackgroundVideo(null);
  };

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    root.style.setProperty('--primary-color', currentTheme.primaryColor);
    root.style.setProperty('--secondary-color', currentTheme.secondaryColor);
    
    if (currentTheme.cssParams) {
        Object.entries(currentTheme.cssParams).forEach(([key, value]) => root.style.setProperty(key, value as string));
    } else {
        root.style.setProperty('--card-bg', '#ffffff');
        root.style.setProperty('--sidebar-bg', '#ffffff');
    }

    if (currentTheme.customTextColor) root.style.setProperty('--text-color', currentTheme.customTextColor);
    else root.style.setProperty('--text-color', '#4E342E'); 

    if (backgroundVideo) {
        body.classList.add('has-custom-bg');
        root.style.setProperty('--bg-color', 'transparent');
        root.style.setProperty('--global-bg-image', 'none');
    } else if (currentTheme.backgroundImage) {
        body.classList.add('has-custom-bg');
        root.style.setProperty('--global-bg-image', currentTheme.backgroundImage);
    } else {
        body.classList.remove('has-custom-bg');
        root.style.setProperty('--bg-color', currentTheme.bgColor);
        root.style.setProperty('--global-bg-image', 'none');
    }
  }, [currentTheme, backgroundVideo]);


  useEffect(() => {
      const updateMarquee = () => {
          const now = new Date();
          const year = now.getFullYear();
          const month = now.getMonth() + 1;
          const day = now.getDate();
          const weekMap = ['日', '一', '二', '三', '四', '五', '六'];
          const week = weekMap[now.getDay()];
          const timeStr = now.toLocaleTimeString('zh-CN', { 
              hour12: !globalSettings.enable24HourTime, 
              hour: '2-digit', minute: '2-digit', second: '2-digit' 
          });

          const lunarDayMap = ['初一','初二','初三','初四','初五','初六','初七','初八','初九','初十',
                               '十一','十二','十三','十四','十五','十六','十七','十八','十九','二十',
                               '廿一','廿二','廿三','廿四','廿五','廿六','廿七','廿八','廿九','三十'];
          const lunarDay = lunarDayMap[(day + 5) % 30]; 
          const lunarStr = `农历: ${month}月${lunarDay}`;

          const hour = now.getHours();
          let timePeriod = '';
          let greeting = '';

          if (hour >= 0 && hour < 5) { timePeriod = "凌晨"; greeting = "夜深了，早点休息，身体是革命的本钱。"; }
          else if (hour >= 5 && hour < 8) { timePeriod = "早上"; greeting = "清晨好！新的一天开始了，加油！"; }
          else if (hour >= 8 && hour < 11) { timePeriod = "上午"; greeting = "工作学习辛苦了，保持专注！"; }
          else if (hour >= 11 && hour < 13) { timePeriod = "中午"; greeting = "午饭时间到！吃饱喝足，下午更有劲。"; }
          else if (hour >= 13 && hour < 18) { timePeriod = "下午"; greeting = "下午好，喝杯茶提提神，继续冲刺！"; }
          else { timePeriod = "晚上"; greeting = "晚上好，享受属于你的自由时光吧。"; }

          const suffix = "欢迎使用小渝兒百宝箱工具，这里一定有你想要的东西！收藏分享给你身边的朋友吧~";
          setMarqueeContent(`今天是: ${year}年${month}月${day}日 ${lunarStr} 星期${week} ${timePeriod} ${timeStr} ${greeting} ${suffix}`);
      };

      const interval = setInterval(updateMarquee, 1000);
      updateMarquee();
      return () => clearInterval(interval);
  }, [globalSettings.enable24HourTime]);


  const handleAddTool = (newTool: Tool) => {
    if (editingTool) setAllTools(prev => prev.map(t => t.id === newTool.id ? newTool : t));
    else setAllTools(prev => [newTool, ...prev]);
    setEditingTool(null);
  };
  const handleDeleteTool = (toolId: string) => {
      if (window.confirm("确定删除?")) setAllTools(prev => prev.filter(t => t.id !== toolId));
  };
  const handleEditTool = (tool: Tool) => {
      setEditingTool(tool);
      setInitialSubmitTab(tool.category === 'mobile-app' ? 'apk' : (tool.category === 'tutorial' ? 'tutorial' : 'tool'));
      setIsSubmitModalOpen(true);
  };
  const handleAdminAction = (targetTab: 'tool' | 'settings' | 'sync') => {
      setInitialSubmitTab(targetTab);
      if (isAdminLoggedIn) { setEditingTool(null); setIsSubmitModalOpen(true); } else setIsAdminAuthOpen(true);
  };

  const toggleCategory = (catId: string) => {
      setExpandedCategories(prev => {
          const next = new Set(prev);
          if (next.has(catId)) next.delete(catId);
          else next.add(catId);
          return next;
      });
  };

  const bannerAnimClass = useMemo(() => {
      switch(globalSettings.bannerAnimEffect) {
          case 'bounce': return 'animate-bounce';
          case 'pulse': return 'animate-pulse';
          case 'typewriter': return 'animate-pulse';
          default: return '';
      }
  }, [globalSettings.bannerAnimEffect]);

  const categorizedTools = useMemo(() => {
      if (selectedCategory !== 'all') return [];
      const groups: Record<string, Tool[]> = {};
      categories.forEach(c => {
          if (c.id === 'all' || c.id === 'favorites') return;
          groups[c.id] = [];
      });
      allTools.forEach(t => {
          if (groups[t.category]) groups[t.category].push(t);
      });
      return groups;
  }, [allTools, categories, selectedCategory]);

  const filteredTools = useMemo(() => {
    if (selectedCategory === 'all') return []; 
    return allTools.filter(tool => {
      let matchesCategory = false;
      if (selectedCategory === 'favorites') matchesCategory = favorites.includes(tool.id);
      else matchesCategory = tool.category === selectedCategory;
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || tool.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, allTools, favorites]);

  return (
    <div className="flex h-screen w-full overflow-hidden text-[var(--text-color)] relative">
      <FunEffects type={activeEffect} />
      {backgroundVideo && (
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
            <video ref={bgVideoRef} src={backgroundVideo} autoPlay loop muted={isBgMuted} playsInline className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-white/20"></div>
        </div>
      )}

      <div className="flex w-full h-full p-2 lg:p-6 gap-6">
          <Sidebar 
            categories={categories}
            selectedCategory={selectedCategory} 
            onSelectCategory={(id) => { setSelectedCategory(id); if (id !== 'all') setExpandedCategories(new Set()); else { /* Scroll to top */ } }}
            isOpen={isSidebarOpen}
            onCloseMobile={() => setIsSidebarOpen(false)}
            onOpenSubmit={() => handleAdminAction('tool')}
            isAdmin={isAdminLoggedIn}
            onEditCategory={(id, name) => setCategories(p => p.map(c => c.id === id ? {...c, name} : c))}
            onDeleteCategory={(id) => {setCategories(p => p.filter(c => c.id !== id)); setAllTools(p => p.filter(t => t.category !== id));}}
          />

          <div className="flex-1 relative flex flex-col h-full min-w-0 bg-transparent overflow-hidden">
              <Navbar 
                onSearch={setSearchQuery} 
                onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
                onOpenAbout={() => setIsAboutModalOpen(true)}
                onOpenTheme={() => setIsThemeOpen(true)}
                backgroundVideo={backgroundVideo}
                isMuted={isBgMuted}
                toggleMute={() => {if(bgVideoRef.current){bgVideoRef.current.muted=!isBgMuted; setIsBgMuted(!isBgMuted)}}}
                siteTitle={globalSettings.siteTitle}
                transparencyLevel={transparencyLevel}
                onTransparencyChange={setTransparencyLevel}
              />

              <div ref={mainScrollRef} className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth pr-1 mt-4">
                  <div className="px-2 md:px-4 pb-20 max-w-[1600px] mx-auto min-h-[calc(100vh-100px)]">
                       
                       {/* BANNER */}
                       {selectedCategory === 'all' && !searchQuery && (
                           <div className="mb-10 rounded-[32px] overflow-visible shadow-[8px_8px_0_var(--secondary-color)] border-4 border-white group relative bg-gradient-to-r from-red-500 to-orange-400">
                               <div className="w-full bg-black/20 backdrop-blur-sm py-2 px-4 border-b border-white/10 relative overflow-hidden z-20 rounded-t-[28px]">
                                   <div className="animate-marquee inline-block text-yellow-100 font-bold text-sm tracking-wide" style={{ animationDuration: `${globalSettings.marqueeSpeed}s` }}>
                                       {marqueeContent || globalSettings.customMarqueeText}
                                   </div>
                               </div>

                               <div className="p-8 md:p-12 relative z-10 overflow-hidden rounded-b-[28px]">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-2xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
                                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-300/30 rounded-full blur-xl -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
                                    
                                    <div className="relative z-10 max-w-3xl text-white">
                                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-sm font-bold mb-4 shadow-sm animate-bounce">
                                            <Gift size={16} className="text-yellow-200"/> <span>{globalSettings.enableSmartGreeting ? "新春快乐，好运连连！" : "欢迎光临"}</span>
                                        </div>
                                        <h1 className={`text-4xl md:text-6xl font-black mb-4 leading-tight tracking-tight drop-shadow-md ${bannerAnimClass}`}>
                                            {globalSettings.bannerTitle || '2026小渝兒百宝箱'}
                                        </h1>
                                        <p className="text-lg text-red-50 font-bold mb-8 max-w-xl opacity-90 h-8">
                                            <TypewriterText />
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-4 relative">
                                            <button onClick={() => setIsThemeOpen(true)} className="px-8 py-3 bg-white text-red-500 rounded-full font-black hover:scale-110 transition-transform shadow-lg flex items-center gap-2 border-4 border-transparent hover:border-yellow-200"><Zap size={20} fill="currentColor" /> 开始寻宝</button>
                                            <button onClick={() => setIsVideoUploadModalOpen(true)} className="px-6 py-3 bg-indigo-500 text-white border-2 border-indigo-300 rounded-full font-black hover:bg-indigo-400 hover:scale-105 transition-all flex items-center gap-2 shadow-md"><ImageIcon size={18} /> 动态壁纸</button>
                                            <button onClick={() => handleAdminAction('settings')} className="px-6 py-3 bg-yellow-400 text-yellow-900 border-2 border-yellow-200 rounded-full font-black hover:bg-yellow-300 hover:scale-105 transition-all flex items-center gap-2 shadow-md"><Settings size={18} /> 全局设置</button>
                                            <button onClick={() => setIsApiModalOpen(true)} className="px-6 py-3 bg-purple-600 text-white border-2 border-purple-200 rounded-full font-black hover:bg-purple-500 hover:scale-105 transition-all flex items-center gap-2 shadow-md"><Server size={18} /> API 配置</button>
                                        </div>
                                        
                                        <div className="flex flex-wrap gap-3 mt-4">
                                            <button 
                                                onClick={() => { setReversePromptMode('video'); setIsReversePromptOpen(true); }}
                                                className="px-5 py-2 bg-orange-500/90 hover:bg-orange-500 text-white text-sm font-bold rounded-full shadow-sm flex items-center gap-2 border border-orange-300 transition-transform hover:scale-105"
                                            >
                                                <Film size={16}/> 视频反推神器
                                            </button>
                                            <button 
                                                onClick={() => { setReversePromptMode('image'); setIsReversePromptOpen(true); }}
                                                className="px-5 py-2 bg-pink-500/90 hover:bg-pink-500 text-white text-sm font-bold rounded-full shadow-sm flex items-center gap-2 border border-pink-300 transition-transform hover:scale-105"
                                            >
                                                <ImageIcon size={16}/> 图片反推神器
                                            </button>
                                        </div>

                                    </div>
                                    <div className="absolute right-4 top-16 lg:right-8 z-30 lg:block"><MusicPlayer /></div>
                                    
                                    {/* Caishen Dynamic Character */}
                                    <div className="absolute bottom-0 right-10 z-20 animate-[bounce_3s_infinite] select-none pointer-events-none hidden md:block">
                                        <div className="text-[120px] filter drop-shadow-2xl hover:scale-110 transition-transform cursor-pointer">
                                            🎅
                                        </div>
                                        <div className="absolute -top-4 -right-4 bg-yellow-400 text-red-600 text-xs font-black px-3 py-1 rounded-full border-2 border-red-600 animate-pulse whitespace-nowrap">
                                            恭喜发财!
                                        </div>
                                    </div>
                               </div>
                           </div>
                       )}

                       {/* MAIN CONTENT */}
                       {selectedCategory === 'all' && !searchQuery ? (
                           <div className="space-y-6">
                               {categories.filter(c => c.id !== 'all' && c.id !== 'favorites').map(cat => {
                                   const toolsInCat = categorizedTools[cat.id] || [];
                                   if (toolsInCat.length === 0) return null;
                                   const isExpanded = expandedCategories.has(cat.id);
                                   
                                   return (
                                       <div key={cat.id} className="bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-[24px] overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md">
                                           <button 
                                                onClick={() => toggleCategory(cat.id)}
                                                className="w-full flex items-center justify-between p-5 bg-[var(--bg-color)]/50 hover:bg-[var(--primary-color)]/5 transition-colors"
                                           >
                                               <div className="flex items-center gap-3">
                                                   <div className="p-2 bg-white rounded-xl shadow-sm text-[var(--primary-color)]">{cat.icon}</div>
                                                   <h3 className="text-lg font-black text-[var(--text-color)]">{cat.name}</h3>
                                                   <span className="text-xs font-bold text-[var(--text-muted)] bg-white px-2 py-1 rounded-full">{toolsInCat.length}</span>
                                               </div>
                                               <div className={`transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                                                   <ChevronDown size={24} className="text-[var(--text-muted)]"/>
                                               </div>
                                           </button>
                                           
                                           {isExpanded && (
                                                <div className="p-5 border-t-2 border-[var(--border-color)] bg-[var(--bg-color)]/30 animate-in slide-in-from-top-2">
                                                    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                                                        {toolsInCat.map(tool => (
                                                            <div key={tool.id} className="h-full">
                                                                <ToolCard 
                                                                    tool={tool} 
                                                                    isFavorite={favorites.includes(tool.id)}
                                                                    onToggleFavorite={() => toggleFavorite(tool.id)}
                                                                    onPlayTutorial={(url) => setTutorialVideo(url)}
                                                                    isAdmin={isAdminLoggedIn}
                                                                    onEdit={() => handleEditTool(tool)}
                                                                    onDelete={() => handleDeleteTool(tool.id)}
                                                                />
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                           )}
                                       </div>
                                   );
                               })}
                           </div>
                       ) : (
                           <div>
                               <div className="flex items-center justify-between mb-6 px-2">
                                   <div>
                                       <h2 className="text-2xl font-black text-[var(--text-color)] flex items-center gap-2">
                                           {categories.find(c => c.id === selectedCategory)?.name || '搜索结果'}
                                       </h2>
                                       <p className="text-sm text-[var(--text-muted)] mt-1 font-bold bg-white/50 px-2 py-0.5 rounded-lg inline-block">找到 {filteredTools.length} 个好东西</p>
                                   </div>
                               </div>
                               <VirtualGrid<Tool>
                                   items={filteredTools}
                                   scrollContainerRef={mainScrollRef}
                                   renderItem={(tool) => (
                                       <ToolCard 
                                           tool={tool} 
                                           isFavorite={favorites.includes(tool.id)}
                                           onToggleFavorite={() => toggleFavorite(tool.id)}
                                           onPlayTutorial={(url) => setTutorialVideo(url)}
                                           isAdmin={isAdminLoggedIn}
                                           onEdit={() => handleEditTool(tool)}
                                           onDelete={() => handleDeleteTool(tool.id)}
                                       />
                                   )}
                               />
                           </div>
                       )}

                       <footer className="mt-24 pb-8 text-center relative overflow-hidden">
                            {/* Cool Dynamic Wave Footer */}
                            <DynamicWave />
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-red-100 text-xs font-bold text-red-400 relative z-10">
                                <span>Made with</span> <Heart size={12} fill="currentColor" /> <span>by XiaoYuEr</span>
                            </div>
                       </footer>
                  </div>
              </div>
          </div>
      </div>

      <AdminLoginModal isOpen={isAdminAuthOpen} onClose={() => setIsAdminAuthOpen(false)} onSuccess={() => { setIsAdminLoggedIn(true); setEditingTool(null); setIsSubmitModalOpen(true); }} />
      <SubmitModal 
          isOpen={isSubmitModalOpen} 
          onClose={() => setIsSubmitModalOpen(false)} 
          onSubmit={handleAddTool} 
          categories={categories} 
          onAddCategory={c => setCategories(p => [...p, c])} 
          initialTab={initialSubmitTab} 
          initialData={editingTool} 
          isAdmin={isAdminLoggedIn} 
          globalSettings={globalSettings} 
          onUpdateSettings={setGlobalSettings}
          allToolsExport={allTools} 
      />
      <VideoUploadModal isOpen={isVideoUploadModalOpen} onClose={() => setIsVideoUploadModalOpen(false)} onUpload={(url) => {setBackgroundVideo(url); setIsBgMuted(false);}} />
      <ThemeSwitcher isOpen={isThemeOpen} onClose={() => setIsThemeOpen(false)} currentTheme={currentTheme} onThemeChange={handleThemeChange} onOpenVideoUpload={() => setIsVideoUploadModalOpen(true)} />
      <AboutModal isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} content={globalSettings.aboutContent} siteTitle={globalSettings.siteTitle} siteLogo={globalSettings.siteLogo} aboutLogo={globalSettings.aboutLogo} contactQQ={globalSettings.contactQQ} contactWechat={globalSettings.contactWechat} />
      <ApiModal isOpen={isApiModalOpen} onClose={() => setIsApiModalOpen(false)} />
      <ReversePromptModal isOpen={isReversePromptOpen} onClose={() => setIsReversePromptOpen(false)} initialMode={reversePromptMode} />

      {tutorialVideo && (
         <div className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4 animate-in fade-in duration-200 backdrop-blur-sm">
             <button onClick={() => setTutorialVideo(null)} className="absolute top-6 right-6 text-white hover:text-red-400 p-2 bg-white/10 rounded-full transition-colors"><X size={32} /></button>
             <div className="w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/20">
                 <video src={tutorialVideo} controls autoPlay className="w-full h-full object-contain" />
             </div>
         </div>
      )}
    </div>
  );
};

export default App;
