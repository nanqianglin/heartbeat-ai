import { View, Text } from '@tarojs/components';
import cn from 'classnames';

interface ToastProps {
  visible: boolean;
  message: string;
  type?: 'success' | 'error' | 'info';
}

export default function Toast({ visible, message, type = 'info' }: ToastProps) {
  if (!visible) return null;

  const configs = {
    success: { icon: '✓', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    error: { icon: '✕', className: 'bg-red-50 text-red-600 border-red-200' },
    info: { icon: 'ℹ', className: 'bg-cream-100 text-ink-600 border-cream-300' },
  };

  const cfg = configs[type];

  return (
    <View className="fixed top-16 left-1/2 -translate-x-1/2 z-50 toast-enter px-4">
      <View className={cn(
        'flex items-center gap-2 px-4 py-2.5 rounded-2xl border shadow-soft',
        cfg.className
      )}>
        <Text className="text-xs font-semibold">{cfg.icon}</Text>
        <Text className="text-sm font-medium">{message}</Text>
      </View>
    </View>
  );
}
