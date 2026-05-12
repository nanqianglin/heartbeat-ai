import { useState, useEffect } from 'react';
import { View, Text, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Button } from '@tarojs/components';
import BrandLogo from '../../components/BrandLogo';
import { IconSparkle } from '../../components/icons';
import AnimeBg from '../../components/AnimeBg';
import { C, SKY, GLASS_BG, GLASS_FILTER, SHADOW_PINK, sparkleRow } from '../../design/tokens';
import { useCountdown } from '../../hooks/useCountdown';
import { sendCode, login, wechatLogin } from '../../services/api';
import { useAuthStore } from '../../stores/authStore';
import { isWeapp } from '../../utils/env';

export default function LoginPage(){
  const [phone,setPhone]=useState(''); const [code,setCode]=useState('');
  const [loading,setLoading]=useState(false); const [pErr,setPErr]=useState(''); const [cErr,setCErr]=useState('');
  const {count,isRunning,start}=useCountdown(60);
  const isLoggedIn=useAuthStore(s=>s.isLoggedIn);
  useEffect(()=>{if(isLoggedIn)Taro.switchTab({url:'/pages/home/index'});},[isLoggedIn]);

  const hp=(v:string)=>{setPhone(v.replace(/\D/g,'').slice(0,11));setPErr('')};
  const hc=(v:string)=>{setCode(v.replace(/\D/g,'').slice(0,6));setCErr('')};
  const vp=()=>{if(!/^1[3-9]\d{9}$/.test(phone)){setPErr('请输入正确的11位手机号');return false}return true};
  const send=async()=>{if(!vp()||isRunning)return;try{await sendCode(phone);Taro.showToast({title:'验证码已发送',icon:'success'});start()}catch{setPErr('发送失败')}};
  const doLogin=async()=>{if(!vp())return;if(code.length<6){setCErr('请输入6位验证码');return}setLoading(true);try{const r=await login(phone,code);useAuthStore.getState().login(r.token,r.user);Taro.showToast({title:'登录成功',icon:'success'});setTimeout(()=>Taro.switchTab({url:'/pages/home/index'}),400)}catch{setCErr('验证码错误')}finally{setLoading(false)}};

  /* WeChat Mini Program login flow */
  const handleWechatLogin = async () => {
    setLoading(true);
    try {
      const loginRes = await Taro.login();
      if (!loginRes.code) { Taro.showToast({ title: '微信登录失败', icon: 'none' }); return; }
      const r = await wechatLogin(loginRes.code);
      useAuthStore.getState().login(r.token, r.user);
      Taro.showToast({ title: '登录成功', icon: 'success' });
      setTimeout(() => Taro.switchTab({ url: '/pages/home/index' }), 400);
    } catch { Taro.showToast({ title: '微信登录失败', icon: 'none' }); }
    finally { setLoading(false); }
  };

  /* WeChat phone number authorization */
  const handleGetPhoneNumber = async (e: any) => {
    const { encryptedData, iv } = e.detail;
    if (!encryptedData || !iv) { Taro.showToast({ title: '获取手机号失败', icon: 'none' }); return; }
    setLoading(true);
    try {
      const loginRes = await Taro.login();
      if (!loginRes.code) { Taro.showToast({ title: '微信登录失败', icon: 'none' }); return; }
      const r = await wechatLogin(loginRes.code, { encryptedData, iv });
      useAuthStore.getState().login(r.token, r.user);
      Taro.showToast({ title: '登录成功', icon: 'success' });
      setTimeout(() => Taro.switchTab({ url: '/pages/home/index' }), 400);
    } catch { Taro.showToast({ title: '登录失败', icon: 'none' }); }
    finally { setLoading(false); }
  };

  /* shared input style */
  const inputBox=(err:boolean)=>({
    flex:1,display:'flex',alignItems:'center',borderRadius:'14px',overflow:'hidden',
    border:`1.5px solid ${err?'#e89898':C.line}`,background:'rgba(255,255,255,0.45)',
  });

  return(
    <View style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',flex:1,padding:'0 28px',background:SKY,position:'relative',overflow:'hidden'}}>
      <AnimeBg/>
      <View style={{width:'100%',maxWidth:'340px',position:'relative',zIndex:1}}>
        {/* Brand */}
        <View className="anim-bloom" style={{textAlign:'center'}}>
          <View style={{display:'flex',justifyContent:'center',marginBottom:'18px'}} className="anim-breathe">
            <BrandLogo size={88} color={C.pink} animate />
          </View>
          <Text style={{fontSize:'24px',fontWeight:300,color:C.text,display:'block',textAlign:'center',letterSpacing:'4px'}}>HeartBeat AI</Text>
          <Text style={{fontSize:'13px',color:C.sub,display:'block',textAlign:'center',marginTop:'6px',fontWeight:300}}>清醒，是最高级的浪漫</Text>
        </View>
        <View style={sparkleRow}>
          <IconSparkle size={12} color={C.gold}/><IconSparkle size={8} color={C.pink}/><IconSparkle size={10} color={C.sky}/>
        </View>

        {/* Glass Card */}
        <View className="anim-slide-up" style={{
          marginTop:'28px',borderRadius:'22px',padding:'28px 24px',
          background:GLASS_BG,backdropFilter:GLASS_FILTER,WebkitBackdropFilter:GLASS_FILTER,
          border:`1px solid ${C.pink}18`,boxShadow:SHADOW_PINK+', inset 0 0 80px rgba(255,255,255,0.3)',
          position:'relative',overflow:'hidden',
        }}>
          {/* Phone */}
          <View style={{marginBottom:'18px'}}>
            <Text style={{fontSize:'11px',fontWeight:400,color:C.sub,display:'block',marginBottom:'7px',letterSpacing:'1px'}}>手机号</Text>
            <View style={inputBox(!!pErr)}>
              <View style={{padding:'0 14px',height:'47px',display:'flex',alignItems:'center',borderRight:`1px solid ${C.line}`,background:'rgba(240,240,238,0.3)'}}>
                <Text style={{fontSize:'13px',color:C.sub,fontWeight:300}}>+86</Text>
              </View>
              <Input style={{flex:1,height:'47px',padding:'0 14px',fontSize:'15px',color:C.text,background:'transparent',fontWeight:300}} value={phone} onInput={e=>hp(e.detail.value)} placeholder="请输入手机号" type="number" maxlength={11}/>
            </View>
            {!!pErr&&<Text style={{fontSize:'11px',color:'#e89898',display:'block',marginTop:'5px',marginLeft:'2px'}}>{pErr}</Text>}
          </View>

          {/* Code */}
          <View style={{marginBottom:'8px'}}>
            <Text style={{fontSize:'11px',fontWeight:400,color:C.sub,display:'block',marginBottom:'7px',letterSpacing:'1px'}}>验证码</Text>
            <View style={{display:'flex',gap:'8px'}}>
              <View style={inputBox(!!cErr)}>
                <Input style={{flex:1,height:'47px',padding:'0 14px',fontSize:'15px',color:C.text,background:'transparent',fontWeight:300}} value={code} onInput={e=>hc(e.detail.value)} placeholder="验证码" type="number" maxlength={6}/>
              </View>
              <View onClick={send} style={{minWidth:'108px',height:'47px',display:'flex',alignItems:'center',justifyContent:'center',borderRadius:'14px',fontSize:'12px',fontWeight:400,background:(!isRunning&&phone.length>=11)?`${C.pink}14`:'rgba(255,255,255,0.4)',color:(!isRunning&&phone.length>=11)?C.pink:C.muted,cursor:(!isRunning&&phone.length>=11)?'pointer':'default',border:(!isRunning&&phone.length>=11)?`1px solid ${C.pink}28`:'1px solid transparent'}}>
                <Text>{isRunning?`${count}s`:'获取验证码'}</Text>
              </View>
            </View>
            {!!cErr&&<Text style={{fontSize:'11px',color:'#e89898',display:'block',marginTop:'5px',marginLeft:'2px'}}>{cErr}</Text>}
          </View>

          <View style={{textAlign:'center',padding:'10px 0',marginBottom:'2px'}}>
            <Text style={{fontSize:'11px',color:C.muted,fontWeight:300}}>测试码 </Text><Text style={{fontSize:'11px',fontWeight:500,color:C.pink}}>123456</Text>
          </View>

          {/* Submit */}
          <View onClick={loading?undefined:doLogin} style={{
            display:'flex',alignItems:'center',justifyContent:'center',
            width:'100%',height:'50px',borderRadius:'14px',
            background:loading?`${C.pink}88`:'linear-gradient(135deg, #f0a8b8 0%, #e898a8 100%)',
            fontSize:'15px',fontWeight:400,color:'#fff',cursor:loading?'default':'pointer',
            boxShadow:'0 4px 20px rgba(240,168,184,0.25)',letterSpacing:'2px',opacity:loading?0.8:1,
          }}>
            {loading&&<View style={{width:'16px',height:'16px',border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',marginRight:'8px',animation:'spin .7s linear infinite'}}/>}
            <Text style={{color:'#fff'}}>{loading?'登录中…':'登 录'}</Text>
          </View>

          <Text style={{fontSize:'10px',color:C.muted,display:'block',textAlign:'center',marginTop:'20px',fontWeight:300,lineHeight:1.6}}>
            登录即表示同意《隐私政策》和《用户协议》
          </Text>

          {/* WeChat Mini Program login */}
          {isWeapp && (
            <View style={{marginTop:'20px',paddingTop:'20px',borderTop:`1px solid ${C.line}`}}>
              {/* WeChat one-click login */}
              <View onClick={handleWechatLogin} style={{
                display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',
                width:'100%',height:'48px',borderRadius:'14px',
                background:'#07c160',fontSize:'15px',fontWeight:400,color:'#fff',
                cursor:'pointer',letterSpacing:'1px',marginBottom:'10px',
              }}>
                <Text style={{color:'#fff',fontSize:'18px'}}>💬</Text>
                <Text style={{color:'#fff'}}>微信一键登录</Text>
              </View>

              {/* Phone number authorization */}
              <Button
                openType="getPhoneNumber"
                onGetPhoneNumber={handleGetPhoneNumber}
                style={{
                  display:'flex',alignItems:'center',justifyContent:'center',gap:'6px',
                  width:'100%',height:'48px',borderRadius:'14px',
                  background:'transparent',border:`1px solid #07c160`,fontSize:'14px',
                  fontWeight:400,color:'#07c160',padding:0,margin:0,
                }}
              >
                <Text style={{color:'#07c160',fontSize:'16px'}}>📱</Text>
                <Text style={{color:'#07c160'}}>微信手机号授权登录</Text>
              </Button>
            </View>
          )}
        </View>

        <View style={sparkleRow}>
          <IconSparkle size={10} color={C.text}/><IconSparkle size={14} color={C.text}/><IconSparkle size={8} color={C.text}/>
        </View>
      </View>
    </View>
  );
}
