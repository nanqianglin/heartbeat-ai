import { View, Text } from '@tarojs/components';

interface DimensionBarProps {
  label: string;
  icon: string;
  score: number;
  maxScore?: number;
  star?: boolean;
}

export default function DimensionBar({ label, icon, score, maxScore = 5, star = true }: DimensionBarProps) {
  const percentage = (score / maxScore) * 100;

  const color =
    percentage <= 30 ? '#7a9e7e' :
    percentage <= 60 ? '#c9a44b' :
    '#c9705a';

  const bars = Array.from({ length: maxScore });

  return (
    <View className="w-full">
      <View className="flex items-center justify-between mb-2">
        <View className="flex items-center gap-2">
          <Text className="text-base">{icon}</Text>
          <Text className="text-sm font-medium text-ink-600">{label}</Text>
        </View>
        <Text className="text-xs font-semibold text-ink-500">{score}/{maxScore}</Text>
      </View>
      {star ? (
        <View className="flex gap-1.5">
          {bars.map((_, i) => (
            <View
              key={i}
              className="flex-1 h-1.5 rounded-full transition-all duration-500"
              style={{
                backgroundColor: i < score ? color : '#e8dcd0',
                transitionDelay: `${i * 100}ms`,
              }}
            />
          ))}
        </View>
      ) : (
        <View className="h-2 bg-cream-200 rounded-full overflow-hidden">
          <View
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{ width: `${percentage}%`, backgroundColor: color }}
          />
        </View>
      )}
    </View>
  );
}
