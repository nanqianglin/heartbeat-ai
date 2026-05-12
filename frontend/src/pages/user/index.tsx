import { useState, useEffect } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import BrandLogo from '../../components/BrandLogo';
import { IconDiamond, IconShare, IconLogout, IconArrowRight, IconCheckCircle, IconSparkle } from '../../components/icons';
import AnimeBg from '../../components/AnimeBg';
import ActivationModal from '../../components/ActivationModal';
import { C, SKY, GLASS_BG, GLASS_FILTER, SHADOW_PINK, LAYOUT, sparkleRow } from '../../design/tokens';
import { useAuthStore } from '../../stores/authStore';
import { useUserStore } from '../../stores/userStore';
import { getUserInfo } from '../../services/api';
import { isWeapp } from '../../utils/env';

const menu=[{Icon:IconDiamond,label:'购买永久会员',action:'activate'},{Icon:IconShare,label:'分享给好友',action:'share'},{Icon:IconCheckCircle,label:'隐私政策',action:'privacy'},{Icon:IconCheckCircle,label:'用户协议',action:'terms'}];

export default function UserPage(){
  const logged=useAuthStore(s=>s.isLoggedIn); const logout=useAuthStore(s=>s.logout);
  const {phone,freeTimes,isPaid}=useUserStore(); const [showAct,setShowAct]=useState(false);
  useEffect(()=>{if(logged)getUserInfo().then(i=>useUserStore.getState().updateQuota(i.freeTimes,i.isPaid,i.maxDaily)).catch(()=>{});},[logged]);
  const mask=(p:string)=>!p||p.length<11?'':p.slice(0,3)+'****'+p.slice(7);
  const act=(a:string)=>{
    switch(a){
      case 'activate':if(!logged){Taro.navigateTo({url:'/pages/login/index'});return}if(isPaid){Taro.showToast({title:'已是会员',icon:'none'});return}setShowAct(true);break;
      case 'share':Taro.showToast({title:isWeapp?'请点击右上角分享':'请点击右上角分享',icon:'none'});break;
      case 'privacy':Taro.navigateTo({url:'/pages/privacy/index'});break;
      case 'terms':Taro.navigateTo({url:'/pages/terms/index'});break;
    }
  };

  return(
    <View style={{display:'flex',flexDirection:'column',flex:1,background:SKY,position:'relative',overflow:'hidden'}}>
      <AnimeBg/>
      <View style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:LAYOUT.padding,maxWidth:LAYOUT.maxWidth,margin:'0 auto',width:'100%',position:'relative',zIndex:1}}>
        {/* Profile */}
        <View className="anim-fade-in" style={{background:GLASS_BG,backdropFilter:GLASS_FILTER,WebkitBackdropFilter:GLASS_FILTER,borderRadius:LAYOUT.cardRadius,padding:'28px 20px',border:`1px solid ${C.pink}18`,boxShadow:SHADOW_PINK,textAlign:'center',marginBottom:LAYOUT.gap}}>
          <View style={{display:'flex',justifyContent:'center',marginBottom:'14px'}} className="anim-breathe"><BrandLogo size={56} color={C.pink} animate={false}/></View>
          {logged?<>
            <Text style={{fontSize:'16px',fontWeight:400,color:C.text,display:'block'}}>{mask(phone)}</Text>
            <View style={{marginTop:'8px',display:'inline-flex',alignItems:'center',gap:'5px',padding:'3px 12px',borderRadius:'20px',background:isPaid?`${C.pink}10`:'rgba(232,224,216,0.4)',fontSize:'11px',fontWeight:300,color:isPaid?C.pink:C.sub}}>{isPaid&&<IconDiamond size={13} color={C.pink}/>}<Text>{isPaid?'终身会员':'普通用户'}</Text></View>
            <View style={{display:'flex',justifyContent:'center',alignItems:'center',gap:'6px',marginTop:'10px'}}><View style={{width:'5px',height:'5px',borderRadius:'50%',background:freeTimes>0?C.mint:C.muted}}/><Text style={{fontSize:'12px',color:C.sub,fontWeight:300}}>{isPaid?`今日 ${freeTimes}/15 次`:`今日 ${freeTimes} 次分析`}</Text></View>
          </>:<>
            <Text style={{fontSize:'16px',fontWeight:400,color:C.text,display:'block'}}>未登录</Text>
            <View onClick={()=>Taro.navigateTo({url:'/pages/login/index'})} style={{marginTop:'12px',display:'inline-flex',padding:'10px 24px',borderRadius:LAYOUT.btnRadius,background:'linear-gradient(135deg, #f0a8b8, #e898a8)',cursor:'pointer',boxShadow:'0 4px 16px rgba(240,168,184,0.22)'}}><Text style={{color:'#fff',fontSize:'13px',fontWeight:400}}>立即登录</Text></View>
          </>}
        </View>

        {/* Membership */}
        {logged&&<View style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 18px',borderRadius:LAYOUT.cardRadius,background:isPaid?`${C.pink}08`:C.surface,border:`1px solid ${isPaid?`${C.pink}12`:C.line}`,marginBottom:LAYOUT.gap,boxShadow:'0 1px 3px rgba(0,0,0,0.03)'}}>
          <View><Text style={{fontSize:'14px',fontWeight:400,color:C.text,display:'block'}}>{isPaid?'永久会员':'免费用户'}</Text><Text style={{fontSize:'11px',color:C.sub,marginTop:'2px',display:'block',fontWeight:300}}>{isPaid?'每日15次 · 永久有效':'每日1次免费分析'}</Text></View>
          {!isPaid&&<View onClick={()=>setShowAct(true)} style={{padding:'8px 16px',borderRadius:LAYOUT.btnRadius,background:'linear-gradient(135deg, #f0a8b8, #e898a8)',cursor:'pointer',flexShrink:0,boxShadow:'0 4px 12px rgba(240,168,184,0.18)'}}><Text style={{color:'#fff',fontSize:'12px',fontWeight:400}}>9.9元 开通</Text></View>}
        </View>}

        {/* Menu */}
        <View style={{borderRadius:LAYOUT.cardRadius,border:`1px solid ${C.line}`,overflow:'hidden',background:C.surface,marginBottom:LAYOUT.gap,boxShadow:'0 1px 3px rgba(0,0,0,0.03)'}}>
          {menu.map((m,i)=>(<View key={m.label}>
            <View onClick={()=>act(m.action)} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'15px 18px',cursor:'pointer'}}><View style={{display:'flex',alignItems:'center',gap:'10px'}}><m.Icon size={20} color={C.sub}/><Text style={{fontSize:'14px',color:C.text,fontWeight:300}}>{m.label}</Text></View><IconArrowRight size={15} color={C.muted}/></View>
            {i<menu.length-1&&<View style={{height:'1px',background:C.line,margin:'0 18px'}}/>}
          </View>))}
        </View>

        {logged&&<View onClick={()=>Taro.showModal({title:'退出登录',content:'确定要退出吗？',success:r=>{if(r.confirm){logout();Taro.switchTab({url:'/pages/home/index'})}}})} style={{display:'flex',justifyContent:'center',alignItems:'center',gap:'6px',padding:'12px',cursor:'pointer'}}><IconLogout size={15} color={C.muted}/><Text style={{fontSize:'13px',color:C.sub,fontWeight:300}}>退出登录</Text></View>}

        <View style={sparkleRow}><IconSparkle size={10} color={C.pink}/><IconSparkle size={14} color={C.pink}/><IconSparkle size={8} color={C.pink}/></View>
      </View>
      <ActivationModal open={showAct} onClose={()=>setShowAct(false)}/>
    </View>
  );
}
