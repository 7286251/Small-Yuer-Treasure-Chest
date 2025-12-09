import React, { useState } from 'react';
import { Search, Menu, Volume2, VolumeX, Layout, Bell, User, Star } from 'lucide-react';

interface NavbarProps {
  onSearch: (query: string) => void;
  onMenuClick: () => void;
  onOpenAbout: () => void;
  onOpenTheme: () => void;
  backgroundVideo?: string | null;
  isMuted?: boolean;
  toggleMute?: () => void;
  siteTitle: string;
  enableTypewriter?: boolean;
  transparencyLevel: number;
  onTransparencyChange: (val: number) => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
    onSearch, 
    onMenuClick, 
    onOpenAbout, 
    onOpenTheme,
    backgroundVideo,
    isMuted,
    toggleMute,
}) => {
  const [searchValue, setSearchValue] = useState('');
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchValue(val);
    onSearch(val);
  };

  return (
    <div className="sticky top-0 z-40 pt-2 px-2 md:px-6 w-full max-w-[1600px] mx-auto pointer-events-none">
       {/* Navbar Cloud Pill */}
       <nav className="bg-white/90 backdrop-blur-md px-3 md:px-5 py-3 rounded-full flex items-center justify-between gap-3 md:gap-6 pointer-events-auto max-w-5xl mx-auto shadow-[0_8px_20px_-6px_rgba(255,82,82,0.15)] border-2 border-white transition-all hover:scale-[1.01]">
          
          {/* Mobile Menu Trigger */}
          <button 
            onClick={onMenuClick} 
            className="lg:hidden p-2.5 rounded-full hover:bg-orange-50 text-[#4E342E] transition-colors"
          >
              <Menu size={22} strokeWidth={2.5} />
          </button>

          {/* Search Bar - Cute Bubble */}
          <div className="flex-1 max-w-lg relative group">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <Search size={18} className="text-orange-300 group-focus-within:text-orange-500 transition-colors" strokeWidth={3} />
              </div>
              <input 
                  type="text"
                  value={searchValue}
                  onChange={handleSearchChange}
                  placeholder="搜索神奇道具..."
                  className="w-full bg-[#FFF8F0] border-2 border-[#FFE0B2] focus:border-orange-400 rounded-full py-2.5 pl-10 pr-4 text-sm font-bold text-[#4E342E] placeholder-orange-200 focus:outline-none focus:ring-0 transition-all shadow-inner"
              />
          </div>

          {/* Right Actions Group */}
          <div className="flex items-center gap-2 md:gap-3">
             {backgroundVideo && (
                <button onClick={toggleMute} className="p-2.5 rounded-full bg-orange-50 text-orange-500 hover:bg-orange-100 transition-colors relative group border border-orange-100">
                    {isMuted ? <VolumeX size={18} strokeWidth={2.5} /> : <Volume2 size={18} strokeWidth={2.5} />}
                </button>
             )}

             <button 
                onClick={onOpenTheme} 
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 hover:bg-red-100 text-red-500 font-black text-xs transition-all border border-red-100"
             >
                <Layout size={16} strokeWidth={2.5} />
                <span>换肤</span>
             </button>

             <button onClick={onOpenAbout} className="p-1 rounded-full hover:scale-110 transition-transform group relative">
                <div className="w-10 h-10 rounded-full bg-[#FF5252] border-2 border-white shadow-md flex items-center justify-center overflow-hidden">
                    <User size={20} className="text-white" strokeWidth={2.5} />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
             </button>
          </div>
       </nav>
    </div>
  );
};

export default Navbar;