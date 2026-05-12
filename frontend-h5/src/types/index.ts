export interface UserInfo { id: string; phone: string; freeTimes: number; isPaid: boolean; }
export interface AnalysisResult { score: number; riskLevel: 'safe'|'low'|'medium'|'high'|'critical'; tags: string[]; analysis: string; suggestion: string; }
export interface RadarResult { category: string; explanation: string; advice: string; }
