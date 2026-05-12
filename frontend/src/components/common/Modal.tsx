import { View, Text } from '@tarojs/components';
import cn from 'classnames';

interface ModalProps {
  open: boolean;
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
  footer?: React.ReactNode;
}

export default function Modal({ open, title, children, onClose, footer }: ModalProps) {
  if (!open) return null;

  return (
    <View className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <View
        className="absolute inset-0 bg-ink-900/30 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <View className="relative w-full sm:max-w-md sm:mx-4 animate-slide-up">
        <View className="glass rounded-t-3xl sm:rounded-3xl shadow-elevated border border-cream-200/60 overflow-hidden">
          {/* Handle bar for mobile */}
          <View className="sm:hidden flex justify-center pt-3 pb-1">
            <View className="w-10 h-1 rounded-full bg-cream-300" />
          </View>

          {/* Header */}
          <View className="flex items-center justify-between px-5 pt-3 sm:pt-5 pb-2">
            {title ? (
              <Text className="text-lg font-semibold text-burgundy-700">{title}</Text>
            ) : <View />}
            <View
              className="w-8 h-8 flex items-center justify-center rounded-full bg-cream-200/80 hover:bg-cream-300 transition-colors"
              onClick={onClose}
            >
              <Text className="text-ink-400 text-sm leading-none">✕</Text>
            </View>
          </View>

          {/* Body */}
          <View className="px-5 py-2">{children}</View>

          {/* Footer */}
          {footer && <View className="px-5 pb-5 pt-3">{footer}</View>}
        </View>
      </View>
    </View>
  );
}
