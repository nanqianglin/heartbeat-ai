import { View, Text } from '@tarojs/components';

interface LoadingProps {
  text?: string;
}

export default function Loading({ text = '加载中…' }: LoadingProps) {
  return (
    <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 0', gap: '16px' }}>
      <View style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(201,125,96,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="animate-heartbeat">
        <Text style={{ fontSize: '24px' }}>💓</Text>
      </View>
      <Text style={{ fontSize: '14px', color: '#978b87' }}>{text}</Text>
    </View>
  );
}
