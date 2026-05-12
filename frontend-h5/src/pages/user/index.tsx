import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BrandLogo from '../../components/BrandLogo';
import { IconDiamond, IconArrow, IconLogout, IconHome, IconUser, IconLeaf } from '../../components/icons';
import { T, TabBar } from '../../components/ui';
import { useAuthStore } from '../../stores/authStore';
import { useUserStore } from '../../stores/userStore';
import { getUserInfo, activateLicense } from '../../services/api';

export default function UserPage(){
  const logged=useAuthStore(s=>s.isLoggedIn);const logout=useAuthStore(s=>s.logout);
  const {phone,freeTimes,isPaid}=useUserStore();const [showAct,setShowAct]=useState(false);
  const nav=useNavigate();const loc=useLocation();
  const mask=(p:string)=>!p||p.length<11?'':p.slice(0,3)+'****'+p.slice(7);
  useEffect(()=>{if(logged)getUserInfo().then(i=>useUserStore.getState().updateQuota(i.freeTimes,i.isPaid,i.maxDaily)).catch(()=>{});},[logged]);

  return(
    <div className="bg-heal grain" style={{height:'100%',display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <div style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:'24px 20px 32px',maxWidth:480,margin:'0 auto',width:'100%'}}>
        <div className="anim-fade-in glass" style={{borderRadius:18,padding:'28px 20px',textAlign:'center',marginBottom:16}}>
          <div className="anim-float" style={{display:'flex',justifyContent:'center',marginBottom:14}}><BrandLogo size={52} color={T.pink} animate={false}/></div>
          {logged?<>
            <p style={{fontSize:16,fontWeight:400,color:T.text,margin:0}}>{mask(phone)}</p>
            <div style={{marginTop:8,display:'inline-flex',alignItems:'center',gap:5,padding:'3px 12px',borderRadius:20,background:isPaid?'rgba(140,200,168,0.1)':'rgba(232,224,216,0.4)',fontSize:11,fontWeight:300,color:isPaid?T.mint:T.sub}}>{isPaid&&<IconDiamond s={13} c={T.mint}/>}<span>{isPaid?'终身会员':'普通用户'}</span></div>
            <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:6,marginTop:10}}><div style={{width:5,height:5,borderRadius:'50%',background:freeTimes>0?T.mint:T.muted}}/><span style={{fontSize:12,color:T.sub,fontWeight:300}}>{isPaid?`今日 ${freeTimes}/15 次`:`今日 ${freeTimes} 次分析`}</span></div>
          </>:<>
            <p style={{fontSize:16,fontWeight:400,color:T.text,margin:0}}>未登录</p>
            <button onClick={()=>nav('/login')} style={{marginTop:12,padding:'10px 24px',borderRadius:14,border:'none',background:'linear-gradient(135deg, #f0a8b8, #e898a8)',color:'#fff',fontSize:13,cursor:'pointer',fontFamily:'inherit',boxShadow:'0 4px 16px rgba(240,168,184,0.22)'}}>立即登录</button>
          </>}
        </div>

        {logged&&<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 18px',borderRadius:16,background:isPaid?'rgba(140,200,168,0.06)':'#fff',border:`1px solid ${isPaid?'rgba(140,200,168,0.12)':T.line}`,marginBottom:16}}>
          <div><p style={{fontSize:14,fontWeight:400,color:T.text,margin:0}}>{isPaid&&<IconLeaf s={16} c={T.mint}/>} {isPaid?'永久会员':'免费用户'}</p><p style={{fontSize:11,color:T.sub,margin:'2px 0 0',fontWeight:300}}>{isPaid?'每日15次 · 永久有效':'每日1次免费分析'}</p></div>
          {!isPaid&&<button onClick={()=>setShowAct(true)} style={{padding:'8px 16px',borderRadius:13,border:'none',background:'linear-gradient(135deg, #f0a8b8, #e898a8)',color:'#fff',fontSize:12,cursor:'pointer',fontFamily:'inherit'}}>9.9元 开通</button>}
        </div>}

        <div style={{borderRadius:16,border:`1px solid ${T.line}`,overflow:'hidden',background:'#fff',marginBottom:16}}>
          {[{l:'购买永久会员',a:'activate'},{l:'隐私政策',a:'privacy'},{l:'用户协议',a:'terms'}].map((m,i)=>(<div key={m.l}><div onClick={()=>m.a==='activate'?setShowAct(true):{}} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'15px 18px',cursor:'pointer'}}><span style={{fontSize:14,color:T.text,fontWeight:300}}>{m.l}</span><IconArrow s={15} c={T.muted}/></div>{i<2&&<div style={{height:1,background:T.line,margin:'0 18px'}}/>}</div>))}
        </div>

        {logged&&<button onClick={()=>{logout();nav('/home',{replace:true});}} style={{width:'100%',padding:12,border:'none',background:'transparent',fontSize:13,color:T.sub,cursor:'pointer',fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}><IconLogout s={15} c={T.muted}/>退出登录</button>}
      </div>

      <TabBar tabs={[{key:'home',label:'首页',icon:<IconHome s={22} c={loc.pathname==='/home'?T.pink:T.muted}/>},{key:'user',label:'我的',icon:<IconUser s={22} c={loc.pathname==='/user'?T.pink:T.muted}/>}]} current={loc.pathname==='/user'?'user':'home'} onSwitch={k=>nav(`/${k}`)}/>

      {showAct&&<ActivationModal onClose={()=>setShowAct(false)}/>}
    </div>
  );
}

