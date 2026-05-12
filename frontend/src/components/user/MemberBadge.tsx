import { View, Text } from '@tarojs/components';

interface MemberBadgeProps {
  isPaid: boolean;
}

export default function MemberBadge({ isPaid }: MemberBadgeProps) {
  if (isPaid) {
    return (
      <View className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold-100 border border-gold-200">
        <Text className="text-xs">💎</Text>
        <Text className="text-xs font-medium text-gold-700">终身会员</Text>
      </View>
    );
  }

  return (
    <View className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-cream-200/70 border border-cream-300">
      <Text className="text-xs font-medium text-ink-500">普通用户</Text>
    </View>
  );
}
