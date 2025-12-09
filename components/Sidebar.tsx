
import React, { useState } from 'react';
import { Edit2, Trash2, Check, X, Settings, Coffee } from 'lucide-react';
import { Category } from '../types';

interface SidebarProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  isOpen: boolean; 
  onCloseMobile: () => void;
  onOpenSubmit: () => void;
  isAdmin?: boolean;
  onEditCategory?: (id: string, newName: string) => void;
  onDeleteCategory?: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  categories,
  selectedCategory, 
  onSelectCategory, 
  isOpen, 
  onCloseMobile,
  onOpenSubmit,
  isAdmin,
  onEditCategory,
  onDeleteCategory
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [manageMode, setManageMode] = useState(false);

  const startEdit = (cat: Category) => {
      setEditingId(cat.id);
      setEditName(cat.name);
  };

  const saveEdit = (id: string) => {
      if (editName.trim() && onEditCategory) {
          onEditCategory(id, editName.trim());
      }
      setEditingId(null);
  };

  const handleDelete = (id: string) => {
      if (confirm("确定要删除此分类吗？")) {
          onDeleteCategory && onDeleteCategory(id);
      }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onCloseMobile}
      />

      {/* Synchronized Sidebar - using CSS Variables */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-72 h-[calc(100%-16px)] lg:h-auto m-2 lg:m-0
          bg-[var(--sidebar-bg)] border-4 border-[var(--border-color)] shadow-xl
          flex flex-col transform transition-transform duration-300 ease-out overflow-hidden
          rounded-[var(--radius-md)] text-[var(--text-color)]
          ${isOpen ? 'translate-x-0' : '-translate-x-[110%] lg:translate-x-0'}
        `}
      >
        {/* Brand Header */}
        <div className="p-6 bg-[var(--primary-color)] text-white relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full translate-x-1/3 -translate-y-1/3"></div>
            <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-white text-[var(--primary-color)] flex items-center justify-center shadow-md">
                    <Coffee size={22} strokeWidth={3} />
                </div>
                <div>
                    <h1 className="font-black text-xl tracking-wide">小渝児</h1>
                    <p className="text-xs font-bold text-white/80">百宝箱</p>
                </div>
            </div>

            {isAdmin && (
               <div className="absolute top-4 right-4">
                  <button 
                    onClick={() => setManageMode(!manageMode)}
                    className={`p-1.5 rounded-full transition-colors ${manageMode ? 'bg-white text-[var(--primary-color)]' : 'text-white/70 hover:text-white hover:bg-white/20'}`}
                  >
                      <Settings size={16} />
                  </button>
               </div>
            )}
        </div>

        {/* Categories List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-hide bg-[var(--sidebar-bg)] text-[var(--text-color)]">
            {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                    <div key={cat.id} className="group relative">
                        {editingId === cat.id ? (
                            <div className="flex items-center gap-2 p-2 bg-[var(--card-bg)] rounded-xl border-2 border-[var(--border-color)] shadow-sm animate-pop">
                                <input 
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="w-full text-sm font-bold bg-transparent outline-none min-w-0 text-[var(--text-color)] border-none focus:ring-0"
                                    autoFocus
                                />
                                <button onClick={() => saveEdit(cat.id)} className="text-green-500 p-1 hover:bg-green-50 rounded-full"><Check size={16}/></button>
                                <button onClick={() => setEditingId(null)} className="text-red-500 p-1 hover:bg-red-50 rounded-full"><X size={16}/></button>
                            </div>
                        ) : (
                            <button
                                onClick={() => {
                                    if (!manageMode) {
                                        onSelectCategory(cat.id);
                                        if(window.innerWidth < 1024) onCloseMobile();
                                    }
                                }}
                                className={`
                                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative
                                    ${isSelected
                                        ? 'bg-[var(--primary-color)] text-white font-black shadow-md translate-x-1 scale-105' 
                                        : 'text-[var(--text-color)] hover:bg-[var(--primary-color)]/10 font-bold border-2 border-transparent'}
                                `}
                            >
                                <span className={`transition-transform duration-300 ${isSelected ? 'scale-110 -rotate-12' : ''}`}>
                                    {React.isValidElement(cat.icon) ? React.cloneElement(cat.icon as React.ReactElement<any>, { size: 20 }) : cat.icon}
                                </span>
                                <span className="text-sm tracking-wide">{cat.name}</span>
                            </button>
                        )}

                        {manageMode && cat.id !== 'all' && cat.id !== 'favorites' && !editingId && (
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm rounded-full p-1 border border-gray-200 z-10">
                                <button onClick={() => startEdit(cat)} className="p-1.5 hover:text-blue-500 rounded-full text-gray-500"><Edit2 size={12}/></button>
                                <button onClick={() => handleDelete(cat.id)} className="p-1.5 hover:text-red-500 rounded-full text-gray-500"><Trash2 size={12}/></button>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[var(--sidebar-bg)] border-t-2 border-[var(--border-color)]">
             <button 
                onClick={onOpenSubmit}
                className="w-full py-3 bg-[var(--secondary-color)] text-white rounded-xl font-black text-sm shadow-md flex items-center justify-center gap-2 hover:brightness-105 transition-all active:scale-95"
             >
                <Settings size={18} />
                <span>后台管理</span>
             </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
