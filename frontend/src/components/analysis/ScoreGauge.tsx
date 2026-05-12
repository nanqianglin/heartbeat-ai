import { View, Text } from '@tarojs/components';
import { useState, useEffect } from 'react';

interface ScoreGaugeProps {
  score: number;
  riskLevel: string;
  size?: number;
}

const riskColors: Record<string, string> = {
  safe: '#7a9e7e',
  low: '#c9a44b',
  medium: '#d4864c',
  high: '#c9705a',
  critical: '#7b4f7a',
};

const riskLabels: Record<string, string> = {
  safe: '较为安全',
  low: '低风险',
  medium: '中等风险',
  high: '较高风险',
  critical: '严重风险',
};

const riskIcons: Record<string, string> = {
  safe: '🟢',
  low: '🟡',
  medium: '🟠',
  high: '🔴',
  critical: '🟣',
};

export default function ScoreGauge({ score, riskLevel, size = 150 }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * Math.PI;
  const center = size / 2;
  const color = riskColors[riskLevel] || riskColors.medium;

  useEffect(() => {
    const duration = 1200;
    const step = 16;
    const increment = score / (duration / step);
    let start = 0;
    const timer = setInterval(() => {
      start += increment;
      if (start >= score) { setAnimatedScore(score); clearInterval(timer); }
      else { setAnimatedScore(Math.floor(start)); }
    }, step);
    return () => clearInterval(timer);
  }, [score]);

  const progress = (animatedScore / 100) * circumference;

  return (
    <View className="flex flex-col items-center">
      {/* Gauge */}
      <View style={{ width: size, height: size / 2 + 10, overflow: 'hidden' }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Track */}
          <circle
            cx={center} cy={center} r={radius}
            fill="none"
            stroke="#e8dcd0"
            strokeWidth={strokeWidth}
            strokeDasharray={`${circumference} ${circumference * 2}`}
            strokeLinecap="round"
            transform={`rotate(180 ${center} ${center})`}
          />
          {/* Progress */}
          <circle
            cx={center} cy={center} r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${progress} ${circumference * 2}`}
            strokeLinecap="round"
            transform={`rotate(180 ${center} ${center})`}
            style={{ transition: 'stroke-dasharray 0.08s ease' }}
          />
        </svg>
      </View>

      {/* Score number */}
      <View className="text-center -mt-4">
        <Text className="text-4xl font-bold text-ink-800" style={{ fontFamily: '"PingFang SC", sans-serif' }}>
          {animatedScore}
        </Text>
        <Text className="text-base text-ink-300 font-medium ml-0.5">分</Text>
      </View>

      {/* Risk label */}
      <View
        className="mt-2 px-3.5 py-1 rounded-full text-xs font-semibold animate-scale-in"
        style={{ backgroundColor: `${color}18`, color }}
      >
        {riskIcons[riskLevel]} {riskLabels[riskLevel]}
      </View>
    </View>
  );
}
