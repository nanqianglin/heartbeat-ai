import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

const http = axios.create({ baseURL: '/api', timeout: 15000 });

http.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) { useAuthStore.getState().logout(); window.location.href = '/login'; }
    return Promise.reject(err);
  }
);

export const login = (phone: string, code: string) =>
  http.post('/auth/login', { phone, code }).then(r => r.data);
export const sendCode = (phone: string) =>
  http.post('/auth/send-code', { phone }).then(r => r.data);
export const getUserInfo = () =>
  http.get('/user/info').then(r => r.data);
export const analyzeChat = (text: string) =>
  http.post('/analyze/chat', { text }).then(r => r.data);
export const analyzeRadar = (sentence: string) =>
  http.post('/analyze/radar', { sentence }).then(r => r.data);
export const activateLicense = (code: string) =>
  http.post('/license/activate', { code }).then(r => r.data);
