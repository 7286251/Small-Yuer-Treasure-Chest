
import React, { useState, useRef } from 'react';
import { ExternalLink, Star, PlayCircle, Heart, Copy, Smartphone, MoreHorizontal, ArrowUpRight, Zap, Download, MonitorPlay } from 'lucide-react';
import { Tool } from '../types';

interface ToolCardProps {
  tool: Tool;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onPlayTutorial?: (videoUrl: string) => void;
  isAdmin?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ 
    tool, 
    isFavorite, 
    onToggleFavorite, 
    onPlayTutorial,
    isAdmin,
    onEdit,
    onDelete
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleAction = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (tool.category === 'tutorial' && tool.video && onPlayTutorial) {
          onPlayTutorial(tool.video);
      } else if (tool.category === 'mobile-app' || tool.category === 'apk') {
          if (tool.downloadUrl) {
            const link = document.createElement('a');
            link.href = tool.downloadUrl;
            link.setAttribute('download', `${tool.name}.apk`);
            link.target = "_blank";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          } else {
             alert("未配置下载链接");
          }
      } else if (tool.category === 'text-effect' && tool.prompt) {
          navigator.clipboard.writeText(tool.prompt);
          alert("✨ 提示词已复制！去创造吧！");
      } else {
          window.open(tool.url, '_blank');
      }
  };

  const showVideo = tool.category === 'tutorial' || tool.video;

  // Render Logic for the Action Button based on category
  const renderActionButton = () => {
      let label = "立即访问";
      let icon = <ArrowUpRight size={14} strokeWidth={3} />;
      let bgClass = "bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-500 hover:text-white";

      if (tool.category === 'mobile-app' || tool.category === 'apk') {
          label = "下载 APK";
          icon = <Download size={14} strokeWidth={3} />;
          bgClass = "bg-green-50 text-green-600 border-green-100 hover:bg-green-500 hover:text-white";
      } else if (tool.category === 'text-effect') {
          label = "复制提示词";
          icon = <Copy size={14} strokeWidth={3} />;
          bgClass = "bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-500 hover:text-white";
      } else if (tool.category === 'tutorial') {
          label = "观看教程";
          icon = <MonitorPlay size={14} strokeWidth={3} />;
          bgClass = "bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-500 hover:text-white";
      }

      return (
          <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border transition-all shadow-sm ${bgClass}`}>
              {icon} <span>{label}</span>
          </button>
      );
  };

  return (
    <div 
        className="cute-card group relative flex flex-col h-full overflow-hidden cursor-pointer"
        onMouseEnter={() => { setIsHovered(true); videoRef.current?.play().catch(()=>{}); }}
        onMouseLeave={() => { setIsHovered(false); videoRef.current?.pause(); }}
        onClick={handleAction}
    >
        {/* NEW RIBBON */}
        {tool.isNew && (
            <div className="absolute top-0 left-0 z-20 overflow-hidden w-24 h-24 pointer-events-none">
                <div className="absolute top-0 left-0 bg-red-500 text-white text-[10px] font-black py-1 w-32 -rotate-45 -translate-x-9 translate-y-4 text-center shadow-md border-2 border-white">
                    NEW ✨
                </div>
            </div>
        )}

        {/* Visual Header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FFF8F0] border-b-2 border-[#FFE0E0]">
            {showVideo && tool.video ? (
                <video 
                    ref={videoRef}
                    src={tool.video} 
                    muted 
                    loop 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    poster={tool.image}
                />
            ) : (
                <img 
                    src={tool.image || `https://ui-avatars.com/api/?name=${tool.name}&background=ff5252&color=fff&font-size=0.5`} 
                    alt={tool.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
            )}
            
            {/* Top Right Actions */}
            <div className="absolute top-3 right-3 flex gap-2 z-20">
                 <button 
                    onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
                    className={`p-2 rounded-full border-2 border-white shadow-sm transition-transform active:scale-90 ${isFavorite ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-400'}`}
                 >
                     <Heart size={16} fill={isFavorite ? "currentColor" : "none"} strokeWidth={3} />
                 </button>
            </div>
            
            {/* Pricing Tag */}
            {tool.pricing && (
                <div className="absolute top-3 left-3 z-20">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-black border-2 border-white shadow-sm ${
                        tool.pricing === 'Paid' ? 'bg-black text-white' :
                        tool.pricing === 'Freemium' ? 'bg-yellow-400 text-black' :
                        'bg-green-500 text-white'
                    }`}>
                        {tool.pricing}
                    </span>
                </div>
            )}

            {/* Play Button Overlay */}
            {showVideo && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-14 h-14 rounded-full bg-white/40 backdrop-blur-sm flex items-center justify-center border-2 border-white shadow-lg group-hover:scale-125 transition-transform">
                        <PlayCircle size={32} className="text-white drop-shadow-md" fill="rgba(255,255,255,0.5)" />
                    </div>
                </div>
            )}
        </div>

        {/* Content Body */}
        <div className="flex-1 p-5 flex flex-col relative bg-white">
             <div className="flex justify-between items-start mb-2">
                 <h3 className="font-black text-[#4E342E] text-lg leading-tight line-clamp-1 group-hover:text-[#FF5252] transition-colors pr-2">
                     {tool.name}
                 </h3>
                 {tool.rating && (
                     <div className="flex items-center gap-1 text-xs font-black text-white bg-[#FFB74D] px-2 py-1 rounded-full shadow-[2px_2px_0_#FFE0B2] flex-shrink-0 -rotate-2">
                         <Star size={10} fill="currentColor" /> {tool.rating}
                     </div>
                 )}
             </div>
             
             <p className="text-sm text-[#8D6E63] leading-relaxed line-clamp-2 mb-4 font-bold flex-1">
                 {tool.description}
             </p>

             <div className="flex items-center justify-between mt-auto">
                 <div className="flex gap-1 flex-wrap max-w-[50%]">
                     {tool.tags.slice(0, 2).map(tag => (
                         <span key={tag} className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-gray-100 text-gray-500">
                             #{tag}
                         </span>
                     ))}
                 </div>
                 
                 {/* Replaced Icon with Text Button */}
                 {renderActionButton()}
             </div>
        </div>

        {/* Admin Controls */}
        {isAdmin && (
            <div className="absolute bottom-3 left-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-30">
                <button onClick={(e) => { e.stopPropagation(); onEdit && onEdit(); }} className="p-1.5 bg-white rounded-full border border-gray-200 shadow hover:text-blue-500"><MoreHorizontal size={14}/></button>
            </div>
        )}
    </div>
  );
};

export default ToolCard;
