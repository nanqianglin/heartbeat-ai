import { View, Text } from '@tarojs/components';
import Card from '../common/Card';
import type { AnalysisResult } from '../../types';

interface AnalysisCardProps {
  result: AnalysisResult;
}

export default function AnalysisCard({ result }: AnalysisCardProps) {
  return (
    <View className="space-y-3 animate-slide-up">
      {/* Analysis */}
      <Card className="bg-cream-100/60 border-cream-200/60">
        <View className="flex items-center gap-1.5 mb-2">
          <Text className="text-xs">📋</Text>
          <Text className="text-xs font-semibold text-ink-400 uppercase tracking-wider">分析报告</Text>
        </View>
        <Text className="text-sm text-ink-700 leading-relaxed block">{result.analysis}</Text>
      </Card>

      {/* Suggestion */}
      <Card featured>
        <View className="flex items-center gap-1.5 mb-2">
          <Text className="text-xs">💡</Text>
          <Text className="text-xs font-semibold text-rose-500 uppercase tracking-wider">行动建议</Text>
        </View>
        <Text className="text-sm text-ink-700 leading-relaxed block">{result.suggestion}</Text>
      </Card>
    </View>
  );
}
