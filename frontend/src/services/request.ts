import Taro from '@tarojs/taro';
import { useAuthStore } from '../stores/authStore';

const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3001/api';

interface RequestOptions {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: Record<string, any>;
  needAuth?: boolean;
}

async function request<T = any>(options: RequestOptions): Promise<T> {
  const { url, method = 'GET', data, needAuth = true } = options;
  const header: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (needAuth) {
    const token = useAuthStore.getState().token;
    if (!token) {
      Taro.reLaunch({ url: '/pages/login/index' });
      throw new Error('未登录');
    }
    header['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await Taro.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      header,
      timeout: 15000,
    });

    const { statusCode, data: responseData } = response;

    if (statusCode === 401) {
      const authStore = useAuthStore.getState();
      authStore.logout();
      Taro.showToast({ title: '登录已过期，请重新登录', icon: 'none', duration: 2000 });
      setTimeout(() => {
        Taro.reLaunch({ url: '/pages/login/index' });
      }, 500);
      throw new Error('UNAUTHORIZED');
    }

    if (statusCode !== 200) {
      const msg = (responseData as any)?.message || '请求失败';
      Taro.showToast({ title: msg, icon: 'none', duration: 2000 });
      throw new Error(msg);
    }

    return responseData as T;
  } catch (err: any) {
    if (err.message === 'UNAUTHORIZED') throw err;
    if (err.errMsg?.includes('timeout')) {
      Taro.showToast({ title: '网络超时，请重试', icon: 'none' });
    } else if (err.errMsg?.includes('fail')) {
      Taro.showToast({ title: '网络异常，请检查连接', icon: 'none' });
    }
    throw err;
  }
}

export const get = <T>(url: string, needAuth = true) =>
  request<T>({ url, method: 'GET', needAuth });

export const post = <T>(url: string, data?: any, needAuth = true) =>
  request<T>({ url, method: 'POST', data, needAuth });
