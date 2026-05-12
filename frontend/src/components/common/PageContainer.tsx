import { View } from '@tarojs/components';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageContainer({ children, className }: PageContainerProps) {
  return (
    <View
      className={className}
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #faf7f4 0%, #f5f0ea 100%)',
      }}
    >
      <View style={{ padding: '20px 16px', maxWidth: '512px', margin: '0 auto' }}>
        {children}
      </View>
    </View>
  );
}
