import { post, get } from './request';
import type { AnalysisResult, RadarResult } from '../types';

export async function login(phone: string, code: string) {
  return post<{ token: string; user: { id: string; phone: string; freeTimes: number; isPaid: boolean } }>(
    '/auth/login',
    { phone, code },
    false
  );
}

export async function sendCode(phone: string) {
  return post<{ success: boolean }>('/auth/send-code', { phone }, false);
}

export async function wechatLogin(wxCode: string, phoneData?: { encryptedData: string; iv: string }) {
  return post<{ token: string; user: { id: string; phone: string; freeTimes: number; isPaid: boolean } }>(
    '/auth/wechat-login',
    { code: wxCode, encryptedData: phoneData?.encryptedData, iv: phoneData?.iv },
    false
  );
}

export async function getUserInfo() {
  return get<{ freeTimes: number; isPaid: boolean; phone: string; maxDaily: number }>('/user/info');
}

export async function analyzeChat(text: string) {
  return post<AnalysisResult>('/analyze/chat', { text });
}

export async function analyzeRadar(sentence: string) {
  return post<RadarResult>('/analyze/radar', { sentence }, false);
}

export async function activateLicense(code: string) {
  return post<{ success: boolean; message: string }>('/license/activate', { code });
}
