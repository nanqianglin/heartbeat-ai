/** Anime × Glass Icons — kira-kira style, soft glow, slightly thicker strokes */

const Svg = ({ d, size = 20, color = '#888', sw = 1.6, fill = 'none' }: { d: string; size?: number; color?: string; sw?: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={fill==='none'?color:'none'} strokeWidth={fill==='none'?sw:0} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export const IconHome     = (p:{s?:number;c?:string}) => Svg({d:'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1',size:p?.s,color:p?.c,sw:1.6});
export const IconUser     = (p:{s?:number;c?:string}) => Svg({d:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',size:p?.s,color:p?.c,sw:1.6});
export const IconSearch   = (p:{s?:number;c?:string}) => Svg({d:'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',size:p?.s,color:p?.c,sw:1.5});
export const IconFlask    = (p:{s?:number;c?:string}) => Svg({d:'M9 3h6M9 3v6l-4 8a2 2 0 001.7 3h10.6a2 2 0 001.7-3l-4-8V3',size:p?.s,color:p?.c,sw:1.5});
export const IconRadar    = (p:{s?:number;c?:string}) => Svg({d:'M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 3a7 7 0 11-7 7 7 7 0 017-7zm0 3a4 4 0 100 8 4 4 0 000-8z',size:p?.s,color:p?.c,sw:1.5});
export const IconEye      = (p:{s?:number;c?:string}) => Svg({d:'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z',size:p?.s,color:p?.c,sw:1.5});
export const IconArrow    = (p:{s?:number;c?:string}) => Svg({d:'M9 18l6-6-6-6',size:p?.s,color:p?.c,sw:1.8});
export const IconRefresh  = (p:{s?:number;c?:string}) => Svg({d:'M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0114.8-3.4L23 10M1 14l4.6 4.4A9 9 0 0020.5 15',size:p?.s,color:p?.c,sw:1.5});
export const IconShare    = (p:{s?:number;c?:string}) => Svg({d:'M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13',size:p?.s,color:p?.c,sw:1.5});
export const IconDiamond  = (p:{s?:number;c?:string}) => Svg({d:'M6 3h12l3 6-9 13L3 9l3-6zM3 9h18',size:p?.s,color:p?.c,sw:1.5});
export const IconLogout   = (p:{s?:number;c?:string}) => Svg({d:'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9',size:p?.s,color:p?.c,sw:1.5});
export const IconLeaf     = (p:{s?:number;c?:string}) => Svg({d:'M17 8C8 10 5.9 16.2 4 21c2-2 7-4 9-6 3-4 1-9-3-11C6 2 3 7 4 12',size:p?.s,color:p?.c,sw:1.5});

/** Sparkle — filled star for kira-kira accents */
export const IconSparkle  = ({ s = 14, c = '#f0a8b8' }: { s?: number; c?: string }) => (
  <svg width={s} height={s} viewBox="0 0 16 16" fill={c} opacity="0.7">
    <path d="M8 0l1.2 5.2L14 6.4l-4.8 1.2L8 12.8l-1.2-5.2L2 6.4l4.8-1.2z" />
  </svg>
);

export const IconHeart    = ({ s = 14, c = '#f0a8b8' }: { s?: number; c?: string }) =>
  Svg({d:'M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8l1.1 1.1L12 21.2l7.8-7.8 1.1-1.1a5.5 5.5 0 000-7.8z',size:s,color:c,sw:1.5});
