/** Shared design tokens — single source of truth for all pages */

export const C = {
  pink:     '#f0a8b8',
  mint:     '#8cc8a8',
  gold:     '#e8c878',
  sky:      '#a8d0e8',
  coral:    '#e8987a',
  lavender: '#c0a8d8',
  text:     '#4a3d3a',
  sub:      '#a09890',
  muted:    '#c8c0b8',
  line:     '#e8e0d8',
  surface:  '#fffefc',
  err:      '#d48888',
} as const;

export const SKY = 'linear-gradient(175deg, #fef9f0 0%, #fef5ec 20%, #fdf0f5 50%, #f5f0fa 75%, #f0f5fa 100%)';

/* Glass panel standard */
export const GLASS_BG   = 'rgba(255,255,255,0.65)';
export const GLASS_FILTER = 'blur(18px) saturate(120%)';

/* Layout standard for scrollable pages */
export const LAYOUT = {
  padding:   '24px 20px 32px' as const,
  maxWidth:  '480px' as const,
  cardRadius:'18px' as const,
  btnRadius: '14px' as const,
  gap:       '16px' as const,
};

/* Button presets */
export const BTN = {
  primary: {
    display:'flex',alignItems:'center' as const,justifyContent:'center' as const,
    width:'100%',height:'50px',borderRadius:'14px',
    fontSize:'15px',fontWeight:400 as const,color:'#fff',
    cursor:'pointer',letterSpacing:'1.5px',
    background:'linear-gradient(135deg, #f0a8b8 0%, #e898a8 100%)',
    boxShadow:'0 4px 20px rgba(240,168,184,0.22)',
  },
  secondary: {
    display:'flex',alignItems:'center' as const,justifyContent:'center' as const,
    width:'100%',height:'46px',borderRadius:'14px',
    fontSize:'13px',fontWeight:300 as const,color:C.text,
    cursor:'pointer',background:'rgba(232,224,216,0.35)',
    border:`1px solid ${C.line}`,
  },
};

/* Colored ambient shadow - pink glow */
export const SHADOW_PINK = '0 8px 40px rgba(200,150,160,0.10), 0 2px 8px rgba(200,150,160,0.04)';

/* Sparkle row */
export const sparkleRow = {display:'flex' as const,justifyContent:'center' as const,gap:'20px',opacity:0.18};
