/** Anime × Glass Brand Logo — kira-kira heart-eye-flower with glass orb glow */
export default function BrandLogo({ size = 80, color = '#f0a8b8', animate = true }: { size?: number; color?: string; animate?: boolean }) {
  const s = size;
  const a = (d: number): React.CSSProperties => animate ? { animation: `logoIn 0.5s ${d}s cubic-bezier(.22,1,.36,1) both` } : {};

  return (
    <div style={{ width: s, height: s, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      {/* Glass orb glow behind logo */}
      <div style={{
        position: 'absolute', width: s * 0.72, height: s * 0.72, borderRadius: '50%',
        background: `radial-gradient(circle, ${color}18 0%, ${color}08 40%, transparent 70%)`,
        filter: 'blur(8px)', animation: animate ? 'logoGlow 3s ease-in-out infinite' : 'none',
      }} />

      <svg width={s} height={s} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'relative', zIndex: 1 }}>
        <defs>
          <linearGradient id="lg2" x1="0" y1="0" x2="0.7" y2="1">
            <stop offset="0%" stopColor="#f8c0d0" />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor="#e898a8" />
          </linearGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <style>{`
          @keyframes logoIn { from{opacity:0;transform:scale(.85)} to{opacity:1;transform:scale(1)} }
          @keyframes logoPulse2 { 0%,100%{opacity:.55;transform:scale(1)} 50%{opacity:1;transform:scale(1.08)} }
          @keyframes logoGlow { 0%,100%{opacity:.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.08)} }
          @keyframes sparklePop { 0%,100%{opacity:.2} 50%{opacity:.6} }
        `}</style>

        {/* Outer ring — thicker, softer */}
        <circle cx="50" cy="48" r="33" stroke={color} strokeWidth="0.5" opacity="0.12" style={a(0)} />

        {/* Heart arcs — gradient, thicker */}
        <g filter="url(#softGlow)" opacity="0.9">
          <path d="M50 33 C34 18, 8 32, 21 52 C29 65, 44 69, 50 81" stroke="url(#lg2)" strokeWidth="2.2" strokeLinecap="round" style={a(0.15)} />
          <path d="M50 33 C66 18, 92 32, 79 52 C71 65, 56 69, 50 81" stroke="url(#lg2)" strokeWidth="2.2" strokeLinecap="round" style={a(0.2)} />
        </g>

        {/* Eye pupil */}
        <circle cx="50" cy="57" r="3.2" fill={color} style={{ animation: animate ? 'logoPulse2 2.5s .5s ease-in-out infinite' : 'none', opacity: 0.7 }} />
        <circle cx="50" cy="57" r="7" stroke={color} strokeWidth="0.6" style={{ animation: animate ? 'logoPulse2 2.5s .5s ease-in-out infinite' : 'none', opacity: 0.2 }} />

        {/* Bloom petals — more, with subtle glow */}
        <g opacity="0.85" style={a(0.45)}>
          {[{x:50,y:20,sw:1.4,op:.5},{x:40,y:22,sw:1.0,op:.35},{x:60,y:22,sw:1.0,op:.35},{x:33,y:26,sw:0.7,op:.22},{x:67,y:26,sw:0.7,op:.22}].map((p,i)=>
            <path key={i} d={`M50 33 L${p.x} ${p.y}`} stroke={color} strokeWidth={p.sw} strokeLinecap="round" opacity={p.op} />)}
        </g>

        {/* Kira-kira sparkles */}
        <g style={a(0.6)}>
          {[{x:28,y:18,r:1.3},{x:72,y:18,r:1.0},{x:18,y:44,r:0.9},{x:82,y:44,r:0.7},{x:44,y:12,r:0.7},{x:56,y:12,r:0.6}].map((d,i)=>
            <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={color} style={{ animation: `sparklePop ${2+i*0.3}s ease-in-out infinite`, animationDelay: `${i*0.3}s` }} />)}
        </g>
      </svg>
    </div>
  );
}
