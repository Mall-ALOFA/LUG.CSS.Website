import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function isUpcoming(dateString: string): boolean {
  return new Date(dateString) >= new Date();
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length).trim() + '...';
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    Hackathon: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    Talk: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    Workshop: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    Social: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
    'Game Jam': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
    Career: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
    AGM: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    Other: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
  };
  return colors[category] || colors.Other;
}

export function getLevelColor(level: string): string {
  const colors: Record<string, string> = {
    Beginner: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    Intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    Advanced: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  };
  return colors[level] || colors.Beginner;
}