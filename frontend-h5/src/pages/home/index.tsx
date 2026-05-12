import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BrandLogo from '../../components/BrandLogo';
import { IconSearch, IconFlask, IconRadar, IconArrow, IconHome, IconUser } from '../../components/icons';
import { T, TabBar } from '../../components/ui';
import { useAuthStore } from '../../stores/authStore';
import { useUserStore } from '../../stores/userStore';
import { getUserInfo } from '../../services/api';

const feat=[{t:'AI 聊天分析',d:'以清醒之眸，透视对话中隐藏的危险信号',I:IconSearch,u:'/analysis',auth:true,accent:T.pink},{t:'恋爱人格实验室',d:'5 道趣味测试题，发现你的恋爱人格画像',I:IconFlask,u:'/quiz',auth:false,accent:T.lavender},{t:'话术雷达',d:'识别 TA 话语中的操纵话术，一眼看穿套路',I:IconRadar,u:'/radar',auth:false,accent:T.mint}];

export default function HomePage(){
  const logged=useAuthStore(s=>s.isLoggedIn);const {phone,freeTimes,isPaid}=useUserStore();
  const nav=useNavigate();const loc=useLocation();
  useEffect(()=>{if(logged)getUserInfo().then(i=>useUserStore.getState().updateQuota(i.freeTimes,i.isPaid,i.maxDaily)).catch(()=>{});},[logged]);
  const mask=(p:string)=>!p||p.length<11?'访客':p.slice(0,3)+'****'+p.slice(7);

  return(
    <div className="bg-heal grain" style={{height:'100%',display:'flex',flexDirection:'column',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:-40,right:0,width:180,height:180,borderRadius:'50%',background:'radial-gradient(circle, rgba(240,168,184,0.06) 0%, transparent 70%)',pointerEvents:'none'}}/>
      <div style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:'32px 20px 24px',maxWidth:480,margin:'0 auto',width:'100%',position:'relative',zIndex:1}}>
        <div className="anim-fade-in" style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:28}}>
          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <BrandLogo size={36} color={T.pink} animate={false}/>
            <div><span style={{fontSize:15,fontWeight:400,color:T.text,display:'block'}}>{logged?mask(phone):'HeartBeat AI'}</span>
              {logged&&<div style={{display:'flex',alignItems:'center',gap:6,marginTop:3}}><div style={{width:5,height:5,borderRadius:'50%',background:isPaid||freeTimes>0?T.mint:T.muted}}/><span style={{fontSize:12,color:T.sub,fontWeight:300}}>{isPaid?`${freeTimes}/15`:`${freeTimes}/1 次`}</span>{isPaid&&<span style={{padding:'1px 7px',borderRadius:8,background:'rgba(240,168,184,0.12)',fontSize:10,color:T.pink,fontWeight:400}}>PRO</span>}</div>}
            </div>
          </div>
          {!logged&&<button onClick={()=>nav('/login')} style={{padding:'9px 20px',borderRadius:14,border:'none',background:'linear-gradient(135deg, #f0a8b8, #e898a8)',color:'#fff',fontSize:13,fontWeight:400,cursor:'pointer',letterSpacing:0.5,fontFamily:'inherit',boxShadow:'0 4px 16px rgba(240,168,184,0.22)'}}>登录</button>}
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {feat.map((f,idx)=>(
            <div key={f.t} className="anim-slide-up" style={{animationDelay:`${idx*0.1}s`}}>
              <div onClick={()=>{if(f.auth&&!logged){nav('/login');return}nav(f.u);}} className="glass" style={{borderRadius:18,padding:f.auth?'22px 20px':'16px 20px',display:'flex',alignItems:'center',gap:14,cursor:'pointer',position:'relative',overflow:'hidden',boxShadow:f.auth?'0 4px 24px rgba(200,150,160,0.08)':'0 1px 3px rgba(0,0,0,0.03)',transition:'transform .2s, box-shadow .2s'}}
                onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.transform='translateY(-2px)';(e.currentTarget as HTMLDivElement).style.boxShadow='0 8px 32px rgba(200,150,160,0.12)'}}
                onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.transform='';(e.currentTarget as HTMLDivElement).style.boxShadow=f.auth?'0 4px 24px rgba(200,150,160,0.08)':'0 1px 3px rgba(0,0,0,0.03)'}}>
                <div style={{position:'absolute',top:-30,right:-15,width:120,height:120,borderRadius:'50%',background:`radial-gradient(circle, ${f.accent}10 0%, transparent 70%)`,pointerEvents:'none'}}/>
                <div style={{width:50,height:50,borderRadius:16,background:`${f.accent}14`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,position:'relative',zIndex:1}}><f.I s={24} c={f.accent}/></div>
                <div style={{flex:1,position:'relative',zIndex:1}}><p style={{fontSize:16,fontWeight:500,color:T.text,margin:0}}>{f.t}</p><p style={{fontSize:13,color:T.sub,margin:'3px 0 0',fontWeight:300}}>{f.d}</p></div>
                <IconArrow s={18} c={T.muted}/>
              </div>
            </div>
          ))}
        </div>
      </div>
      <TabBar tabs={[{key:'home',label:'首页',icon:<IconHome s={22} c={loc.pathname==='/home'?T.pink:T.muted}/>},{key:'user',label:'我的',icon:<IconUser s={22} c={loc.pathname==='/user'?T.pink:T.muted}/>}]} current={loc.pathname==='/user'?'user':'home'} onSwitch={k=>nav(`/${k}`)}/>
    </div>
  );
}
