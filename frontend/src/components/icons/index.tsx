import { View, Text, Image } from '@tarojs/components';
import { isWeapp } from '../../utils/env';

/**
 * Cross-platform Icons
 * - H5: inline SVG (renders natively)
 * - Weapp: emoji/text fallback (SVG unsupported in Mini Program)
 */

interface IconProps { size?: number; color?: string; }

/* ---- Brand (uses SVG file via Image for cross-platform) ---- */
export { default as IconBrand } from '../BrandLogo';

/* ---- Safe icon wrapper ---- */
function SafeIcon({ h5, weapp, size = 24, color = '#888' }: { h5: React.ReactNode; weapp: string; size?: number; color?: string }) {
  if (isWeapp) return <Text style={{ fontSize: size * 0.7, lineHeight: 1, color }}>{weapp}</Text>;
  return <>{h5}</>;
}

const Svg = ({ d, size = 24, color = '#888', sw = 1.8 }: { d: string; size?: number; color?: string; sw?: number }) => (
  <View style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  </View>
);

export const IconHome = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1',size:p.size,color:p.color}),weapp:'🏠',size:p.size,color:p.color});
export const IconUser = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',size:p.size,color:p.color}),weapp:'👤',size:p.size,color:p.color});
export const IconArrowRight = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M9 18l6-6-6-6',size:p.size,color:p.color}),weapp:'→',size:p.size,color:p.color});
export const IconAnalysis = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8zm1-13h-2v6l5 3 1-1.5-4-2.5V7z',size:p.size,color:p.color}),weapp:'🔍',size:p.size,color:p.color});
export const IconQuiz = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 12h2m0 0h2m-2 0v4',size:p.size,color:p.color}),weapp:'📋',size:p.size,color:p.color});
export const IconRadar = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 3a7 7 0 11-7 7 7 7 0 017-7zm0 3a4 4 0 100 8 4 4 0 000-8z',size:p.size,color:p.color}),weapp:'📡',size:p.size,color:p.color});
export const IconDiamond = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M6 3h12l3 6-9 13L3 9l3-6zM3 9h18',size:p.size,color:p.color}),weapp:'💎',size:p.size,color:p.color});
export const IconCheckCircle = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3',size:p.size,color:p.color}),weapp:'✓',size:p.size,color:p.color});
export const IconRefresh = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15',size:p.size,color:p.color}),weapp:'🔄',size:p.size,color:p.color});
export const IconShare = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13',size:p.size,color:p.color}),weapp:'📤',size:p.size,color:p.color});
export const IconLogout = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9',size:p.size,color:p.color}),weapp:'🚪',size:p.size,color:p.color});
export const IconEye = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z',size:p.size,color:p.color}),weapp:'👁️',size:p.size,color:p.color});
export const IconSparkle = (p: IconProps) => SafeIcon({ h5: Svg({ d:'M12 2l2 7 7 1-5 5 2 7-6-4-6 4 2-7-5-5 7-1z',size:p.size,color:p.color}),weapp:'✦',size:p.size,color:p.color});
