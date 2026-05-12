import { View, Text } from '@tarojs/components';

const tagStyles = [
  'bg-rose-50 text-rose-600 border-rose-200',
  'bg-clay-50 text-clay-600 border-clay-200',
  'bg-amber-50 text-amber-600 border-amber-200',
  'bg-purple-50 text-purple-600 border-purple-200',
  'bg-emerald-50 text-emerald-600 border-emerald-200',
];

interface TagListProps {
  tags: string[];
}

export default function TagList({ tags }: TagListProps) {
  if (tags.length === 0) return null;

  return (
    <View className="flex flex-wrap gap-2 justify-center">
      {tags.map((tag, i) => (
        <View
          key={tag}
          className={`px-3 py-1 rounded-full text-xs font-medium border animate-scale-in ${tagStyles[i % tagStyles.length]}`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          {tag}
        </View>
      ))}
    </View>
  );
}
