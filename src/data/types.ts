export interface CityData {
  name: string;
  participants: number;
  averageHours: number;
  percentage: number;
  position: { x: string; y: string };
}

export interface Question {
  question: string;
  options: string[];
}

export interface Badge {
  icon: string;
  title: string;
  description: string;
  points: number;
  color: string;
  unlocked: boolean;
}

export interface UserStats {
  totalPoints: number;
  level: number;
  badgesUnlocked: number;
  rank: number;
}

export interface LeaderboardEntry {
  name: string;
  points: number;
  level: number;
  rank: number;
  highlight?: boolean;
}

export interface UsageDataEntry {
  name: string;
  value: number;
  students: number;
}

export interface GradeComparisonEntry {
  grade: string;
  average: number;
  participants: number;
}

export interface MentalHealthEntry {
  impact: string;
  percentage: number;
}

export interface WeeklyUsageEntry {
  day: string;
  hours: number;
}

export interface StatCard {
  icon: string;
  label: string;
  value: string;
  color: string;
}

export interface Objective {
  icon: string;
  title: string;
  description: string;
}

export interface MathConcept {
  icon: string;
  title: string;
  description: string;
  formula: string;
  example: string;
}

export interface NavLink {
  name: string;
  href: string;
}

export interface WarningLevel {
  color: string;
  text: string;
  bg: string;
  border: string;
}
