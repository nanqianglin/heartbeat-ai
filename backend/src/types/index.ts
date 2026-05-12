export type MembershipType = 'free' | 'yearly';
export type LicenseType = 'lite' | 'pro' | 'year' | 'topup';

export interface UserRecord {
  id: string;
  phone: string;
  totalQuota: number;
  membership: MembershipType;
  membershipExpireAt?: string;
  dailyUsed: number;
  lastResetDate: string;
  inviteCode: string;
  createdAt: string;
}

export interface LicenseRecord {
  code: string;
  type: LicenseType;
  extraData: { amount?: number; expireDays?: number };
  used: boolean;
  usedBy?: string;
  usedAt?: string;
  createdAt: string;
}

export interface InviteRecord {
  inviterId: string;
  inviteeId: string;
  createdAt: string;
}

export interface TokenPayload { userId: string; phone: string; }

export interface LoginResponse {
  token: string;
  user: { id: string; phone: string; freeTimes: number; isPaid: boolean; membership: MembershipType; totalQuota: number; dailyUsed: number; };
}

export interface UserInfoResponse {
  freeTimes: number; isPaid: boolean; phone: string; maxDaily: number;
  membership: MembershipType; membershipExpireAt?: string; totalQuota: number; dailyUsed: number;
}

export interface AnalysisResponse {
  score: number; riskLevel: 'safe'|'low'|'medium'|'high'|'critical';
  tags: string[]; analysis: string; suggestion: string;
  valence: number; arousal: number;
}

export interface RadarResponse {
  category: string; explanation: string; advice: string;
  counterArguments: { style: string; text: string }[];
}

export interface ApiError { error: string; message: string; }
