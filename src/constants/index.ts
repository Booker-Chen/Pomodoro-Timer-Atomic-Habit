import { 
  Trees, 
  Waves, 
  CloudRain, 
  Wind,
  Flower2,
  BookOpen,
  Dumbbell,
  Droplets,
  Heart,
  Coffee
} from 'lucide-react';
import { Atmosphere, IconOption } from '../types';

export const ATMOSPHERES: Record<string, Atmosphere> = {
  forest: { 
    name: '森林微風', icon: Trees, mascot: '🌱', 
    color: 'bg-[#F0F9F1]', accent: 'text-emerald-500', border: 'border-emerald-500', bgBtn: 'bg-emerald-500',
    audioUrl: 'https://assets.codepen.io/2585/forest.mp3'
  },
  ocean: { 
    name: '深海浪花', icon: Waves, mascot: '🐙', 
    color: 'bg-[#F0F7FF]', accent: 'text-blue-500', border: 'border-blue-500', bgBtn: 'bg-blue-500',
    audioUrl: 'https://assets.codepen.io/2585/ocean.mp3'
  },
  rain: { 
    name: '午後雨聲', icon: CloudRain, mascot: '🐸', 
    color: 'bg-[#F5F3FF]', accent: 'text-indigo-500', border: 'border-indigo-500', bgBtn: 'bg-indigo-500',
    audioUrl: 'https://assets.codepen.io/2585/rain.mp3'
  },
  sunset: { 
    name: '夕陽晚風', icon: Wind, mascot: '🦊', 
    color: 'bg-[#FFF7ED]', accent: 'text-orange-500', border: 'border-orange-500', bgBtn: 'bg-orange-500',
    audioUrl: 'https://assets.codepen.io/2585/wind.mp3'
  }
};

export const QUOTES = [
  "專注的人，身上帶著光 ✨",
  "再微小的努力，都會開出花朵 🌸",
  "深呼吸，此刻你做得很好 🌿",
  "今天的每一分鐘，都在灌溉未來的你 🌳",
  "專注是送給自己最好的禮物 🎁",
  "不急不躁，慢慢長成自己喜歡的樣子 🦊",
  "心安之處，即是力量所在 ✨",
  "目標就在前方，穩穩地走下去 🚀",
  "世界很吵，但你的心可以很靜 🧘",
  "每一次專注，都是一種心靈的療癒 💖"
];

export const ICON_OPTIONS: IconOption[] = [
  { id: 'Flower2', icon: Flower2 },
  { id: 'BookOpen', icon: BookOpen },
  { id: 'Dumbbell', icon: Dumbbell },
  { id: 'Droplets', icon: Droplets },
  { id: 'Heart', icon: Heart },
  { id: 'Coffee', icon: Coffee }
];
