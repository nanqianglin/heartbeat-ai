import { View, Text } from '@tarojs/components';

const config: Record<string, { bg: string; text: string; label: string; icon: string }> = {
  safe:    { bg: 'bg-emerald-50', text: 'text-emerald-700', label: '安全', icon: '🟢' },
  low:     { bg: 'bg-yellow-50', text: 'text-yellow-700', label: '低风险', icon: '🟡' },
  medium:  { bg: 'bg-orange-50', text: 'text-orange-700', label: '中等风险', icon: '🟠' },
  high:    { bg: 'bg-red-50', text: 'text-red-600', label: '高风险', icon: '🔴' },
  critical:{ bg: 'bg-purple-50', text: 'text-purple-700', label: '严重风险', icon: '🟣' },
};

interface RiskBadgeProps {
  level: string;
}

export default function RiskBadge({ level }: RiskBadgeProps) {
  const cfg = config[level] || config.medium;

  return (
    <View className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${cfg.bg} ${cfg.text} border-current/20`}>
      <Text>{cfg.icon}</Text>
      <Text>{cfg.label}</Text>
    </View>
  );
}