function ActivationModal({onClose}:{onClose:()=>void}){
  const [code,setCode]=useState('');const [loading,setLoading]=useState(false);const [err,setErr]=useState('');
  const handle=async()=>{if(!code.trim())return;setLoading(true);setErr('');try{await activateLicense(code.trim().toUpperCase());useUserStore.getState().setPaid(true);onClose();}catch(e:any){setErr(e?.response?.data?.message||'激活失败');}finally{setLoading(false);}};
  return(
    <div style={{position:'fixed',inset:0,zIndex:100,display:'flex',alignItems:'flex-end',justifyContent:'center'}}>
      <div onClick={onClose} style={{position:'absolute',inset:0,background:'rgba(60,50,45,0.2)',backdropFilter:'blur(4px)'}} className="anim-fade-in"/>
      <div className="anim-slide-up glass" style={{position:'relative',width:'100%',maxWidth:420,borderRadius:'20px 20px 0 0',padding:'24px 22px 28px',boxShadow:'0 -4px 24px rgba(0,0,0,0.04)'}}>
        <div style={{display:'flex',justifyContent:'center',marginBottom:14}}><div style={{width:32,height:3,borderRadius:2,background:T.line}}/></div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18}}><h3 style={{margin:0,fontSize:16,fontWeight:400,color:T.text}}>开通永久会员</h3><button onClick={onClose} style={{width:28,height:28,borderRadius:'50%',background:'rgba(232,224,216,0.4)',border:'none',cursor:'pointer',fontSize:13,color:T.sub}}>✕</button></div>
        <div style={{background:'rgba(240,168,184,0.06)',borderRadius:14,padding:14,marginBottom:16,border:'1px solid rgba(240,168,184,0.08)'}}><p style={{margin:'0 0 4px',fontSize:13,fontWeight:400,color:T.pink}}><IconDiamond s={14} c={T.pink}/> 9.9 元 · 永久解锁</p><p style={{margin:0,fontSize:12,color:T.sub,fontWeight:300}}>每日 15 次 AI 分析 + 终身有效</p></div>
        <input value={code} onChange={e=>{setCode(e.target.value);setErr('');}} placeholder="HB-XXXX-XXXX" maxLength={20} style={{width:'100%',height:46,padding:'0 14px',borderRadius:14,border:`1px solid ${err?'#e89898':T.line}`,fontSize:15,color:T.text,background:'#fefaf6',outline:'none',marginBottom:4,fontFamily:'inherit'}}/>
        {err&&<p style={{fontSize:10,color:'#e89898',margin:'0 0 12px'}}>{err}</p>}
        <p style={{fontSize:11,color:T.pink,textAlign:'center',margin:'12px 0 16px',cursor:'pointer'}} onClick={()=>{navigator.clipboard.writeText('https://www.xiaohongshu.com/store/xxx');}}>如何获取激活码？</p>
        <button onClick={handle} style={{width:'100%',height:46,borderRadius:14,border:'none',background:'linear-gradient(135deg, #f0a8b8, #e898a8)',color:'#fff',fontSize:14,cursor:'pointer',fontFamily:'inherit',opacity:loading?0.7:1}}>{loading?'激活中…':'立即激活'}</button>
      </div>
    </div>
  );
}
