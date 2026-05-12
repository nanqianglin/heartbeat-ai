import { View, Text } from '@tarojs/components';

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <View className="w-full">
      <View className="flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <View
            key={i}
            className="flex-1 h-1 rounded-full transition-all duration-500 ease-out"
            style={{
              backgroundColor: i < current ? '#c97d60' : '#e8dcd0',
              boxShadow: i < current ? '0 0 6px rgba(201,125,96,0.3)' : 'none',
              transform: i === current ? 'scaleY(1.5)' : 'scaleY(1)',
            }}
          />
        ))}
      </View>
      <Text className="block text-xs text-ink-400 mt-2 text-center">
        {current + 1} / {total}
      </Text>
    </View>
  );
}
