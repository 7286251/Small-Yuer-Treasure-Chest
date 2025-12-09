
import React, { useState, useRef, useEffect } from 'react';
import { X, FolderPlus, Image, Server, RefreshCw, Copy, Check, Upload, Smartphone, MonitorPlay, Code } from 'lucide-react';
import { Category, Tool, GlobalSettings } from '../types';
import CustomSelect from './CustomSelect';
import { DATA_VERSION } from '../constants';

interface SubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (tool: Tool) => void;
  categories: Category[];
  onAddCategory: (category: Category) => void;
  initialTab?: 'tool' | 'settings' | 'apk' | 'tutorial' | 'sync'; // Removed 'video'
  initialData?: Tool | null;
  isAdmin?: boolean;
  globalSettings?: GlobalSettings;
  onUpdateSettings?: (settings: GlobalSettings) => void;
  allToolsExport?: Tool[]; // Passed from App for sync/export
}

const SubmitModal: React.FC<SubmitModalProps> = ({ 
    isOpen, onClose, onSubmit, categories, onAddCategory, initialTab = 'tool', initialData, isAdmin, globalSettings, onUpdateSettings, allToolsExport 
}) => {
  const [activeTab, setActiveTab] = useState<'tool' | 'settings' | 'apk' | 'tutorial' | 'sync'>(initialTab);
  
  // Unified Form State covering all requirements
  const [formData, setFormData] = useState<any>({ 
      name: '', 
      url: '', 
      category: 'chat', 
      description: '', 
      tags: '', 
      prompt: '', 
      pricing: 'Free', 
      rating: 5.0, 
      downloadUrl: '', 
      version: '1.0.0', 
      fileSize: '',
      isNew: false
  });

  const [settingsData, setSettingsData] = useState<GlobalSettings>({
      marqueeSpeed: 20, customMarqueeText: '', marqueeStyleClass: '', marqueeAnimClass: '', siteTitle: '', siteLogo: '', bannerTitle: '', bannerAnimEffect: 'none', aboutContent: '', aboutLogo: '', globalTextEffectClass: '', enableSmartGreeting: true, contactQQ: '', contactWechat: '', enable24HourTime: false
  });
  
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [customCategoryName, setCustomCategoryName] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [apkFile, setApkFile] = useState<File | null>(null);
  const [copiedTools, setCopiedTools] = useState(false);
  const [copiedSettings, setCopiedSettings] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const apkInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const prevIsOpenRef = useRef(false);

  useEffect(() => {
     if (isOpen && !prevIsOpenRef.current) {
         if (initialData) {
             setFormData({ 
                 ...initialData, 
                 tags: initialData.tags.join(', '),
                 pricing: initialData.pricing || 'Free',
                 rating: initialData.rating || 5.0,
             });
             setImagePreview(initialData.image || null);
             setVideoPreview(initialData.video || null);
         } else {
             // Reset form
             setFormData({ name: '', url: '', category: 'chat', description: '', tags: '', prompt: '', pricing: 'Free', rating: 5.0, downloadUrl: '', version: '1.0.0', fileSize: '', isNew: false });
             setImagePreview(null);
             setVideoPreview(null);
             setApkFile(null);
             setActiveTab(initialTab);
         }
     }
     if (globalSettings) {
         setSettingsData(globalSettings);
     }
     prevIsOpenRef.current = isOpen;
  }, [isOpen, initialData, initialTab, globalSettings]);

  const updateSettingsImmediate = (updates: Partial<GlobalSettings>) => {
      const newSettings = { ...settingsData, ...updates };
      setSettingsData(newSettings);
      if (onUpdateSettings) onUpdateSettings(newSettings);
  };

  const handleImageChange = (e: any) => { const file = e.target.files?.[0]; if(file) { const reader = new FileReader(); reader.onloadend = () => setImagePreview(reader.result as string); reader.readAsDataURL(file); }};
  
  const handleLogoChange = (e: any) => { 
      const file = e.target.files?.[0]; 
      if(file) { 
          const reader = new FileReader(); 
          reader.onloadend = () => updateSettingsImmediate({ siteLogo: reader.result as string }); 
          reader.readAsDataURL(file); 
      }
  };

  const handleApkChange = (e: any) => { 
      const file = e.target.files?.[0]; 
      if(file) { 
          setApkFile(file); 
          setFormData({
              ...formData, 
              name: file.name.replace('.apk',''), 
              category: 'mobile-app', 
              fileSize: (file.size/1024/1024).toFixed(2)+' MB',
              downloadUrl: URL.createObjectURL(file) // Simulation
          }); 
      }
  };

  const handleVideoChange = (e: any) => {
      const file = e.target.files?.[0];
      if(file) {
          const videoUrl = URL.createObjectURL(file);
          setVideoPreview(videoUrl);
      }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'settings' || activeTab === 'sync') { onClose(); return; }

    let finalCategory = formData.category;

    if (isCustomCategory && customCategoryName) {
        const newCatId = `cat-${Date.now()}`;
        const newCat: Category = {
            id: newCatId,
            name: customCategoryName,
            icon: <FolderPlus size={20} />
        };
        onAddCategory(newCat);
        finalCategory = newCatId;
    }

    const newTool: Tool = {
      id: initialData ? initialData.id : Date.now().toString(),
      ...formData,
      category: finalCategory,
      tags: formData.tags.split(/[,，]/).map((t:string) => t.trim()).filter(Boolean),
      image: imagePreview || undefined,
      video: videoPreview || undefined,
      pricing: formData.pricing,
      rating: parseFloat(formData.rating),
    };
    onSubmit(newTool);
    onClose();
  };

  // Generate Code for Sync
  const generateToolsCode = () => {
      if (!allToolsExport) return '';
      const toolsJson = JSON.stringify(allToolsExport, null, 2);
      return `export const TOOLS: Tool[] = ${toolsJson};`;
  };

  const generateSettingsCode = () => {
      // Remove big blobs or keep them, user decision. Here we keep them.
      const settingsJson = JSON.stringify(settingsData, null, 2);
      return `
// Copy this object into your App.tsx DEFAULT_GLOBAL_SETTINGS
const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = ${settingsJson};
      `.trim();
  };

  const copyTools = () => {
      navigator.clipboard.writeText(generateToolsCode());
      setCopiedTools(true);
      setTimeout(() => setCopiedTools(false), 2000);
  };

  const copySettings = () => {
      navigator.clipboard.writeText(generateSettingsCode());
      setCopiedSettings(true);
      setTimeout(() => setCopiedSettings(false), 2000);
  };
  
  const categoryOptions = categories.filter(c => c.id !== 'all').map(c => ({ value: c.id, label: c.name, icon: c.icon }));
  categoryOptions.push({ value: 'custom_new', label: '+ 新增自定义分类', icon: <FolderPlus size={16}/> });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[var(--card-bg)] w-full max-w-4xl rounded-[28px] border-4 border-[var(--border-color)] shadow-xl animate-pop overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header Tabs */}
        <div className="flex items-center justify-between p-4 bg-[var(--sidebar-bg)] border-b-2 border-[var(--border-color)]">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide items-center">
                <span className="font-black text-lg text-[var(--text-color)] mr-4 whitespace-nowrap hidden md:block">后台管理</span>
                {['tool', 'apk', 'tutorial'].map(t => (
                    <button key={t} onClick={() => setActiveTab(t as any)} className={`px-4 py-1.5 rounded-full text-xs font-black whitespace-nowrap transition-colors ${activeTab === t ? 'bg-[var(--primary-color)] text-white' : 'bg-[var(--bg-color)] text-[var(--text-color)] border border-[var(--border-color)]'}`}>
                        {t === 'apk' ? '应用管理' : t === 'tutorial' ? '视频教程' : '工具管理'}
                    </button>
                ))}
                {isAdmin && <button onClick={() => setActiveTab('settings')} className={`px-4 py-1.5 rounded-full text-xs font-black transition-colors ${activeTab === 'settings' ? 'bg-[var(--secondary-color)] text-white' : 'bg-[var(--bg-color)] text-[var(--text-color)] border border-[var(--border-color)]'}`}>全局设置</button>}
                {isAdmin && <button onClick={() => setActiveTab('sync')} className={`px-4 py-1.5 rounded-full text-xs font-black transition-colors flex items-center gap-1 ${activeTab === 'sync' ? 'bg-blue-600 text-white' : 'bg-[var(--bg-color)] text-[var(--text-color)] border border-[var(--border-color)]'}`}><Code size={12}/> 数据同步</button>}
            </div>
            <button onClick={onClose} className="p-1.5 hover:bg-black/10 text-[var(--text-color)] rounded-full flex-shrink-0"><X size={20}/></button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 bg-[var(--bg-color)] text-[var(--text-color)]">
            
            {/* --- SYNC / EXPORT TAB --- */}
            {activeTab === 'sync' ? (
                <div className="space-y-6 h-full flex flex-col">
                    <div className="bg-blue-50 p-4 rounded-xl border-l-4 border-blue-500 text-blue-900 text-sm">
                        <h4 className="font-bold mb-2 flex items-center gap-2"><RefreshCw size={18}/> 实时更新解决方案 (请仔细阅读)</h4>
                        <p>由于这是一个纯前端项目，当您在后台修改数据后，<b>必须</b>手动同步代码到 GitHub 才能让所有用户看到更新。</p>
                        <p className="mt-2 text-red-500 font-bold">同步步骤：</p>
                        <ol className="list-decimal pl-5 mt-1 space-y-1">
                            <li>如果您修改了<b>应用/工具/教程</b>：请点击 <b className="text-blue-600">"复制工具数据"</b>，然后打开项目中的 <code>constants.tsx</code> 文件，替换 <code>export const TOOLS = ...</code> 部分。</li>
                            <li>如果您修改了<b>Logo/标题/特效</b>：请点击 <b className="text-purple-600">"复制设置数据"</b>，然后打开 <code>App.tsx</code>，更新 <code>DEFAULT_GLOBAL_SETTINGS</code> 对象。</li>
                            <li>记得在 <code>constants.tsx</code> 中更新 <code>DATA_VERSION</code> 版本号，强制用户端刷新缓存！</li>
                        </ol>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6 flex-1 min-h-0">
                        {/* Copy Tools Section */}
                        <div className="flex flex-col gap-2">
                             <div className="flex justify-between items-center">
                                 <h5 className="font-black text-sm">1. 工具数据 (Tools)</h5>
                                 <button onClick={copyTools} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold hover:bg-blue-200 flex items-center gap-1">
                                    {copiedTools ? <Check size={12}/> : <Copy size={12}/>} 复制代码
                                 </button>
                             </div>
                             <textarea readOnly value={generateToolsCode()} className="flex-1 w-full p-3 bg-gray-900 text-green-400 font-mono text-[10px] rounded-xl resize-none outline-none border-2 border-gray-700" />
                        </div>

                        {/* Copy Settings Section */}
                        <div className="flex flex-col gap-2">
                             <div className="flex justify-between items-center">
                                 <h5 className="font-black text-sm">2. 设置数据 (Settings)</h5>
                                 <button onClick={copySettings} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-bold hover:bg-purple-200 flex items-center gap-1">
                                    {copiedSettings ? <Check size={12}/> : <Copy size={12}/>} 复制代码
                                 </button>
                             </div>
                             <textarea readOnly value={generateSettingsCode()} className="flex-1 w-full p-3 bg-gray-900 text-purple-300 font-mono text-[10px] rounded-xl resize-none outline-none border-2 border-gray-700" />
                        </div>
                    </div>
                </div>
            ) : activeTab === 'settings' ? (
                /* --- SETTINGS TAB --- */
                <div className="space-y-6">
                     <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-[var(--card-bg)] p-4 rounded-xl border-2 border-[var(--border-color)] shadow-sm space-y-3">
                            <h4 className="font-black text-sm text-[var(--primary-color)]">网站品牌</h4>
                            <div>
                                <label className="text-xs font-bold opacity-70">网站标题 (Title)</label>
                                <input value={settingsData.siteTitle} onChange={e => updateSettingsImmediate({ siteTitle: e.target.value })} className="w-full p-2 text-sm font-bold bg-[var(--bg-color)] rounded-lg text-[var(--text-color)] border border-[var(--border-color)]" />
                            </div>
                            <div>
                                <label className="text-xs font-bold opacity-70">Logo 图片 (本地上传)</label>
                                <div className="flex gap-2 items-center mt-1" onClick={() => logoInputRef.current?.click()}>
                                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-[var(--border-color)] flex items-center justify-center cursor-pointer bg-[var(--bg-color)] overflow-hidden">
                                        {settingsData.siteLogo ? <img src={settingsData.siteLogo} className="w-full h-full object-cover"/> : <Upload size={16} className="text-[var(--text-muted)]"/>}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xs text-[var(--text-muted)]">点击上传新 Logo (自动转为 Base64)</p>
                                    </div>
                                    <input type="file" ref={logoInputRef} onChange={handleLogoChange} className="hidden" accept="image/*" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-[var(--card-bg)] p-4 rounded-xl border-2 border-[var(--border-color)] shadow-sm space-y-3">
                            <h4 className="font-black text-sm text-[var(--secondary-color)]">Banner 设置</h4>
                            <div>
                                <label className="text-xs font-bold opacity-70">主标题文字</label>
                                <input value={settingsData.bannerTitle} onChange={e => updateSettingsImmediate({ bannerTitle: e.target.value })} className="w-full p-2 text-sm font-bold bg-[var(--bg-color)] rounded-lg text-[var(--text-color)] border border-[var(--border-color)]" />
                            </div>
                            <div>
                                <label className="text-xs font-bold opacity-70">文字动态效果</label>
                                <select 
                                    value={settingsData.bannerAnimEffect || 'none'} 
                                    onChange={e => updateSettingsImmediate({ bannerAnimEffect: e.target.value as any })}
                                    className="w-full p-2 text-sm font-bold bg-[var(--bg-color)] rounded-lg text-[var(--text-color)] border border-[var(--border-color)]"
                                >
                                    <option value="none">无效果</option>
                                    <option value="typewriter">打字机 (Typewriter)</option>
                                    <option value="bounce">Q弹跳动 (Bounce)</option>
                                    <option value="pulse">呼吸灯 (Pulse)</option>
                                </select>
                            </div>
                        </div>
                     </div>

                     <div className="bg-[var(--card-bg)] p-4 rounded-xl border-2 border-[var(--border-color)] shadow-sm">
                        <h4 className="font-black text-sm mb-3 text-[var(--text-color)]">跑马灯与时间</h4>
                        <textarea value={settingsData.customMarqueeText} onChange={e => updateSettingsImmediate({ customMarqueeText: e.target.value })} className="w-full p-2 text-sm bg-[var(--bg-color)] rounded-lg h-16 resize-none mb-2 text-[var(--text-color)] border border-[var(--border-color)]" placeholder="滚动内容..."/>
                        
                        <div className="flex items-center justify-between bg-[var(--bg-color)] p-3 rounded-lg border border-[var(--border-color)]">
                            <span className="text-sm font-bold text-[var(--text-color)]">启用 24 小时制 (默认开启)</span>
                            <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full cursor-pointer">
                                <input type="checkbox" checked={settingsData.enable24HourTime} onChange={e => updateSettingsImmediate({ enable24HourTime: e.target.checked })} className="absolute w-6 h-6 opacity-0 cursor-pointer"/>
                                <div className={`block w-10 h-6 rounded-full transition-colors ${settingsData.enable24HourTime ? 'bg-[var(--primary-color)]' : 'bg-gray-300'}`}></div>
                                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${settingsData.enable24HourTime ? 'translate-x-4' : ''}`}></div>
                            </div>
                        </div>
                     </div>
                </div>
            ) : (
                /* --- GENERAL FORM (TOOL/APK/VIDEO) --- */
                <form onSubmit={handleSubmit} className="space-y-4">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         {/* Name & URL */}
                         <div className="space-y-1">
                            <label className="text-xs font-bold text-[var(--text-muted)] ml-1">
                                {activeTab === 'apk' ? '应用名称' : activeTab === 'tutorial' ? '教程标题' : '工具名称'}
                            </label>
                            <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-xl font-bold text-[var(--text-color)]" placeholder="例如：ChatGPT" />
                         </div>
                         
                         <div className="space-y-1">
                            <label className="text-xs font-bold text-[var(--text-muted)] ml-1">{activeTab === 'apk' ? 'APK 下载直链 (可选)' : '访问链接 / URL'}</label>
                            <input 
                                required={activeTab !== 'apk'} 
                                type="text" 
                                value={activeTab === 'apk' ? formData.downloadUrl : formData.url} 
                                onChange={e => activeTab === 'apk' ? setFormData({...formData, downloadUrl: e.target.value}) : setFormData({...formData, url: e.target.value})} 
                                className="w-full px-4 py-3 bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-xl font-bold text-[var(--text-color)]" 
                                placeholder={activeTab === 'apk' ? "https://example.com/app.apk" : "https://example.com"} 
                            />
                         </div>
                     </div>
                     
                     {/* Category & Rating */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="space-y-1">
                            <label className="text-xs font-bold text-[var(--text-muted)] ml-1">分类</label>
                            <CustomSelect value={formData.category} onChange={(val) => { if(val==='custom_new'){setIsCustomCategory(true);setFormData({...formData,category:''})}else{setIsCustomCategory(false);setFormData({...formData,category:val})} }} options={categoryOptions} />
                            {isCustomCategory && <input value={customCategoryName} onChange={e => setCustomCategoryName(e.target.value)} className="mt-2 w-full px-4 py-2 bg-[var(--bg-color)] border-2 border-[var(--border-color)] rounded-xl font-bold text-[var(--text-color)]" placeholder="输入新分类名称..."/>}
                         </div>

                         <div className="space-y-1">
                            <label className="text-xs font-bold text-[var(--text-muted)] ml-1">评分 (0-5) & 标签</label>
                            <div className="flex gap-2">
                                <input type="number" step="0.1" min="0" max="5" value={formData.rating} onChange={e => setFormData({...formData, rating: e.target.value})} className="w-20 px-3 py-3 bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-xl font-bold text-[var(--text-color)]" />
                                <input value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} className="flex-1 px-4 py-3 bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-xl font-bold text-[var(--text-color)]" placeholder="标签 (用逗号分隔)" />
                            </div>
                         </div>
                     </div>

                     {/* Extra Flags */}
                     <div className="flex gap-4 p-2 bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)]">
                         <label className="flex items-center gap-2 cursor-pointer">
                             <input type="checkbox" checked={formData.pricing === 'Free'} onChange={e => setFormData({...formData, pricing: e.target.checked ? 'Free' : 'Paid'})} />
                             <span className="text-sm font-bold">免费 (Free)</span>
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                             <input type="checkbox" checked={formData.pricing === 'Paid'} onChange={e => setFormData({...formData, pricing: e.target.checked ? 'Paid' : 'Free'})} />
                             <span className="text-sm font-bold">付费 (Paid)</span>
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                             <input type="checkbox" checked={formData.isNew} onChange={e => setFormData({...formData, isNew: e.target.checked})} />
                             <span className="text-sm font-bold text-red-500">✨ 新品 (New)</span>
                         </label>
                     </div>

                     {/* File Uploads (APK/Video) */}
                     {activeTab === 'apk' && (
                        <div className="border-4 border-dashed border-[var(--border-color)] bg-[var(--bg-color)] rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-[var(--card-bg)] transition-colors" onClick={() => apkInputRef.current?.click()}>
                            <input type="file" ref={apkInputRef} onChange={handleApkChange} className="hidden" accept=".apk"/>
                            <Smartphone className="text-[var(--primary-color)] mb-2" size={32}/>
                            <p className="font-bold text-[var(--text-color)]">{apkFile ? apkFile.name : '点击上传 APK 文件'}</p>
                            <p className="text-xs text-[var(--text-muted)] mt-1">{formData.fileSize ? `大小: ${formData.fileSize}` : '支持 .apk'}</p>
                        </div>
                     )}

                     {activeTab === 'tutorial' && (
                        <div className="border-4 border-dashed border-[var(--border-color)] bg-[var(--bg-color)] rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-[var(--card-bg)] transition-colors" onClick={() => videoInputRef.current?.click()}>
                            <input type="file" ref={videoInputRef} onChange={handleVideoChange} className="hidden" accept="video/*"/>
                            <MonitorPlay className="text-[var(--secondary-color)] mb-2" size={32}/>
                            <p className="font-bold text-[var(--text-color)]">{videoPreview ? '视频已选择 (点击更换)' : '上传教程视频'}</p>
                            {videoPreview && <video src={videoPreview} className="mt-2 h-20 rounded-lg bg-black"/>}
                        </div>
                     )}

                     {/* Description */}
                     <div className="space-y-1">
                        <label className="text-xs font-bold text-[var(--text-muted)] ml-1">详细描述 / 提示词</label>
                        <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-xl font-bold h-24 text-[var(--text-color)]" />
                     </div>
                     
                     {/* Icon Upload */}
                     <div className="flex gap-4 items-center">
                        <div onClick={() => fileInputRef.current?.click()} className="w-20 h-20 rounded-xl border-2 border-dashed border-[var(--border-color)] flex items-center justify-center cursor-pointer bg-[var(--card-bg)] hover:brightness-95 transition-all">
                            {imagePreview ? <img src={imagePreview} className="w-full h-full object-cover rounded-xl"/> : <Image className="text-gray-300"/>}
                        </div>
                        <div className="flex-1">
                             <p className="text-sm font-bold text-[var(--text-color)]">上传图标 / 封面</p>
                             <p className="text-xs text-[var(--text-muted)]">建议比例 1:1 或 16:9</p>
                        </div>
                        <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
                     </div>
                     
                     <button type="submit" className="w-full py-4 bg-[var(--primary-color)] text-white rounded-2xl font-black text-lg shadow-md active:scale-95 transition-transform hover:brightness-110 flex items-center justify-center gap-2">
                         <Check size={20} strokeWidth={3}/> 提交 / 更新
                     </button>
                </form>
            )}
        </div>
      </div>
    </div>
  );
};

export default SubmitModal;
