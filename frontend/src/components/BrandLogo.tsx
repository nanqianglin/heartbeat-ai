import { Image, View } from '@tarojs/components';
import logoSvg from '../assets/logo.svg';

/** Simplified: uses Image component for cross-platform SVG rendering */
export default function BrandLogo({ size = 80 }: { size?: number; color?: string; animate?: boolean; restart?: number }) {
  return (
    <View style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src={logoSvg}
        style={{ width: size, height: size }}
        mode="aspectFit"
      />
    </View>
  );
}
