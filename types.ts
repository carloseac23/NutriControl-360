export interface WeightEntry {
  id: string;
  date: string;
  weight: number;
}

export interface UserProfile {
  name: string;
  startWeight: number;
  goalWeight: number;
  heightCm: number;
}

export enum TrafficLightColor {
  GREEN = 'GREEN',
  YELLOW = 'YELLOW',
  RED = 'RED',
  UNKNOWN = 'UNKNOWN'
}

export interface FoodAnalysis {
  foodName: string;
  color: TrafficLightColor;
  reason: string;
}

export interface PlateComposition {
  vegetables: string[];
  protein: string[];
  carbs: string[];
  description: string;
}

export interface SubstituteSuggestion {
  original: string;
  substitute: string;
  explanation: string;
}

export type ViewState = 'dashboard' | 'tracker' | 'nutrition' | 'education';