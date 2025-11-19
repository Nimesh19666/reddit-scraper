// src/types.ts

// 1. Enum for navigation steps (This creates a real object at runtime)
export enum AppStep {
    CONFIG = 'CONFIG',
    PREVIEW = 'PREVIEW',
    GUIDE = 'GUIDE'
  }
  
  // 2. Interface for the main configuration object
  export interface ScraperConfig {
    subreddits: string;
    keywords: string;
    daysOld: number;
    scheduleHours: number;
    checkDuplicates: boolean;
  }
  
  // 3. Interface for AI suggestions
  export interface KeywordSuggestion {
    category: string;
    keywords: string[];
  }