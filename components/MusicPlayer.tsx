
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Disc, ListMusic, Upload, FolderPlus, X, Music, Trash2, Volume2, Palette, CassetteTape, Heart } from 'lucide-react';

interface Track {
    id: string;
    name: string;
    url: string;
    type: string;
}

type SkinType = 'cute' | 'cassette' | 'cyber' | 'cloud' | 'minimal' | 'cd';

const SKINS = [
    { id: 'cute', name: '甜美胶囊', icon: <Heart size={14}/> },
    { id: 'cassette', name: '经典磁带', icon: <CassetteTape size={14}/> },
    { id: 'cyber', name: '赛博霓虹', icon: <Music size={14}/> },
    { id: 'cloud', name: '云端白', icon: <FolderPlus size={14}/> },
    { id: 'minimal', name: '极简黑', icon: <X size={14}/> },
    { id: 'cd', name: 'Y2K CD', icon: <Disc size={14}/> },
];

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlist, setPlaylist] = useState<Track[]>([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(-1);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [showSkinMenu, setShowSkinMenu] = useState(false);
  const [currentSkin, setCurrentSkin] = useState<SkinType>('cute');
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);

  const currentTrack = playlist[currentTrackIndex];

  // Logic: File Processing
  const processFiles = (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const newTracks: Track[] = [];
      Array.from(files).forEach((file) => {
          if (file.type.startsWith('audio/') || file.name.match(/\.(mp3|flac|wav|m4a|ogg)$/i)) {
              newTracks.push({
                  id: Math.random().toString(36).substr(2, 9),
                  name: file.name.replace(/\.[^/.]+$/, ""),
                  url: URL.createObjectURL(file),
                  type: file.name.split('.').pop()?.toUpperCase() || 'AUDIO'
              });
          }
      });
      if (newTracks.length > 0) {
          setPlaylist(prev => [...prev, ...newTracks]);
          if (playlist.length === 0) {
              setCurrentTrackIndex(0);
              setIsPlaying(true);
          }
      }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => { processFiles(e.target.files); if(fileInputRef.current) fileInputRef.current.value = ''; };
  const handleFolderChange = (e: React.ChangeEvent<HTMLInputElement>) => { processFiles(e.target.files); if(folderInputRef.current) folderInputRef.current.value = ''; };

  // Logic: Controls
  const togglePlay = () => { if (playlist.length === 0) fileInputRef.current?.click(); else setIsPlaying(!isPlaying); };
  const nextTrack = () => { if (playlist.length === 0) return; setCurrentTrackIndex((prev) => (prev + 1) % playlist.length); setIsPlaying(true); };
  const prevTrack = () => { if (playlist.length === 0) return; setCurrentTrackIndex((prev) => (prev - 1 + playlist.length) % playlist.length); setIsPlaying(true); };
  
  // Logic: Audio Events
  useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;
      const updateProgress = () => { if(audio.duration) setProgress((audio.currentTime / audio.duration) * 100); };
      if (isPlaying) audio.play().catch(() => setIsPlaying(false)); else audio.pause();
      audio.addEventListener('timeupdate', updateProgress);
      return () => audio.removeEventListener('timeupdate', updateProgress);
  }, [isPlaying, currentTrackIndex]);

  // --- RENDERERS FOR DIFFERENT SKINS ---
  
  const renderSkinContent = () => {
      switch (currentSkin) {
          case 'cute':
              return (
                <div className="flex items-center gap-3 bg-[#FFF0F0] border-2 border-[#FFC1C1] p-3 rounded-[24px] shadow-[4px_4px_0_#FFD1D1] transition-all hover:scale-[1.02] hover:-rotate-1 w-64 h-20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-1 opacity-20 text-[#FF5252] pointer-events-none">
                        <Heart size={40} fill="currentColor" />
                    </div>
                    {/* Disc / Visual */}
                    <div 
                        className={`w-12 h-12 rounded-full border-2 border-white bg-[#FF5252] shadow-md flex items-center justify-center flex-shrink-0 cursor-pointer ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}
                        onClick={togglePlay}
                    >
                        <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#FF5252]"></div>
                        </div>
                    </div>

                    {/* Info & Controls */}
                    <div className="flex flex-col flex-1 min-w-0 z-10">
                        <div className="text-xs font-black text-[#FF5252] truncate mb-1">
                            {currentTrack ? currentTrack.name : "点击播放音乐 🎵"}
                        </div>
                        {/* Custom Progress Bar */}
                        <div className="w-full h-2 bg-white rounded-full overflow-hidden mb-1 border border-[#FFC1C1]">
                             <div className="h-full bg-[#FF5252] rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                        </div>
                        <div className="flex justify-between items-center px-1">
                             <SkipBack size={14} className="text-[#FF8A80] hover:text-[#FF5252] cursor-pointer" onClick={prevTrack} />
                             <button onClick={togglePlay} className="text-[#FF5252] font-black text-[10px] bg-white px-2 py-0.5 rounded-full shadow-sm hover:shadow-md transition-all">
                                 {isPlaying ? 'PAUSE' : 'PLAY'}
                             </button>
                             <SkipForward size={14} className="text-[#FF8A80] hover:text-[#FF5252] cursor-pointer" onClick={nextTrack} />
                        </div>
                    </div>
                </div>
              );
          case 'cassette':
              return (
                  <div className="bg-orange-100 border-4 border-orange-800 rounded-xl p-3 shadow-xl w-64 relative overflow-hidden">
                      <div className="bg-orange-800 h-8 rounded-t-sm flex items-center justify-between px-2 mb-2">
                          <span className="text-[10px] text-white font-mono">SIDE A</span>
                          <span className="text-[10px] text-white font-mono">{currentTrack?.name || 'NO TAPE'}</span>
                      </div>
                      <div className="bg-white/80 h-24 rounded-md border-2 border-gray-300 relative flex items-center justify-center gap-4">
                          <div className={`w-8 h-8 rounded-full border-4 border-gray-800 bg-black ${isPlaying ? 'animate-spin' : ''}`}>
                             <div className="w-1 h-1 bg-white rounded-full mx-auto mt-1"></div>
                          </div>
                          <div className="w-20 h-12 bg-transparent border-t-2 border-b-2 border-gray-400"></div>
                          <div className={`w-8 h-8 rounded-full border-4 border-gray-800 bg-black ${isPlaying ? 'animate-spin' : ''}`}>
                             <div className="w-1 h-1 bg-white rounded-full mx-auto mt-1"></div>
                          </div>
                      </div>
                      <div className="mt-2 flex justify-center gap-4 text-orange-900">
                          <SkipBack size={20} onClick={prevTrack} className="cursor-pointer"/>
                          <div onClick={togglePlay} className="cursor-pointer font-black">{isPlaying ? '||' : '►'}</div>
                          <SkipForward size={20} onClick={nextTrack} className="cursor-pointer"/>
                      </div>
                  </div>
              );
          case 'cyber':
              return (
                  <div className="bg-black border border-[#00ff9d] p-4 rounded-lg shadow-[0_0_15px_rgba(0,255,157,0.3)] w-60 relative overflow-hidden">
                      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                      <div className="relative z-10">
                          <div className="text-[#00ff9d] text-xs font-mono mb-2 animate-pulse truncate">
                              NOW_PLAYING: {currentTrack?.name || 'SYSTEM_IDLE'}
                          </div>
                          <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-[#00ff9d]/30 mb-4">
                              <div className="h-full bg-[#00ff9d]" style={{ width: `${progress}%` }}></div>
                          </div>
                          <div className="flex justify-between items-center text-[#00ff9d]">
                              <SkipBack size={18} onClick={prevTrack} className="hover:text-white cursor-pointer"/>
                              <button onClick={togglePlay} className="border border-[#00ff9d] px-4 py-1 rounded hover:bg-[#00ff9d] hover:text-black transition-colors text-xs font-bold">
                                  {isPlaying ? 'HALT' : 'EXECUTE'}
                              </button>
                              <SkipForward size={18} onClick={nextTrack} className="hover:text-white cursor-pointer"/>
                          </div>
                      </div>
                  </div>
              );
          case 'cloud':
              return (
                  <div className="bg-white/80 backdrop-blur-md p-4 rounded-[32px] shadow-lg border border-white w-64 flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 shadow-inner">
                          {isPlaying ? <Music size={20} className="animate-bounce"/> : <Play size={20} className="ml-1"/>}
                      </div>
                      <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-gray-700 truncate">{currentTrack?.name || '云端音乐'}</p>
                          <div className="flex items-center gap-3 mt-2 text-gray-400">
                              <SkipBack size={16} onClick={prevTrack} className="hover:text-blue-400 cursor-pointer"/>
                              <button onClick={togglePlay} className="text-blue-500 hover:scale-110 transition-transform">
                                  {isPlaying ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor"/>}
                              </button>
                              <SkipForward size={16} onClick={nextTrack} className="hover:text-blue-400 cursor-pointer"/>
                          </div>
                      </div>
                  </div>
              );
          case 'minimal':
               return (
                  <div className="bg-zinc-900 text-white p-3 rounded-full flex items-center gap-4 pr-6 shadow-2xl">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black font-black cursor-pointer" onClick={togglePlay}>
                          {isPlaying ? 'II' : '►'}
                      </div>
                      <div className="flex flex-col">
                          <span className="text-[10px] text-zinc-400 uppercase tracking-widest">Player</span>
                          <span className="text-xs font-bold max-w-[100px] truncate">{currentTrack?.name || 'Empty'}</span>
                      </div>
                      <div className="flex gap-2">
                           <SkipBack size={16} onClick={prevTrack} className="cursor-pointer hover:text-gray-300"/>
                           <SkipForward size={16} onClick={nextTrack} className="cursor-pointer hover:text-gray-300"/>
                      </div>
                  </div>
               );
          case 'cd':
               return (
                   <div className="bg-transparent relative w-32 h-32 group hover:scale-105 transition-transform">
                       <div className={`absolute inset-0 rounded-full border-[8px] border-white/20 bg-gradient-to-tr from-gray-200 via-gray-100 to-gray-300 shadow-xl flex items-center justify-center ${isPlaying ? 'animate-[spin_3s_linear_infinite]' : ''}`}>
                            <div className="absolute inset-0 rounded-full opacity-50 bg-[conic-gradient(transparent,rgba(255,255,255,0.8),transparent)]"></div>
                            <div className="w-8 h-8 bg-black/10 rounded-full border border-white/50 backdrop-blur-sm"></div>
                       </div>
                       <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 rounded-full backdrop-blur-[2px]">
                           <Play size={32} className="text-white drop-shadow-lg cursor-pointer" onClick={togglePlay} fill="currentColor"/>
                       </div>
                   </div>
               );
          default:
              return null;
      }
  };

  return (
    <div className="relative z-50 flex flex-col items-end gap-2">
        {/* Skin Selector Trigger */}
        <div className="flex gap-2">
             <button 
                onClick={() => setShowSkinMenu(!showSkinMenu)}
                className="bg-white/80 p-1.5 rounded-full shadow-sm hover:bg-white transition-colors text-gray-500"
                title="换肤"
             >
                 <Palette size={14}/>
             </button>
             <button 
                onClick={() => setShowPlaylist(!showPlaylist)}
                className="bg-white/80 p-1.5 rounded-full shadow-sm hover:bg-white transition-colors text-gray-500"
             >
                 <ListMusic size={14}/>
             </button>
        </div>
        
        {/* Skin Menu */}
        {showSkinMenu && (
            <div className="absolute top-10 right-0 bg-white rounded-xl shadow-xl border border-gray-100 p-2 z-[60] w-32 animate-in fade-in slide-in-from-top-2">
                {SKINS.map(skin => (
                    <button 
                        key={skin.id}
                        onClick={() => { setCurrentSkin(skin.id as SkinType); setShowSkinMenu(false); }}
                        className={`w-full text-left px-2 py-1.5 text-xs font-bold rounded-lg flex items-center gap-2 ${currentSkin === skin.id ? 'bg-red-50 text-red-500' : 'hover:bg-gray-50 text-gray-600'}`}
                    >
                        {skin.icon} {skin.name}
                    </button>
                ))}
            </div>
        )}

        {/* Player Body */}
        {renderSkinContent()}

        {/* Playlist Panel */}
        {showPlaylist && (
            <div className="absolute top-full right-0 mt-2 w-72 bg-white/95 backdrop-blur-xl rounded-2xl border border-gray-200 shadow-2xl overflow-hidden animate-in slide-in-from-top-2 z-[100]">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                    <span className="text-xs font-black text-gray-500 flex items-center gap-1"><Music size={12}/> 播放列表</span>
                    <div className="flex gap-1">
                        <button onClick={() => fileInputRef.current?.click()} className="p-1 hover:bg-gray-200 rounded text-gray-500"><Upload size={14}/></button>
                        <button onClick={() => folderInputRef.current?.click()} className="p-1 hover:bg-gray-200 rounded text-gray-500"><FolderPlus size={14}/></button>
                    </div>
                </div>
                <div className="max-h-60 overflow-y-auto p-2">
                    {playlist.length === 0 ? <div className="py-6 text-center text-gray-400 text-xs">暂无音乐</div> : (
                        playlist.map((track, idx) => (
                            <div key={track.id} onClick={() => { setCurrentTrackIndex(idx); setIsPlaying(true); }} className={`flex justify-between p-2 rounded-lg cursor-pointer text-xs ${currentTrackIndex === idx ? 'bg-red-50 text-red-600 font-bold' : 'hover:bg-gray-50'}`}>
                                <span className="truncate w-48">{idx+1}. {track.name}</span>
                                <Trash2 size={12} onClick={(e) => { e.stopPropagation(); const np = [...playlist]; np.splice(idx,1); setPlaylist(np); }} className="text-gray-300 hover:text-red-500"/>
                            </div>
                        ))
                    )}
                </div>
            </div>
        )}

        <input type="file" ref={fileInputRef} multiple accept="audio/*,.flac,.ogg,.wav,.m4a" className="hidden" onChange={handleFileChange} />
        <input type="file" ref={folderInputRef} {...({ webkitdirectory: "", directory: "" } as any)} className="hidden" onChange={handleFolderChange} />
        <audio ref={audioRef} src={playlist[currentTrackIndex]?.url} onEnded={nextTrack} onError={nextTrack} />
    </div>
  );
};

export default MusicPlayer;
