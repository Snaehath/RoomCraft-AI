
import { MoodPreset } from './types';

export const MOOD_PRESETS: MoodPreset[] = [
  { 
    name: 'Micro-Improvements', 
    prompt: 'You are an expert interior designer. Subtly enhance this room with micro-improvements. Focus on repositioning furniture, adjusting lighting, and adding small décor accents. Do not make drastic changes. The output must be a photorealistic image.', 
    emoji: '✨' 
  },
  { 
    name: 'Cozy', 
    prompt: 'Transform this room to give it a warm, cozy, and inviting feel. Think soft textures, warm lighting, and comfortable elements.', 
    emoji: '☕' 
  },
  { 
    name: 'Minimalist', 
    prompt: 'Redesign this room with a minimalist aesthetic. Declutter the space, use a neutral color palette, and focus on simple, functional furniture.', 
    emoji: '🧘' 
  },
  { 
    name: 'Gamer Den', 
    prompt: 'Convert this space into the ultimate gamer den. Add RGB lighting, a comfortable gaming chair, a large monitor setup, and some gaming-related decor.', 
    emoji: '🎮' 
  },
  { 
    name: 'Productivity Boost', 
    prompt: 'Optimize this room for maximum productivity and focus. Ensure good lighting, an ergonomic setup, and a clean, organized environment.', 
    emoji: '🚀' 
  },
  {
    name: 'Bohemian',
    prompt: 'Infuse this room with a bohemian vibe. Use earthy tones, natural materials, plants, and eclectic patterns to create a relaxed and artistic space.',
    emoji: '🌿'
  },
];
