
import React, { useState, useRef, useEffect } from 'react';
import { X, Upload, Video, Image as ImageIcon, Sparkles, Copy, Check, Loader2, Film, Wand2 } from 'lucide-react';
import { analyzeMedia, polishText } from '../services/geminiService';

interface ReversePromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'video' | 'image';
}

const VIDEO_PROMPT = `请详细分析这个视频的所有内容，包括：1.角色\\场景\\物品设定和一致性；2.内容核心主题；3.每个镜头的画面风格、氛围、色调、光影、情绪；4.每个镜头画面的故事内容细节、音效信息；5.场景、物品、角色的具体信息；6.每个镜头的内容、故事情节发展、台词对话；7.音效分析描述；8.人物外貌特征、行为动作、表情等详细信息；9.镜头语言：景别、视角、运镜方式轨迹；10.背景音乐的歌词内容、情绪风格、乐器演奏等。请按时间顺序详细描述每个镜头，不得遗漏任何内容细节，严格按照原视频内容进行分析，不得笼统概括。11.采用分镜动作序列方式呈现，如(分镜1(多少秒-多少秒)在干嘛，分镜2(多少秒-多少秒)))。`;

const IMAGE_PROMPT = `你是一位专业的AI图像生成提示词工程师，擅长根据图像内容反向推导出高质量、高还原度的文生图提示词。你的任务是分析用户提供的图像描述或视觉特征，生成能够100%还原图像细节、风格和真实感的详细提示词。

- 内容范围：仅基于用户提供的图像描述或视觉特征进行提示词创作，不添加无关内容
- 输出格式：使用英文提示词格式，包含主体描述、环境背景、风格参数、技术细节等完整要素
- 语言风格：专业、精确、详细，使用摄影和艺术领域的专业术语
- 长度限制：200-500个中英文分开输出，确保足够详细但不冗余

重要格式要求：
请分别输出英文提示词和中文提示词。
为了方便程序解析，请务必在英文内容和中文内容之间使用分隔符 "===SPLIT===" 进行分割。
格式示例：
(这里是英文提示词...)
===SPLIT===
(这里是中文提示词...)

质量标准：
- 必须包含具体的视觉元素描述（人物、物体、场景等）
- 必须明确图像风格（写实、油画、插画等）
- 必须包含光照和色彩参数（自然光、黄金时刻、饱和度等）
- 必须指定技术参数（分辨率、画质、镜头类型等）
- 必须使用负面提示词排除不想要的元素

当用户提供图片信息时，自动识别这句话:"请根据以上图片帮我反推文生图的提示词，越详细越好，越真实越好，还原度 100%"。请注意都要中文形式呈现。`;

