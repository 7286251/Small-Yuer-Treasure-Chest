
import React, { useState } from 'react';
import { 
  MessageSquare, 
  Image as ImageIcon, 
  Video, 
  Code, 
  Briefcase, 
  Bot,
  Layout,
  Palette,
  Headphones,
  Search,
  Server,
  BookOpen,
  Type,
  Heart,
  Smartphone
} from 'lucide-react';
import { Category, Tool } from './types';

// *** CRITICAL FOR UPDATES ***
// Change this version string whenever you update tool data or categories in the code.
// This will force users' browsers to discard old cached data and load your new changes.
export const DATA_VERSION = 'v3.1-new-tools-added';

export const CATEGORIES: Category[] = [
  { id: 'all', name: '全部宝贝', icon: <Layout size={20} /> },
  { id: 'favorites', name: '我的收藏', icon: <Heart size={20} /> },
  { id: 'mobile-app', name: '独立应用 (APK)', icon: <Smartphone size={20} /> },
  { id: 'text-effect', name: 'AI 字效', icon: <Type size={20} /> },
  { id: 'tutorial', name: 'AI 教程', icon: <BookOpen size={20} /> },
  { id: 'chat', name: 'AI 聊天助手', icon: <MessageSquare size={20} /> },
  { id: 'image', name: 'AI 图像工具', icon: <ImageIcon size={20} /> },
  { id: 'video', name: 'AI 视频工具', icon: <Video size={20} /> },
  { id: 'office', name: 'AI 办公工具', icon: <Briefcase size={20} /> },
  { id: 'agent', name: 'AI 智能体', icon: <Bot size={20} /> },
  { id: 'coding', name: 'AI 编程工具', icon: <Code size={20} /> },
  { id: 'deployment', name: 'AI 部署工具', icon: <Server size={20} /> },
  { id: 'audio', name: 'AI 音频音乐', icon: <Headphones size={20} /> },
  { id: 'design', name: 'AI 设计工具', icon: <Palette size={20} /> },
  { id: 'search', name: 'AI 搜索引擎', icon: <Search size={20} /> },
];

// --- Curated "Real" Tools ---
export const CURATED_TOOLS: Tool[] = [
  {
    id: 'magic-node-tool',
    name: '纯净节点魔法工具',
    description: '高速、稳定、纯净的全球节点加速工具，一键畅游 AI 世界。',
    url: '#', 
    category: 'deployment',
    tags: ['加速', '节点', '工具'],
    pricing: 'Freemium',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=600&auto=format&fit=crop',
    isNew: true
  },
  {
    id: 'dreamina-int',
    name: '即梦国际版',
    description: '一款无限积分生成工具。',
    url: 'https://dreamina.capcut.com/ai-tool/home',
    category: 'video', // Dreamina is often for video/image
    tags: ['视频生成', '积分', '国际版'],
    pricing: 'Free',
    rating: 5.0,
    image: 'https://www.google.com/s2/favicons?domain=dreamina.capcut.com&sz=128',
    isNew: true
  },
  {
    id: 'sora2-official',
    name: 'sora2官网',
    description: '市面上目前很火的视频生成工具，每天限时30次。无需邀请码。',
    url: 'https://sora.chatgpt.com/drafts',
    category: 'video',
    tags: ['Sora', '视频生成', 'OpenAI'],
    pricing: 'Free',
    rating: 4.9,
    image: 'https://www.google.com/s2/favicons?domain=sora.chatgpt.com&sz=128',
    isNew: true
  },
  {
    id: 'magic-vpn-tool',
    name: '魔法上网工具',
    description: '一个非常干净又便宜的上网工具。',
    url: 'https://bigbearvpn.sodtool.com/',
    category: 'deployment',
    tags: ['VPN', '网络', '工具'],
    pricing: 'Paid',
    rating: 4.8,
    image: 'https://www.google.com/s2/favicons?domain=bigbearvpn.sodtool.com&sz=128',
  },
  {
    id: 'tut1',
    name: 'Stable Diffusion 新手全攻略',
    description: '从零开始安装到精通 ControlNet，最详细的本地部署绘画教程。',
    url: 'https://www.bilibili.com/',
    category: 'tutorial',
    tags: ['SD', '入门', '绘画'],
    pricing: 'Free',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' 
  },
  { id: 'chat1', name: 'ChatGPT (OpenAI)', description: '全球最知名的 AI 对话助手，基于 GPT-4 模型。', url: 'https://chat.openai.com', category: 'chat', tags: ['GPT-4', '对话', '官方'], pricing: 'Freemium', rating: 5.0 },
  { id: 'img1', name: 'Midjourney', description: '艺术感最强的 AI 绘画工具，需在 Discord 使用。', url: 'https://midjourney.com', category: 'image', tags: ['绘画', '艺术'], pricing: 'Paid', rating: 4.9, isNew: true },
  { id: 'vid1', name: 'Runway Gen-3', description: '好莱坞级别的 AI 视频生成工具，支持高度可控。', url: 'https://runwayml.com', category: 'video', tags: ['视频生成', '电影'], pricing: 'Paid', rating: 4.8 },
  { id: 'cod1', name: 'GitHub Copilot', description: '最流行的 AI 编程助手，自动补全代码。', url: 'https://github.com/features/copilot', category: 'coding', tags: ['编程', '补全'], pricing: 'Paid', rating: 4.9 },
  { id: 'aud1', name: 'Suno', description: '现象级 AI 音乐生成器，一键生成完整歌曲。', url: 'https://suno.com', category: 'audio', tags: ['音乐', '歌曲'], pricing: 'Freemium', rating: 4.8, isNew: true },
];

