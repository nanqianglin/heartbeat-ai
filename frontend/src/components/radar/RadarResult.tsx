import { View, Text } from '@tarojs/components';
import Card from '../common/Card';
import type { RadarResult as RadarResultType } from '../../types';

interface RadarResultProps {
  result: RadarResultType;
}

const categoryStyles: Record<string, { bg: string; border: string; text: string; icon: string }> = {
  '正常表达': { bg: 'bg-emerald-50/60', border: 'border-emerald-200', text: 'text-emerald-700', icon: '✅' },
  '中性沟通': { bg: 'bg-sky-50/60', border: 'border-sky-200', text: 'text-sky-700', icon: '💬' },
  default: { bg: 'bg-rose-50/60', border: 'border-rose-200', text: 'text-rose-600', icon: '🚨' },
};

export default function RadarResult({ result }: RadarResultProps) {
  const style = categoryStyles[result.category] || categoryStyles.default;

  return (
    <View className="animate-slide-up space-y-3">
      <Card className={`${style.bg} ${style.border} border`}>
        <View className="flex items-center gap-2 mb-2.5">
          <Text className="text-lg">{style.icon}</Text>
          <Text className={`text-base font-semibold ${style.text}`}>{result.category}</Text>
        </View>
        <Text className="text-sm text-ink-600 leading-relaxed block">{result.explanation}</Text>
      </Card>

      <Card className="bg-cream-100/60 border-cream-200/60">
        <View className="flex items-center gap-2 mb-2">
          <Text className="text-xs">💡</Text>
          <Text className="text-xs font-semibold text-ink-400 uppercase tracking-wider">建议</Text>
        </View>
        <Text className="text-sm text-ink-700 leading-relaxed block">{result.advice}</Text>
      </Card>
    </View>
  );
}
