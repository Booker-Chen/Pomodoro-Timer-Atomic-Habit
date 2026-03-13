import { LucideIcon } from 'lucide-react';

export type TimerMode = 'work' | 'break';

export interface Atmosphere {
  name: string;
  icon: LucideIcon;
  mascot: string;
  color: string;
  accent: string;
  border: string;
  bgBtn: string;
  audioUrl: string;
}

export interface Task {
  id: number;
  name: string;
  target: number;
  current: number;
  icon: string;
}

export interface Habit {
  id: number;
  name: string;
  completedDates: string[];
  icon: string;
}

export type ModalType = 'task' | 'habit' | 'editTask' | 'editHabit' | null;

export interface IconOption {
  id: string;
  icon: LucideIcon;
}
