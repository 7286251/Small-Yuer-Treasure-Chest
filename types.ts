
import React from 'react';

export interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  tags: string[];
  featured?: boolean;
  pricing?: 'Free' | 'Freemium' | 'Paid';
  rating?: number;
  image?: string;
  video?: string;
  prompt?: string;
  fileSize?: string;
  version?: string;
  downloadUrl?: string;
  isNew?: boolean; 
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export type ThemeStyle = 'default' | 'sketch' | 'soft' | 'glass' | 'neo' | 'retro' | 'cyber' | 'inflated' | 'cny' | 'cartoon' | 'minimal' | 'luminous-gradient' | 'luminous-tech' | 'style-custom' | string;

export type AtmosphereType = 'none' | 'fireworks' | 'money' | 'dragon' | 'god';

export interface ThemeConfig {
  id: string;
  style: ThemeStyle;
  primaryColor: string;
  secondaryColor: string;
  bgColor: string;
  name: string;
  categoryName: string;
  backgroundImage?: string;
  customTextColor?: string;
  customBorderRadius?: number;
  themePreviewUrl?: string;
  cssParams?: React.CSSProperties & Record<string, any>;
  bgPattern?: string;
  atmosphereEffect?: AtmosphereType;
}

export interface GlobalSettings {
  marqueeSpeed: number;
  customMarqueeText: string;
  marqueeStyleClass: string;
  marqueeAnimClass: string;
  siteTitle: string;
  siteLogo?: string;
  bannerTitle?: string;
  bannerAnimEffect?: 'typewriter' | 'bounce' | 'pulse' | 'gradient' | 'none'; // New field
  globalTextEffectClass?: string;
  enableSmartGreeting: boolean;
  contactQQ?: string;
  contactWechat?: string;
  enable24HourTime: boolean;
  aboutContent?: string;
  aboutLogo?: string;
}