const ReversePromptModal: React.FC<ReversePromptModalProps> = ({ isOpen, onClose, initialMode = 'image' }) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  
  // Independent States
  const [videoResult, setVideoResult] = useState('');
  const [imageResultEn, setImageResultEn] = useState('');
  const [imageResultZh, setImageResultZh] = useState('');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isPolishing, setIsPolishing] = useState(false);
  const [activePolishingTarget, setActivePolishingTarget] = useState<'video' | 'en' | 'zh' | null>(null);
  
  const [copiedVideo, setCopiedVideo] = useState(false);
  const [copiedEn, setCopiedEn] = useState(false);
  const [copiedZh, setCopiedZh] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
      if (isOpen) {
          setFile(null);
          setPreview(null);
          setVideoResult('');
          setImageResultEn('');
          setImageResultZh('');
      }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (initialMode === 'image' && !selected.type.startsWith('image/')) {
          alert('请上传图片文件');
          return;
      }
      if (initialMode === 'video' && !selected.type.startsWith('video/')) {
          alert('请上传视频文件');
          return;
      }
      if (selected.size > 10 * 1024 * 1024) {
          alert('注意：文件较大，分析可能失败或耗时较长。建议使用 10MB 以下的文件。');
      }

      setFile(selected);
      const url = URL.createObjectURL(selected);
      setPreview(url);
      setVideoResult('');
      setImageResultEn('');
      setImageResultZh('');
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
      return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => {
              const base64Str = reader.result as string;
              const base64Data = base64Str.split(',')[1];
              resolve(base64Data);
          };
          reader.onerror = error => reject(error);
      });
  };

  const handleAnalyze = async () => {
      if (!file) return;
      setIsAnalyzing(true);
      setVideoResult('');
      setImageResultEn('');
      setImageResultZh('');
      
      try {
          const base64Data = await fileToBase64(file);
          const prompt = initialMode === 'video' ? VIDEO_PROMPT : IMAGE_PROMPT;
          
          const text = await analyzeMedia(prompt, base64Data, file.type);
          
          if (initialMode === 'video') {
              setVideoResult(text);
          } else {
              // Try to split logic
              if (text.includes('===SPLIT===')) {
                  const [en, zh] = text.split('===SPLIT===');
                  setImageResultEn(en.trim());
                  setImageResultZh(zh.trim());
              } else {
                  // Fallback if AI didn't format correctly
                  setImageResultEn(text);
                  setImageResultZh('');
              }
          }
      } catch (error) {
          console.error(error);
          if (initialMode === 'video') setVideoResult("分析过程中发生错误，请重试。");
          else setImageResultEn("分析过程中发生错误，请重试。");
      } finally {
          setIsAnalyzing(false);
      }
  };

  const handlePolish = async (target: 'video' | 'en' | 'zh') => {
      let textToPolish = '';
      if (target === 'video') textToPolish = videoResult;
      else if (target === 'en') textToPolish = imageResultEn;
      else if (target === 'zh') textToPolish = imageResultZh;

      if (!textToPolish) return;

      setIsPolishing(true);
      setActivePolishingTarget(target);

      try {
          const polished = await polishText(textToPolish);
          if (target === 'video') setVideoResult(polished);
          else if (target === 'en') setImageResultEn(polished);
          else if (target === 'zh') setImageResultZh(polished);
      } catch (e) {
          alert('润色失败，请重试');
      } finally {
          setIsPolishing(false);
          setActivePolishingTarget(null);
      }
  };

  const handleCopy = (text: string, type: 'video' | 'en' | 'zh') => {
      if (!text) return;
      navigator.clipboard.writeText(text);
      if (type === 'video') { setCopiedVideo(true); setTimeout(() => setCopiedVideo(false), 2000); }
      else if (type === 'en') { setCopiedEn(true); setTimeout(() => setCopiedEn(false), 2000); }
      else if (type === 'zh') { setCopiedZh(true); setTimeout(() => setCopiedZh(false), 2000); }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-[var(--card-bg)] w-full max-w-6xl h-[85vh] rounded-[32px] border-4 border-[var(--border-color)] shadow-2xl animate-pop overflow-hidden flex flex-col text-[var(--text-color)]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--border-color)] bg-[var(--sidebar-bg)]">
            <div className="flex items-center gap-4">
                <div className={`p-2 rounded-xl text-white ${initialMode === 'image' ? 'bg-purple-500' : 'bg-orange-500'}`}>
                    {initialMode === 'image' ? <ImageIcon size={24}/> : <Video size={24}/>}
                </div>
                <h2 className="text-2xl font-black">{initialMode === 'image' ? '图片反推神器' : '视频反推神器'}</h2>
                <span className="px-3 py-1 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-full text-xs font-bold text-[var(--text-muted)]">
                    {initialMode === 'image' ? 'Image To Prompt' : 'Video To Prompt'}
                </span>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-black/10 rounded-full transition-colors"><X size={24}/></button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            
            {/* Left: Upload Area */}
            <div className="flex-1 lg:max-w-[35%] p-6 flex flex-col border-r border-[var(--border-color)] bg-[var(--bg-color)] overflow-y-auto">
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={`
                        w-full aspect-[4/3] rounded-2xl border-4 border-dashed border-[var(--border-color)] 
                        flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-[var(--card-bg)] hover:border-[var(--primary-color)]
                        relative overflow-hidden group mb-6
                    `}
                >
                    {preview ? (
                        initialMode === 'image' ? (
                            <img src={preview} className="w-full h-full object-contain z-10" />
                        ) : (
                            <video src={preview} controls className="w-full h-full object-contain z-10" />
                        )
                    ) : (
                        <div className="text-center z-10 opacity-60 group-hover:opacity-100 transition-opacity">
                            <Upload size={48} className="mx-auto mb-2 text-[var(--text-color)]" />
                            <p className="font-black text-lg">点击上传{initialMode === 'image' ? '图片' : '视频'}</p>
                            <p className="text-xs mt-1">支持 {initialMode === 'image' ? 'JPG, PNG, WEBP' : 'MP4, WEBM'}</p>
                        </div>
                    )}
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept={initialMode === 'image' ? "image/*" : "video/*"} />
                </div>

                <div className="space-y-4">
                    <div className="p-4 bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] opacity-80">
                         <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                            <Sparkles size={14} className="text-yellow-500"/> 使用必看
                        </h4>
                        <p className="text-xs opacity-70">
                            此功能需要配置API方能帮你反推哟~请你先进行API配置再来吧。
                        </p>
                    </div>

                    <button 
                        onClick={handleAnalyze}
                        disabled={!file || isAnalyzing}
                        className={`
                            w-full py-4 rounded-xl font-black text-lg text-white shadow-lg transition-all
                            flex items-center justify-center gap-2
                            ${!file ? 'bg-gray-300 cursor-not-allowed' : 
                              isAnalyzing ? 'bg-gray-400 cursor-wait' : 
                              initialMode === 'image' ? 'bg-purple-600 hover:bg-purple-500 hover:scale-[1.02]' : 'bg-orange-600 hover:bg-orange-500 hover:scale-[1.02]'}
                        `}
                    >
                        {isAnalyzing ? (
                            <><Loader2 size={24} className="animate-spin"/> 正在深度分析中...</>
                        ) : (
                            <><Sparkles size={24}/> 开始反推</>
                        )}
                    </button>
                </div>
            </div>

            {/* Right: Result Area */}
            <div className="flex-1 p-6 bg-[var(--card-bg)] flex flex-col overflow-hidden relative">
                <div className="flex items-center justify-between mb-4 flex-shrink-0">
                    <h3 className="font-black text-xl flex items-center gap-2">
                        <Film size={20}/> 分析结果
                    </h3>
                </div>

                {/* --- VIDEO MODE UI --- */}
                {initialMode === 'video' && (
                    <div className="flex-1 flex flex-col gap-3 min-h-0">
                        {/* Buttons moved above textarea */}
                        <div className="flex gap-3 justify-end">
                             <button 
                                onClick={() => handlePolish('video')}
                                disabled={!videoResult || isPolishing}
                                className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-lg font-bold flex items-center gap-2 shadow-sm hover:scale-105 transition-transform disabled:opacity-50 text-xs"
                             >
                                {activePolishingTarget === 'video' ? <Loader2 size={14} className="animate-spin"/> : <Wand2 size={14}/>}
                                <span>大师润色</span>
                             </button>
                             <button 
                                onClick={() => handleCopy(videoResult, 'video')}
                                disabled={!videoResult}
                                className="px-4 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-lg font-bold flex items-center gap-2 hover:bg-gray-50 disabled:opacity-50 text-xs text-[var(--text-color)]"
                             >
                                {copiedVideo ? <Check size={14} className="text-green-500"/> : <Copy size={14}/>} 
                                <span>复制结果</span>
                             </button>
                        </div>
                        
                        <div className="flex-1 relative">
                            <textarea 
                                value={videoResult}
                                onChange={(e) => setVideoResult(e.target.value)}
                                className="w-full h-full p-4 bg-[var(--bg-color)] rounded-xl border-2 border-[var(--border-color)] resize-none font-medium leading-relaxed focus:ring-2 focus:ring-orange-200 outline-none text-[var(--text-color)]"
                                placeholder="等待分析结果..."
                            />
                        </div>
                    </div>
                )}

                {/* --- IMAGE MODE UI (Split Boxes) --- */}
                {initialMode === 'image' && (
                    <div className="flex-1 flex flex-col gap-4 min-h-0">
                        <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">
                            {/* English Prompt Box */}
                            <div className="flex-1 flex flex-col gap-2 min-h-0">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-black text-[var(--text-muted)] uppercase">English Prompt (英文)</label>
                                    <div className="flex gap-2">
                                        <button onClick={() => handlePolish('en')} disabled={!imageResultEn || isPolishing} className="px-3 py-1.5 bg-yellow-400 text-yellow-900 rounded-lg text-xs font-black flex items-center gap-1 hover:brightness-110 disabled:opacity-50">
                                            {activePolishingTarget === 'en' ? <Loader2 size={12} className="animate-spin"/> : <Wand2 size={12}/>} 润色
                                        </button>
                                        <button onClick={() => handleCopy(imageResultEn, 'en')} disabled={!imageResultEn} className="px-3 py-1.5 bg-gray-100 rounded-lg text-xs font-bold flex items-center gap-1 hover:bg-gray-200 text-black">
                                            {copiedEn ? <Check size={12}/> : <Copy size={12}/>} 复制
                                        </button>
                                    </div>
                                </div>
                                <textarea 
                                    value={imageResultEn}
                                    onChange={(e) => setImageResultEn(e.target.value)}
                                    className="flex-1 w-full p-3 bg-[var(--bg-color)] rounded-xl border-2 border-[var(--border-color)] resize-none text-sm font-medium focus:ring-2 focus:ring-purple-200 outline-none text-[var(--text-color)]"
                                    placeholder="English result..."
                                />
                            </div>

                            {/* Chinese Prompt Box */}
                            <div className="flex-1 flex flex-col gap-2 min-h-0">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-black text-[var(--text-muted)] uppercase">Chinese Prompt (中文)</label>
                                    <div className="flex gap-2">
                                        <button onClick={() => handlePolish('zh')} disabled={!imageResultZh || isPolishing} className="px-3 py-1.5 bg-yellow-400 text-yellow-900 rounded-lg text-xs font-black flex items-center gap-1 hover:brightness-110 disabled:opacity-50">
                                            {activePolishingTarget === 'zh' ? <Loader2 size={12} className="animate-spin"/> : <Wand2 size={12}/>} 润色
                                        </button>
                                        <button onClick={() => handleCopy(imageResultZh, 'zh')} disabled={!imageResultZh} className="px-3 py-1.5 bg-gray-100 rounded-lg text-xs font-bold flex items-center gap-1 hover:bg-gray-200 text-black">
                                            {copiedZh ? <Check size={12}/> : <Copy size={12}/>} 复制
                                        </button>
                                    </div>
                                </div>
                                <textarea 
                                    value={imageResultZh}
                                    onChange={(e) => setImageResultZh(e.target.value)}
                                    className="flex-1 w-full p-3 bg-[var(--bg-color)] rounded-xl border-2 border-[var(--border-color)] resize-none text-sm font-medium focus:ring-2 focus:ring-purple-200 outline-none text-[var(--text-color)]"
                                    placeholder="中文结果..."
                                />
                            </div>
                        </div>
                    </div>
                )}

            </div>

        </div>
      </div>
    </div>
  );
};

export default ReversePromptModal;
