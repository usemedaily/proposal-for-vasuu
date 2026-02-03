export interface GifAsset {
  url: string;
  alt: string;
}

export enum AppState {
  LANDING = 'LANDING',     // The Pixel Art Landing Page
  PUZZLE = 'PUZZLE',       // The Word Search
  STARS = 'STARS',         // The Celestial Reflection & Reveal
  BLOOM = 'BLOOM',         // The Flower Vine Interaction
  PROPOSING = 'PROPOSING', // The Question
  ACCEPTED = 'ACCEPTED'    // The Final Success Screen
}

export interface Star {
  id: number;
  x: number; // percentage
  y: number; // percentage
  isCollected: boolean;
}

export interface Memory {
  date: string;
  description: string;
  image?: string; // Optional URL for photo
}