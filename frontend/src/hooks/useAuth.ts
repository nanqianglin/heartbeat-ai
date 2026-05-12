import Taro from '@tarojs/taro';
import { useAuthStore } from '../stores/authStore';

export function useAuthGuard() {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);

  const requireAuth = (): boolean => {
    if (!isLoggedIn) {
      Taro.showToast({ title: '请先登录', icon: 'none', duration: 1500 });
      Taro.navigateTo({ url: '/pages/login/index' });
      return false;
    }
    return true;
  };

  return { isLoggedIn, requireAuth };
}
