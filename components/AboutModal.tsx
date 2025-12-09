
import React, { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  content?: string;
  siteTitle?: string;
  siteLogo?: string;
  aboutLogo?: string;
  contactQQ?: string;
  contactWechat?: string;
}

const AboutModal: React.FC<AboutModalProps> = ({ 
    isOpen, 
    onClose,
    content,
    siteTitle,
    siteLogo,
    aboutLogo,
    contactQQ,
    contactWechat
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const qq = contactQQ || '307779523';
  const wechat = contactWechat || 'XiaoYu_R1999';
  const displayLogo = aboutLogo || siteLogo;

  const handleQQClick = (e: React.MouseEvent) => {
      e.preventDefault();
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      if (isMobile) {
          window.location.href = `mqqwpa://im/chat?chat_type=wpa&uin=${qq}&version=1&src_type=web`;
      } else {
          window.location.href = `tencent://message/?uin=${qq}&Site=XiaoYuEr&Menu=yes`;
      }
  };

  const handleWechatClick = () => {
    navigator.clipboard.writeText(wechat).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }).catch(() => alert("复制失败"));
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) setTimeout(() => window.location.href = "weixin://", 500);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Theme Synchronized Modal */}
      <div className="relative bg-[var(--card-bg)] w-full max-w-md rounded-[32px] border-4 border-[var(--border-color)] shadow-2xl animate-pop overflow-hidden">
        
        {/* Header Cover */}
        <div className="h-32 bg-[var(--primary-color)] relative overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>
             <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 rounded-full text-white transition-colors">
                 <X size={20} strokeWidth={3} />
             </button>
             <div className="text-white font-black text-2xl tracking-widest opacity-50 select-none">HELLO</div>
        </div>

        {/* Profile Content */}
        <div className="px-6 pb-8 text-center relative">
            <div className="w-28 h-28 mx-auto -mt-14 bg-[var(--card-bg)] rounded-full p-1.5 shadow-md rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="w-full h-full rounded-full overflow-hidden bg-gray-100 flex items-center justify-center border-4 border-[var(--border-color)]">
                    {displayLogo ? (
                        <img key={displayLogo} src={displayLogo} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                        <img src="https://ui-avatars.com/api/?name=XY&background=random" className="w-full h-full object-cover" />
                    )}
                </div>
            </div>

            <h2 className="mt-4 text-2xl font-black text-[var(--text-color)]">{siteTitle || '小渝児'}</h2>
            <p className="text-xs font-bold text-[var(--secondary-color)] mb-6 bg-[var(--secondary-color)]/10 inline-block px-3 py-1 rounded-full border border-[var(--secondary-color)]/20">✨ AI 探索家 & 全栈开发者 ✨</p>

            <div className="bg-[var(--bg-color)] rounded-2xl p-5 text-left mb-6 shadow-inner border-2 border-[var(--border-color)]">
                <p className="text-sm text-[var(--text-color)] leading-relaxed font-bold whitespace-pre-wrap opacity-90">
                    {content || `👋 嗨！我是小渝児。\n\n致力于为您筛选全球最好用、最前沿的 AI 工具。希望这个小小的百宝箱能给你带来惊喜！`}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <button onClick={handleQQClick} className="flex items-center justify-center gap-2 p-3 bg-[var(--card-bg)] border-2 border-blue-100 rounded-xl hover:bg-blue-50 transition-colors group">
                    <div className="bg-blue-100 p-1.5 rounded-full group-hover:scale-110 transition-transform">
                        <MessageCircle size={16} className="text-blue-500" />
                    </div>
                    <div className="text-left">
                        <span className="block text-[10px] text-gray-400 font-bold">QQ</span>
                        <span className="block text-xs font-black text-blue-800">{qq}</span>
                    </div>
                </button>

                <button onClick={handleWechatClick} className="flex items-center justify-center gap-2 p-3 bg-[var(--card-bg)] border-2 border-green-100 rounded-xl hover:bg-green-50 transition-colors group relative overflow-hidden">
                    {copied && <div className="absolute inset-0 bg-green-400 flex items-center justify-center text-white font-bold text-xs">已复制!</div>}
                    <div className="bg-green-100 p-1.5 rounded-full group-hover:scale-110 transition-transform">
                        <MessageCircle size={16} className="text-green-500" />
                    </div>
                    <div className="text-left">
                        <span className="block text-[10px] text-gray-400 font-bold">WeChat</span>
                        <span className="block text-xs font-black text-green-800">{wechat}</span>
                    </div>
                </button>
            </div>
            
            <div className="mt-6 pt-4 border-t-2 border-dashed border-[var(--border-color)]">
                <p className="text-xs text-[var(--text-color)] opacity-50 font-bold">Made with ❤️ by XiaoYuEr</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;
