
import React, { useState } from 'react';
import { X, Lock, KeyRound, ChevronRight, HelpCircle, Eye, EyeOff } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const storedPwd = localStorage.getItem('admin_password');
    const validPwd = storedPwd || 'jinqiu03051015';

    if (password === validPwd) {
      onSuccess();
      onClose();
      setPassword('');
      setErrorMsg(null);
    } else {
      setErrorMsg("哎呀，密码不对哦！请重试");
      setTimeout(() => setErrorMsg(null), 3000);
      setPassword('');
    }
  };

  const handleForgotPassword = () => {
      if (window.confirm("忘记密码了？\n确定要重置为默认密码吗？")) {
          localStorage.removeItem('admin_password');
          alert("重置成功！默认密码: jinqiu03051015");
      }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Theme Synchronized */}
      <div className="relative bg-[var(--card-bg)] w-full max-w-sm rounded-[32px] border-4 border-[var(--border-color)] shadow-2xl animate-pop overflow-hidden">
        <div className="bg-[var(--primary-color)] p-6 text-center relative">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 backdrop-blur-md">
                 <Lock size={32} className="text-white" />
            </div>
            <h3 className="font-black text-white text-xl">管理员认证</h3>
            <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors">
                <X size={24} />
            </button>
        </div>
        
        <div className="p-8">
            <form onSubmit={handleSubmit} className="relative mb-6">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-[var(--primary-color)] opacity-60">
                        <KeyRound size={20} />
                    </div>
                    <input 
                        type={showPassword ? "text" : "password"}
                        autoFocus
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-20 py-3 border-2 border-[var(--border-color)] rounded-xl text-lg font-bold outline-none transition-all bg-[var(--bg-color)] text-[var(--text-color)] focus:border-[var(--primary-color)] placeholder-gray-400"
                        placeholder="请输入密码..."
                    />
                    
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="p-1.5 text-gray-400 hover:text-[var(--primary-color)] rounded-full transition-colors"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                        <button 
                            type="submit"
                            className="p-2 bg-[var(--primary-color)] text-white rounded-lg hover:brightness-110 transition-all shadow-md"
                        >
                            <ChevronRight size={18} strokeWidth={3} />
                        </button>
                    </div>
                </div>
            </form>
            
            {errorMsg && (
                 <div className="absolute top-[220px] left-0 right-0 mx-auto w-max max-w-[80%] px-4 py-2 bg-red-500 text-white text-xs font-bold rounded-full shadow-lg animate-bounce flex items-center gap-2 justify-center z-20">
                     <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                     {errorMsg}
                 </div>
            )}
            
            <button 
                onClick={handleForgotPassword} 
                className="text-xs text-[var(--text-color)] opacity-60 hover:text-[var(--primary-color)] hover:opacity-100 flex items-center justify-center w-full gap-1 transition-all font-bold"
            >
                <HelpCircle size={14} /> 忘记密码?
            </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginModal;
