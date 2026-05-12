import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BrandLogo from '../../components/BrandLogo';
import { IconEye, IconRefresh, IconShare } from '../../components/icons';
import { T, PageWrap, Card } from '../../components/ui';
import { useAuthStore } from '../../stores/authStore';
import { useUserStore } from '../../stores/userStore';
import { useAnalysisStore } from '../../stores/analysisStore';
import { analyzeChat, getUserInfo } from '../../services/api';

const MAX=2000;
const Z:Record<string,{accent:string;label:string;title:string;icon:string}>={
  safe:{accent:T.mint,label:'平稳治愈',title:'你的关系看起来比较健康',icon:'🌿'},
  low:{accent:T.mint,label:'整体安全',title:'保持清醒的观察',icon:'🌿'},
  medium:{accent:T.gold,label:'迷雾诗意',title:'有些信号值得你留意',icon:'🌫️'},
  high:{accent:T.coral,label:'破碎清醒',title:'这段关系存在危险信号',icon:'🥀'},
  critical:{accent:'#a87888',label:'破碎清醒',title:'请优先保护自己的感受',icon:'🖤'},
};

export default function AnalysisPage(){
  const isLoggedIn=useAuthStore(s=>s.isLoggedIn);const {freeTimes,isPaid}=useUserStore();
  const {result,isLoading,setResult,setLoading,clearResult}=useAnalysisStore();
  const [text,setText]=useState('');const nav=useNavigate();
  useEffect(()=>{if(isLoggedIn)getUserInfo().then(i=>useUserStore.getState().updateQuota(i.freeTimes,i.isPaid,i.maxDaily)).catch(()=>{});},[isLoggedIn]);
  const charCount=Array.from(text).length;const over=charCount>MAX;const can=text.trim().length>=10&&!over&&!isLoading;
  const analyze=async()=>{if(text.trim().length<10)return;setLoading(true);try{const r=await analyzeChat(text.trim());setResult(r);useUserStore.getState().decrementFreeTimes();}catch{}};

  if(result){const z=Z[result.riskLevel]||Z.medium;return(
    <PageWrap>
      <div className="anim-bloom" style={{textAlign:'center',paddingTop:8}}><span style={{fontSize:32}}>{z.icon}</span><p style={{fontSize:12,fontWeight:300,color:z.accent,margin:'8px 0 0',letterSpacing:2}}>{z.label}</p></div>
      <Card style={{marginTop:16,textAlign:'center',padding:'30px 20px'}}>
        <p style={{fontSize:68,fontWeight:200,color:T.text,margin:0,lineHeight:1,letterSpacing:-2}}>{result.score}</p>
        <p style={{fontSize:12,color:T.sub,margin:'6px 0 0',fontWeight:300}}>风险指数</p>
        <span style={{display:'inline-block',marginTop:10,padding:'4px 16px',borderRadius:20,background:`${z.accent}18`,color:z.accent,fontSize:12}}>{z.title}</span>
        {result.tags.length>0&&<div style={{display:'flex',flexWrap:'wrap',gap:6,justifyContent:'center',marginTop:14}}>{result.tags.map(t=><span key={t} style={{padding:'4px 12px',borderRadius:20,background:'rgba(232,224,216,0.4)',fontSize:11,color:T.sub}}>{t}</span>)}</div>}
      </Card>
      <Card style={{marginTop:16,borderRadius:14,padding:18}}><p style={{fontSize:10,fontWeight:400,color:T.muted,textTransform:'uppercase',letterSpacing:1.5,margin:'0 0 10px'}}>AI 洞察</p><p style={{fontSize:14,color:T.text,lineHeight:1.8,margin:0,fontWeight:300}}>{result.analysis}</p></Card>
      <div style={{borderRadius:14,padding:18,marginTop:16,background:`${z.accent}08`,border:`1px solid ${z.accent}18`}}><p style={{fontSize:10,fontWeight:400,color:z.accent,textTransform:'uppercase',letterSpacing:1.5,margin:'0 0 10px'}}>疗愈建议</p><p style={{fontSize:14,color:T.text,lineHeight:1.8,margin:0,fontWeight:300}}>{result.suggestion}</p></div>
      <div style={{display:'flex',gap:10,marginTop:20}}>
        <button onClick={clearResult} style={{flex:1,height:46,borderRadius:14,border:`1px solid ${T.line}`,background:'rgba(232,224,216,0.35)',fontSize:13,fontWeight:300,color:T.text,cursor:'pointer',fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}><IconRefresh s={16} c={T.text}/>重新分析</button>
        <button onClick={()=>nav('/poster')} style={{flex:1,height:46,borderRadius:14,border:'none',background:'linear-gradient(135deg, #f0a8b8, #e898a8)',fontSize:13,fontWeight:300,color:'#fff',cursor:'pointer',fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:6,boxShadow:'0 4px 12px rgba(240,168,184,0.18)'}}><IconShare s={16} c="#fff"/>生成海报</button>
      </div>
      <div style={{display:'flex',justifyContent:'center',marginTop:24,opacity:0.12}}><BrandLogo size={28} color={z.accent} animate={false}/></div>
    </PageWrap>
  );}

  return(
    <PageWrap>
      <div className="anim-fade-in" style={{textAlign:'center',padding:'12px 0'}}><IconEye s={40} c={T.pink}/><h2 style={{fontSize:16,fontWeight:400,color:T.text,margin:'10px 0 0'}}>AI 聊天分析</h2><p style={{fontSize:12,color:T.sub,margin:'4px 0 0',fontWeight:300}}>粘贴聊天记录，AI 以"清醒之眸"识别危险信号</p></div>
      <Card className="anim-fade-in" style={{marginTop:16}}>
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="粘贴你们的聊天记录，一句一条消息…" maxLength={MAX+50} style={{width:'100%',minHeight:220,fontSize:15,color:T.text,lineHeight:1.8,background:'transparent',border:'none',outline:'none',resize:'none',padding:0,fontFamily:'inherit',fontWeight:300}}/>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:14,paddingTop:14,borderTop:`1px solid ${T.line}`}}><span style={{fontSize:12,color:over?'#d48888':T.sub}}>{charCount}/{MAX}</span>{text.length>0&&<button onClick={()=>setText('')} style={{border:'none',background:'transparent',color:T.sub,fontSize:12,cursor:'pointer',fontFamily:'inherit'}}>清空</button>}</div>
      </Card>
      <div style={{display:'flex',justifyContent:'space-between',padding:'0 2px',marginTop:16}}><span style={{fontSize:12,color:T.sub,fontWeight:300}}>{isPaid?`剩余 ${freeTimes} 次`:`剩余 ${freeTimes} 次（每日1次）`}</span>{!isPaid&&<span onClick={()=>nav('/user')} style={{fontSize:12,color:T.pink,fontWeight:400,cursor:'pointer'}}>9.9元解锁 →</span>}</div>
      <button onClick={can?analyze:undefined} style={{width:'100%',height:50,borderRadius:14,border:'none',marginTop:16,background:can?'linear-gradient(135deg, #f0a8b8, #e898a8)':T.line,color:can?'#fff':T.muted,fontSize:15,fontWeight:400,cursor:can?'pointer':'default',fontFamily:'inherit',letterSpacing:1.5,boxShadow:can?'0 4px 20px rgba(240,168,184,0.22)':'none',display:'flex',alignItems:'center',justifyContent:'center',gap:8,opacity:isLoading?0.7:1}}>
        {isLoading&&<div style={{width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin .7s linear infinite'}}/>}<IconEye s={18} c={can?'#fff':T.muted}/>{isLoading?'洞察中…':'开始分析'}</button>
      {isLoading&&<div className="anim-bloom" style={{display:'flex',flexDirection:'column',alignItems:'center',padding:'40px 0',gap:20}}><BrandLogo size={52} color={T.pink} animate/><p style={{fontSize:13,color:T.sub,fontWeight:300,margin:0}}>AI 正在以清醒之眸，透视对话的真相…</p></div>}
    </PageWrap>
  );
}
