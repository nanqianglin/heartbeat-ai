import { useState, useRef } from 'react';
import BrandLogo from '../../components/BrandLogo';
import { IconRadar, IconEye } from '../../components/icons';
import { T, PageWrap, Card } from '../../components/ui';
import { analyzeRadar } from '../../services/api';

export default function RadarPage(){
  const [s,setS]=useState('');const [loading,setLoading]=useState(false);const [result,setResult]=useState<any>(null);const [history,setHistory]=useState<any[]>([]);const [copied,setCopied]=useState('');const timer=useRef<ReturnType<typeof setTimeout>>();
  const detect=async()=>{if(!s.trim()||s.trim().length<5)return;setLoading(true);try{const r=await analyzeRadar(s.trim());setResult(r);setHistory(h=>[{t:s.trim().slice(0,40)+(s.trim().length>40?'…':''),c:r.category},...h].slice(0,5));}catch{}finally{setLoading(false);}};

  return(
    <PageWrap>
      {/* Copy toast */}
      {copied&&<div className="anim-slide-up" style={{position:'fixed',top:40,left:'50%',transform:'translateX(-50%)',zIndex:200,padding:'10px 20px',borderRadius:20,background:'rgba(0,0,0,0.75)',color:'#fff',fontSize:13,fontWeight:300,backdropFilter:'blur(8px)',pointerEvents:'none'}}>已复制「{copied}」到剪贴板 ✓</div>}
      <div className="anim-fade-in" style={{textAlign:'center',padding:'12px 0'}}><IconRadar s={40} c={T.pink}/><h2 style={{fontSize:16,fontWeight:400,color:T.text,margin:'10px 0 0'}}>话术雷达</h2><p style={{fontSize:12,color:T.sub,margin:'4px 0 0',fontWeight:300}}>输入 TA 的一句话，AI 识别隐藏的操纵话术</p></div>
      <Card style={{marginTop:16,padding:18}}>
        <textarea value={s} onChange={e=>setS(e.target.value)} placeholder="例如：我还没准备好谈恋爱…" maxLength={500} style={{width:'100%',minHeight:80,fontSize:14,color:T.text,lineHeight:1.7,background:'transparent',border:'none',outline:'none',resize:'none',padding:0,fontFamily:'inherit',fontWeight:300}}/>
        <button onClick={detect} style={{width:'100%',height:48,borderRadius:14,border:'none',marginTop:12,background:'linear-gradient(135deg, #f0a8b8, #e898a8)',color:'#fff',fontSize:14,fontWeight:400,cursor:'pointer',fontFamily:'inherit',boxShadow:'0 4px 16px rgba(240,168,184,0.2)',display:'flex',alignItems:'center',justifyContent:'center',gap:8}}><IconEye s={17} c="#fff"/>{loading?'识别中…':'识别话术'}</button>
        <p style={{fontSize:10,color:T.muted,textAlign:'center',margin:'10px 0 0',fontWeight:300}}>免费 · 无限使用</p>
      </Card>
      {loading&&<div className="anim-bloom" style={{display:'flex',flexDirection:'column',alignItems:'center',padding:'24px 0',gap:12}}><BrandLogo size={36} color={T.pink} animate/><p style={{fontSize:12,color:T.sub,margin:0}}>AI 正在透视话术…</p></div>}
      {result&&!loading&&<div className="anim-slide-up" style={{marginTop:16}}>
        <div style={{borderRadius:14,padding:16,background:'rgba(240,168,184,0.06)',border:'1px solid rgba(240,168,184,0.08)'}}><p style={{fontSize:14,fontWeight:400,color:T.pink,margin:'0 0 6px'}}>🚨 {result.category}</p><p style={{fontSize:13,color:T.text,lineHeight:1.6,margin:0}}>{result.explanation}</p></div>
        <div style={{borderRadius:14,padding:16,marginTop:10,background:'#fff',border:`1px solid ${T.line}`}}><p style={{fontSize:10,color:T.muted,textTransform:'uppercase',letterSpacing:1.5,margin:'0 0 6px'}}>建议</p><p style={{fontSize:13,color:T.text,lineHeight:1.6,margin:0}}>{result.advice}</p></div>
        {/* Counter arguments */}
        {result.counterArguments?.length>0&&<div style={{marginTop:10}}>
          <p style={{fontSize:10,color:T.muted,textTransform:'uppercase',letterSpacing:1.5,margin:'0 0 8px'}}>优雅回怼</p>
          <div style={{display:'flex',flexDirection:'column',gap:6}}>
            {result.counterArguments.map((ca:any,i:number)=>(<div key={i} onClick={()=>{navigator.clipboard.writeText(ca.text);clearTimeout(timer.current);setCopied(ca.style);timer.current=setTimeout(()=>setCopied(''),2000);}} style={{padding:'10px 14px',borderRadius:12,background:'rgba(240,168,184,0.04)',border:'1px solid rgba(240,168,184,0.1)',cursor:'pointer',transition:'all .2s'}}><span style={{fontSize:10,color:T.pink,fontWeight:500,display:'block',marginBottom:3}}>{ca.style}</span><span style={{fontSize:12,color:T.text,lineHeight:1.5}}>{ca.text}</span></div>))}
          </div>
          <p style={{fontSize:9,color:T.muted,marginTop:6}}>点击可复制到剪贴板</p>
        </div>}
      </div>}
      {history.length>0&&<div style={{marginTop:24}}><p style={{fontSize:10,color:T.muted,textTransform:'uppercase',letterSpacing:1.5,margin:'0 0 8px'}}>最近检测</p>{history.map((h,i)=><div key={i} style={{display:'flex',justifyContent:'space-between',padding:'11px 14px',background:'#fff',borderRadius:10,marginBottom:6,border:`1px solid ${T.line}`}}><span style={{fontSize:13,color:T.text,flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{h.t}</span><span style={{fontSize:11,color:T.sub,flexShrink:0}}>{h.c}</span></div>)}</div>}
    </PageWrap>
  );
}