// --- GENERATOR ALGORITHM ---
const generateTools = (): Tool[] => {
  const tools = [...CURATED_TOOLS];
  let idCounter = 1000;

  const prefixes = ['Super', 'Ultra', 'Smart', 'Pro', 'Quick', 'Easy', 'Hyper', 'Mega', 'Cyber', 'Next'];
  const suffixes = ['AI', 'Bot', 'Gen', 'Mate', 'Flow', 'Hub', 'Lab', 'Box', 'Assistant', 'X'];
  const descTemplates = [
    'Revolutionary AI tool for {cat} tasks.',
    'The ultimate solution for {cat} enthusiasts.',
    'Boost your productivity with this {cat} engine.',
    'Next-gen {cat} powered by deep learning.',
    'Simple yet powerful {cat} utility for professionals.'
  ];

  CATEGORIES.forEach(cat => {
    if (cat.id === 'all' || cat.id === 'favorites') return;
    
    // Determine how many to generate for this category
    const count = Math.floor(Math.random() * 30) + 10; 

    for (let i = 0; i < count; i++) {
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
      const name = `${prefix} ${cat.name.split(' ')[0]} ${suffix} ${2024 + Math.floor(Math.random()*3)}`;
      const desc = descTemplates[Math.floor(Math.random() * descTemplates.length)].replace('{cat}', cat.name);
      
      tools.push({
        id: `gen-${idCounter++}`,
        name: name,
        description: desc,
        url: '#',
        category: cat.id,
        tags: ['AI', 'Tool', 'Generated'],
        pricing: Math.random() > 0.5 ? 'Free' : 'Freemium',
        rating: parseFloat((4 + Math.random()).toFixed(1)),
        image: `https://ui-avatars.com/api/?name=${name.replace(/ /g, '+')}&background=random&color=fff&size=200`,
        downloadUrl: cat.id === 'mobile-app' ? '#' : undefined,
        fileSize: cat.id === 'mobile-app' ? `${(Math.random()*100).toFixed(1)} MB` : undefined,
        isNew: Math.random() > 0.8 // 20% chance to be New
      });
    }
  });

  return tools;
};

export const TOOLS: Tool[] = generateTools();
