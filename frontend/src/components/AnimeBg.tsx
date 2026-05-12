import { View } from '@tarojs/components';
import { isWeapp } from '../utils/env';

/* Skip on Mini Program — inline SVG unsupported, purely decorative anyway */
export default function AnimeBg() {
  if (isWeapp) return null;

  const bokeh = [
    { top:'5%', left:'60%', size:50, bg:'rgba(255,200,180,0.08)', delay:'0s' },
    { top:'30%', left:'5%', size:70, bg:'rgba(180,220,255,0.06)', delay:'1.5s' },
    { top:'60%', left:'85%', size:55, bg:'rgba(255,220,200,0.07)', delay:'0.8s' },
  ];

  return (
    <View style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden', zIndex:0 }}>
      {bokeh.map((b, i) => (
        <View
          key={`b-${i}`}
          className="anim-breathe"
          style={{
            position:'absolute', top:b.top, left:b.left,
            width:b.size, height:b.size, borderRadius:'50%',
            background:b.bg, animationDelay:b.delay,
          }}
        />
      ))}
    </View>
  );
}
