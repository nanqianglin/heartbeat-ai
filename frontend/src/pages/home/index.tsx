import { useEffect } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import BrandLogo from '../../components/BrandLogo';
import { IconAnalysis, IconQuiz, IconRadar, IconArrowRight, IconSparkle } from '../../components/icons';
import AnimeBg from '../../components/AnimeBg';
import { C, SKY, GLASS_BG, GLASS_FILTER, SHADOW_PINK, LAYOUT, sparkleRow } from '../../design/tokens';
import { useAuthStore } from '../../stores/authStore';
import { useUserStore } from '../../stores/userStore';
import { getUserInfo } from '../../services/api';

const feat=[
  {t:'AI 聊天分析',d:'以"清醒之眸"，透视对话中隐藏的危险信号',Icon:IconAnalysis,u:'/pages/analysis/index',auth:true,accent:C.pink},
  {t:'恋爱人格实验室',d:'5 道趣味测试题，发现你的恋爱人格画像',Icon:IconQuiz,u:'/pages/quiz/index',auth:false,accent:C.lavender},
  {t:'话术雷达',d:'识别 TA 话语中的操纵话术，一眼看穿套路',Icon:IconRadar,u:'/pages/radar/index',auth:false,accent:C.mint},
];

export default function HomePage(){
  const logged=useAuthStore(s=>s.isLoggedIn); const {phone,freeTimes,isPaid}=useUserStore();
  useEffect(()=>{if(logged)getUserInfo().then(i=>useUserStore.getState().updateQuota(i.freeTimes,i.isPaid,i.maxDaily)).catch(()=>{});},[logged]);
  const mask=(p:string)=>!p||p.length<11?'访客':p.slice(0,3)+'****'+p.slice(7);
  const nav=(u:string,a=false)=>{if(a&&!logged){Taro.navigateTo({url:'/pages/login/index'});return}Taro.navigateTo({url:u})};

  return(
    <View style={{display:'flex',flexDirection:'column',flex:1,background:SKY,position:'relative',overflow:'hidden'}}>
      <AnimeBg/>
      <View style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:LAYOUT.padding,maxWidth:LAYOUT.maxWidth,margin:'0 auto',width:'100%',position:'relative',zIndex:1}}>
        {/* Header */}
        <View className="anim-fade-in" style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'28px'}}>
          <View style={{display:'flex',alignItems:'center',gap:'10px'}}>
            <BrandLogo size={36} color={C.pink} animate={false}/>
            <View>
              <Text style={{fontSize:'15px',fontWeight:400,color:C.text,display:'block'}}>{logged?mask(phone):'HeartBeat AI'}</Text>
              {logged&&<View style={{display:'flex',alignItems:'center',gap:'6px',marginTop:'3px'}}>
                <View style={{width:'5px',height:'5px',borderRadius:'50%',background:isPaid||freeTimes>0?C.mint:C.muted}}/><Text style={{fontSize:'12px',color:C.sub,fontWeight:300}}>{isPaid?`${freeTimes}/15`:`${freeTimes}/1 次`}</Text>
                {isPaid&&<View style={{padding:'1px 7px',borderRadius:'8px',background:`${C.pink}14`,fontSize:'10px',color:C.pink,fontWeight:400}}>PRO</View>}
              </View>}
            </View>
          </View>
          {!logged&&<View onClick={()=>Taro.navigateTo({url:'/pages/login/index'})} style={{padding:'9px 20px',borderRadius:LAYOUT.btnRadius,background:'linear-gradient(135deg, #f0a8b8, #e898a8)',cursor:'pointer',boxShadow:'0 4px 16px rgba(240,168,184,0.22)',fontSize:'13px',fontWeight:400,color:'#fff',letterSpacing:'0.5px',display:'flex',alignItems:'center',justifyContent:'center'}}><Text style={{color:'#fff'}}>登录</Text></View>}
        </View>

        {/* Cards */}
        <View style={{display:'flex',flexDirection:'column',gap:LAYOUT.gap}}>
          {feat.map((f,idx)=>{const isP=f.auth;
            return(<View key={f.t} className="anim-slide-up" style={{animationDelay:`${idx*0.12}s`}}>
              <View onClick={()=>nav(f.u,f.auth)} style={{
                background:isP?GLASS_BG:C.surface,backdropFilter:isP?GLASS_FILTER:'none',WebkitBackdropFilter:isP?GLASS_FILTER:'none',
                borderRadius:LAYOUT.cardRadius,padding:isP?'22px 20px':'16px 20px',
                border:`1px solid ${isP?`${C.pink}18`:C.line}`,
                boxShadow:isP?SHADOW_PINK+', inset 0 0 60px rgba(255,240,245,0.15)':'0 1px 3px rgba(0,0,0,0.03)',
                display:'flex',alignItems:'center',gap:'14px',cursor:'pointer',position:'relative',overflow:'hidden',
              }}>
                <View style={{position:'absolute',top:'-30px',right:'-15px',width:'120px',height:'120px',borderRadius:'50%',background:`radial-gradient(circle, ${f.accent}10 0%, transparent 70%)`,pointerEvents:'none'}}/>
                <View style={{width:'50px',height:'50px',borderRadius:'16px',background:`${f.accent}14`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,position:'relative',zIndex:1}}><f.Icon size={26} color={f.accent}/></View>
                <View style={{flex:1,position:'relative',zIndex:1}}>
                  <Text style={{fontSize:'16px',fontWeight:500,color:C.text,display:'block'}}>{f.t}</Text>
                  <Text style={{fontSize:'13px',color:C.sub,marginTop:'3px',display:'block',lineHeight:1.5,fontWeight:300}}>{f.d}</Text>
                </View>
                <IconArrowRight size={18} color={C.muted}/>
              </View>
            </View>);
          })}
        </View>

        <View style={{...sparkleRow,marginTop:'28px'}}>
          <IconSparkle size={10} color={C.pink}/><IconSparkle size={14} color={C.gold}/><IconSparkle size={8} color={C.sky}/><IconSparkle size={12} color={C.pink}/><IconSparkle size={6} color={C.gold}/>
        </View>
      </View>
    </View>
  );
}
