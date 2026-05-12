import React from 'react';

/* ── Design Tokens ── */
export const T = {
  pink:   '#f0a8b8', mint:   '#8cc8a8', gold:   '#e8c878',
  sky:    '#a8d0e8', coral:  '#e8987a', lavender:'#c0a8d8',
  text:   '#4a3d3a', sub:    '#a09890', muted:  '#c8c0b8', line: '#e8e0d8',
};

/* ── Shared Styles ── */
const btnBase: React.CSSProperties = { display:'flex',alignItems:'center',justifyContent:'center',gap:6,border:'none',fontFamily:'inherit',cursor:'pointer',transition:'all .2s' };

export function BtnPrimary({ children, onClick, loading, block, style }: {
  children:React.ReactNode; onClick?:()=>void; loading?:boolean; block?:boolean; style?:React.CSSProperties;
}) {
  return (
    <button onClick={loading?undefined:onClick} style={{
      ...btnBase, width:block?'100%':undefined, height:48, borderRadius:14,
      background:loading?'rgba(240,168,184,0.6)':'linear-gradient(135deg, #f0a8b8, #e898a8)',
      color:'#fff', fontSize:14, fontWeight:400, letterSpacing:1,
      boxShadow:loading?'none':'0 4px 16px rgba(240,168,184,0.2)', opacity:loading?0.8:1,
      ...style,
    }}>{loading && <Spinner/>}{children}</button>
  );
}

export function BtnSecondary({ children, onClick, block, style }: {
  children:React.ReactNode; onClick?:()=>void; block?:boolean; style?:React.CSSProperties;
}) {
  return (
    <button onClick={onClick} style={{
      ...btnBase, width:block?'100%':undefined, height:44, borderRadius:14,
      background:'rgba(232,224,216,0.35)', border:`1px solid ${T.line}`, color:T.text,
      fontSize:13, fontWeight:300, ...style,
    }}>{children}</button>
  );
}

export function Spinner() {
  return <div style={{ width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin .7s linear infinite'}}/>;
}

/* ── Page Layout ── */
export function PageWrap({ children, noPad }: { children:React.ReactNode; noPad?:boolean }) {
  return (
    <div className="bg-heal grain" style={{ height:'100%',overflow:'hidden' }}>
      <div style={{ height:'100%',overflowY:'auto',WebkitOverflowScrolling:'touch',padding:noPad?'0':'24px 20px 32px',maxWidth:480,margin:'0 auto' }}>
        {children}
      </div>
    </div>
  );
}

/* ── Glass Card ── */
export function Card({ children, style, className }: { children:React.ReactNode; style?:React.CSSProperties; className?:string }) {
  return <div className={`glass ${className||''}`} style={{ borderRadius:18, padding:20, ...style }}>{children}</div>;
}

/* ── Tab Bar ── */
export function TabBar({ tabs, current, onSwitch }: { tabs:{key:string;label:string;icon:React.ReactNode}[]; current:string; onSwitch:(k:string)=>void }) {
  return (
    <div style={{ display:'flex',justifyContent:'center',paddingBottom:'max(env(safe-area-inset-bottom,8px),8px)',paddingTop:8,flexShrink:0,zIndex:10 }}>
      <div style={{ display:'flex',alignItems:'center',padding:4,borderRadius:26,background:'rgba(255,255,255,0.78)',backdropFilter:'blur(18px)',WebkitBackdropFilter:'blur(18px)',boxShadow:'0 4px 24px rgba(200,150,160,0.10)' }}>
        {tabs.map(t=>{const a=current===t.key;return(
          <button key={t.key} onClick={()=>onSwitch(t.key)} style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:4,minWidth:a?76:44,height:36,padding:a?'0 14px':0,borderRadius:22,border:'none',cursor:'pointer',background:a?'rgba(240,168,184,0.1)':'transparent',fontFamily:'inherit',transition:'all .25s' }}>
            {t.icon}
            <span style={{ fontSize:13,fontWeight:a?600:400,color:a?T.pink:T.muted,maxWidth:a?36:0,opacity:a?1:0,overflow:'hidden',whiteSpace:'nowrap',transition:'all .25s' }}>{t.label}</span>
          </button>
        );})}
      </div>
    </div>
  );
}
