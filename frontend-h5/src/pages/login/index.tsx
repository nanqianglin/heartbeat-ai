import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BrandLogo from '../../components/BrandLogo';
import { IconSparkle, IconHeart } from '../../components/icons';
import { T } from '../../components/ui';
import { useCountdown } from '../../hooks/useCountdown';
import { sendCode, login } from '../../services/api';
import { useAuthStore } from '../../stores/authStore';

export default function LoginPage(){
  const [phone,setPhone]=useState('');const [code,setCode]=useState('');
  const [loading,setLoading]=useState(false);const [pErr,setPErr]=useState('');const [cErr,setCErr]=useState('');
  const {count,isRunning,start}=useCountdown(60);
  const isLoggedIn=useAuthStore(s=>s.isLoggedIn);const nav=useNavigate();
  useEffect(()=>{if(isLoggedIn)nav('/home',{replace:true});},[isLoggedIn]);

  const hp=(v:string)=>{setPhone(v.replace(/\D/g,'').slice(0,11));setPErr('');};
  const hc=(v:string)=>{setCode(v.replace(/\D/g,'').slice(0,6));setCErr('');};
  const vp=()=>{if(!/^1[3-9]\d{9}$/.test(phone)){setPErr('请输入正确的11位手机号');return false}return true};
  const send=async()=>{if(!vp()||isRunning)return;try{await sendCode(phone);start();}catch{setPErr('发送失败');}};
  const doLogin=async()=>{if(!vp())return;if(code.length<6){setCErr('请输入6位验证码');return}setLoading(true);try{const r=await login(phone,code);useAuthStore.getState().login(r.token,r.user);nav('/home',{replace:true});}catch{setCErr('验证码错误')}finally{setLoading(false);}};

  const ib=(e:boolean)=>({display:'flex',borderRadius:14,overflow:'hidden',border:`1.5px solid ${e?'#e89898':T.line}`,background:'rgba(255,255,255,0.5)'});

  return(
    <div className="bg-heal grain" style={{height:'100%',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'0 24px',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:-60,right:-40,width:200,height:200,borderRadius:'50%',background:'radial-gradient(circle, rgba(240,168,184,0.08) 0%, transparent 70%)',pointerEvents:'none'}}/>
      <div style={{position:'absolute',bottom:-30,left:-50,width:160,height:160,borderRadius:'50%',background:'radial-gradient(circle, rgba(168,208,232,0.06) 0%, transparent 70%)',pointerEvents:'none'}}/>
      <div style={{width:'100%',maxWidth:340,position:'relative',zIndex:1}}>
        <div className="anim-bloom" style={{textAlign:'center',position:'relative'}}>
          {/* Kira-kira sparkle halo around logo */}
          <div style={{position:'absolute',top:'-8px',left:'50%',transform:'translateX(-50%)',width:120,height:120,display:'flex',alignItems:'center',justifyContent:'center',pointerEvents:'none'}}>
            {[...Array(12)].map((_,i)=>(<IconSparkle key={i} s={6+Math.random()*10} c={i%3===0?T.gold:i%3===1?T.pink:T.sky}/>))}
          </div>
          <div className="anim-float" style={{display:'flex',justifyContent:'center',marginBottom:18}}><BrandLogo size={88} color={T.pink} animate/></div>
          <h1 style={{fontSize:26,fontWeight:300,color:T.text,letterSpacing:4,margin:0}}>HeartBeat AI</h1>
          <p style={{fontSize:13,color:T.sub,margin:'6px 0 0',fontWeight:300}}>清醒，是最高级的浪漫</p>
        </div>
        <div className="glass anim-slide-up" style={{marginTop:28,borderRadius:22,padding:'28px 24px',border:'1px solid rgba(240,168,184,0.2)',boxShadow:'0 8px 40px rgba(200,150,180,0.12), 0 2px 8px rgba(200,150,180,0.05), inset 0 0 80px rgba(255,240,245,0.2)'}}>
          <div style={{marginBottom:18}}><label style={{fontSize:11,fontWeight:400,color:T.sub,display:'block',marginBottom:7,letterSpacing:1}}>手机号</label>
            <div style={ib(!!pErr)}><div style={{padding:'0 14px',display:'flex',alignItems:'center',borderRight:`1px solid ${T.line}`,background:'rgba(240,240,238,0.3)'}}><span style={{fontSize:13,color:T.sub,fontWeight:300}}>+86</span></div><input value={phone} onChange={e=>hp(e.target.value)} placeholder="请输入手机号" type="tel" maxLength={11} style={{flex:1,height:47,padding:'0 14px',fontSize:15,color:T.text,background:'transparent',border:'none',outline:'none',fontWeight:300,fontFamily:'inherit'}}/></div>
            {pErr&&<span style={{fontSize:11,color:'#e89898',display:'block',marginTop:5,marginLeft:2}}>{pErr}</span>}
          </div>
          <div style={{marginBottom:8}}><label style={{fontSize:11,fontWeight:400,color:T.sub,display:'block',marginBottom:7,letterSpacing:1}}>验证码</label>
            <div style={{display:'flex',gap:8}}><div style={{flex:1,...ib(!!cErr)}}><input value={code} onChange={e=>hc(e.target.value)} placeholder="验证码" type="tel" maxLength={6} style={{flex:1,height:47,padding:'0 14px',fontSize:15,color:T.text,background:'transparent',border:'none',outline:'none',fontWeight:300,fontFamily:'inherit'}}/></div><button onClick={send} disabled={isRunning||phone.length<11} style={{minWidth:108,height:47,borderRadius:14,fontSize:12,fontWeight:400,border:(!isRunning&&phone.length>=11)?'1px solid rgba(240,168,184,0.25)':'1px solid transparent',background:(!isRunning&&phone.length>=11)?'rgba(240,168,184,0.1)':'rgba(255,255,255,0.4)',color:(!isRunning&&phone.length>=11)?T.pink:T.muted,cursor:(!isRunning&&phone.length>=11)?'pointer':'default',fontFamily:'inherit'}}>{isRunning?`${count}s`:'获取验证码'}</button></div>
            {cErr&&<span style={{fontSize:11,color:'#e89898',display:'block',marginTop:5,marginLeft:2}}>{cErr}</span>}
          </div>
          <div style={{textAlign:'center',padding:'10px 0'}}><span style={{fontSize:11,color:T.muted,fontWeight:300}}>测试码 </span><span style={{fontSize:11,fontWeight:500,color:T.pink}}>123456</span></div>
          <button onClick={loading?undefined:doLogin} style={{display:'flex',alignItems:'center',justifyContent:'center',width:'100%',height:50,borderRadius:14,border:'none',background:loading?'rgba(240,168,184,0.6)':'linear-gradient(135deg, #f0a8b8, #e898a8)',fontSize:15,fontWeight:400,color:'#fff',cursor:loading?'default':'pointer',boxShadow:loading?'none':'0 4px 20px rgba(240,168,184,0.25)',letterSpacing:2,opacity:loading?0.8:1,fontFamily:'inherit'}}>{loading&&<div style={{width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',marginRight:8,animation:'spin .7s linear infinite'}}/>}登 录</button>
          <p style={{fontSize:10,color:T.muted,textAlign:'center',margin:'20px 0 0',fontWeight:300}}>登录即表示同意《隐私政策》和《用户协议》</p>
        </div>
        <div style={{display:'flex',justifyContent:'center',marginTop:32,gap:32,opacity:0.12}}><IconHeart s={12} c={T.text}/><IconSparkle s={14} c={T.text}/><IconSparkle s={8} c={T.text}/></div>
      </div>
    </div>
  );
}
