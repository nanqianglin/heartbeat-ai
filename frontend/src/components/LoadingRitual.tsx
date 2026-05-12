import { View, Text } from '@tarojs/components';
import { IconBrand, IconSparkle } from './icons';

export default function LoadingRitual({ color = '#f0a8b8' }: { color?: string }) {
  return (
    <View className="loading-ritual anim-bloom">
      {/* Heartbeat Ripple */}
      <View className="loading-ripple">
        <View className="loading-ripple-outer" style={{ borderColor: `${color}30` }} />
        <View className="loading-ripple-outer" style={{ animationDelay: '0.4s', borderColor: `${color}20` }} />
        <View className="loading-ripple-outer" style={{ animationDelay: '0.8s', borderColor: `${color}12` }} />
        <View className="loading-ripple-inner" style={{ background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IconBrand size={22} color={color} />
        </View>
      </View>

      <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Text style={{ fontSize: '14px', fontWeight: 300, color: '#4a3d3a', letterSpacing: '1px' }}>
          正在扫描对方潜台词<span className="loading-text" style={{ color }} />
        </Text>
        <Text style={{ fontSize: '12px', fontWeight: 300, color: '#a09890' }}>
          AI 正以清醒之眸，透视对话的真相
        </Text>
      </View>

      {/* Anime sparkle row */}
      <View style={{ display: 'flex', gap: '12px', opacity: 0.25 }}>
        <View className="anim-breathe" style={{ animationDelay: '0s' }}><IconSparkle size={14} color={color} /></View>
        <View className="anim-breathe" style={{ animationDelay: '0.5s' }}><IconSparkle size={10} color={color} /></View>
        <View className="anim-breathe" style={{ animationDelay: '1s' }}><IconSparkle size={12} color={color} /></View>
      </View>
    </View>
  );
}
