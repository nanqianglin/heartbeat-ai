export interface UserInfo {
  id: string;
  phone: string;
  freeTimes: number;
  isPaid: boolean;
}

export interface AnalysisResult {
  score: number;
  riskLevel: 'safe' | 'low' | 'medium' | 'high' | 'critical';
  tags: string[];
  analysis: string;
  suggestion: string;
}

export interface RadarResult {
  category: string;
  explanation: string;
  advice: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: QuizOption[];
}

export interface QuizOption {
  text: string;
  emoji: string;
  score: number;
  dimensions: string[];
}

export interface QuizResult {
  totalScore: number;
  maxScore: number;
  level: string;
  emoji: string;
  dimensions: Record<string, { score: number; label: string; icon: string }>;
  description: string;
}
