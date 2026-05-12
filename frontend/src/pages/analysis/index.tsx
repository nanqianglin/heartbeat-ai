import { useState, useEffect } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { IconBrand, IconAnalysis, IconEye, IconRefresh, IconShare, IconSparkle } from '../../components/icons';
import ActivationModal from '../../components/ActivationModal';
import LoadingRitual from '../../components/LoadingRitual';
import AnimeBg from '../../components/AnimeBg';
import { C, SKY, GLASS_BG, GLASS_FILTER, SHADOW_PINK, LAYOUT, sparkleRow } from '../../design/tokens';
import { useAuthGuard } from '../../hooks/useAuth';
import { useUserStore } from '../../stores/userStore';
import { useAnalysisStore } from '../../stores/analysisStore';
import { analyzeChat, getUserInfo } from '../../services/api';

const MAX=2000;
const Z={safe:{accent:C.mint,label:'平稳治愈',title:'你的关系看起来比较健康'},low:{accent:C.mint,label:'整体安全',title:'保持清醒的观察'},medium:{accent:C.gold,label:'迷雾诗意',title:'有些信号值得你留意'},high:{accent:C.coral,label:'破碎清醒',title:'这段关系存在危险信号'},critical:{accent:'#a87888',label:'破碎清醒',title:'请优先保护自己的感受'}};

export default function AnalysisPage(){
  const {isLoggedIn,requireAuth}=useAuthGuard(); const {freeTimes,isPaid}=useUserStore();
  const {result,isLoading,setResult,setLoading,clearResult}=useAnalysisStore();
  const [text,setText]=useState(''); const [showAct,setShowAct]=useState(false);
  useEffect(()=>{if(isLoggedIn)getUserInfo().then(i=>useUserStore.getState().updateQuota(i.freeTimes,i.isPaid,i.maxDaily)).catch(()=>{});},[isLoggedIn]);
  const over=text.length>MAX; const can=text.trim().length>=10&&!over&&!isLoading;

  const analyze=async()=>{if(!requireAuth())return;if(!isPaid&&freeTimes<=0){setShowAct(true);return}if(text.trim().length<10){Taro.showToast({title:'请至少输入10个字',icon:'none'});return}setLoading(true);try{const r=await analyzeChat(text.trim());setResult(r);useUserStore.getState().decrementFreeTimes()}catch(e:any){if(e.message?.includes('次数已用完')){if(!isPaid)setShowAct(true);else Taro.showToast({title:'今日次数已用完',icon:'none'})}}};

  /* ---- RESULT ---- */
  if(result){
    const z=Z[result.riskLevel]||Z.medium;
    return(
      <View style={{display:'flex',flexDirection:'column',flex:1,background:SKY,position:'relative',overflow:'hidden'}}>
        <AnimeBg/>
        <View style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:LAYOUT.padding,maxWidth:LAYOUT.maxWidth,margin:'0 auto',width:'100%',position:'relative',zIndex:1,display:'flex',flexDirection:'column',gap:LAYOUT.gap}}>
          <View className="anim-bloom" style={{textAlign:'center',paddingTop:'8px'}}>
            <IconEye size={32} color={z.accent}/>
            <Text style={{fontSize:'12px',fontWeight:300,color:z.accent,display:'block',marginTop:'8px',letterSpacing:'2px'}}>{z.label}</Text>
          </View>

          <View style={{background:GLASS_BG,backdropFilter:GLASS_FILTER,WebkitBackdropFilter:GLASS_FILTER,borderRadius:LAYOUT.cardRadius,padding:'30px 20px',border:`1px solid ${C.pink}18`,boxShadow:SHADOW_PINK,textAlign:'center'}}>
            <Text style={{fontSize:'68px',fontWeight:200,color:C.text,display:'block',lineHeight:1,letterSpacing:'-2px'}}>{result.score}</Text>
            <Text style={{fontSize:'12px',color:C.sub,display:'block',marginTop:'6px',fontWeight:300}}>风险指数</Text>
            <View style={{display:'inline-block',marginTop:'10px',padding:'4px 16px',borderRadius:'20px',background:`${z.accent}10`,color:z.accent,fontSize:'12px',fontWeight:400}}>{z.title}</View>
            {result.tags.length>0&&<View style={{display:'flex',flexWrap:'wrap',gap:'6px',justifyContent:'center',marginTop:'14px'}}>{result.tags.map(t=><View key={t} style={{padding:'4px 12px',borderRadius:'20px',background:'rgba(232,224,216,0.4)',fontSize:'11px',color:C.sub,fontWeight:300}}>{t}</View>)}</View>}
          </View>

          <View style={{padding:'18px',borderRadius:'16px',background:GLASS_BG,backdropFilter:GLASS_FILTER,WebkitBackdropFilter:GLASS_FILTER,border:'1px solid rgba(255,255,255,0.3)'}}>
            <Text style={{fontSize:'10px',fontWeight:400,color:C.muted,textTransform:'uppercase',letterSpacing:'1.5px',display:'block',marginBottom:'10px'}}>AI 洞察</Text>
            <Text style={{fontSize:'14px',color:C.text,lineHeight:1.8,display:'block',fontWeight:300}}>{result.analysis}</Text>
          </View>

          <View style={{padding:'18px',borderRadius:'16px',background:`${z.accent}08`,border:`1px solid ${z.accent}18`}}>
            <Text style={{fontSize:'10px',fontWeight:400,color:z.accent,textTransform:'uppercase',letterSpacing:'1.5px',display:'block',marginBottom:'10px'}}>疗愈建议</Text>
            <Text style={{fontSize:'14px',color:C.text,lineHeight:1.8,display:'block',fontWeight:300}}>{result.suggestion}</Text>
          </View>

          <View style={{display:'flex',gap:'10px',paddingBottom:'8px'}}>
            <View onClick={clearResult} style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:'6px',height:'46px',borderRadius:LAYOUT.btnRadius,background:'rgba(232,224,216,0.35)',fontSize:'13px',fontWeight:300,color:C.text,cursor:'pointer',border:`1px solid ${C.line}`}}><IconRefresh size={16} color={C.text}/><Text>重新分析</Text></View>
            <View onClick={()=>Taro.navigateTo({url:'/pages/poster/index'})} style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:'6px',height:'46px',borderRadius:LAYOUT.btnRadius,background:'linear-gradient(135deg, #f0a8b8, #e898a8)',fontSize:'13px',fontWeight:300,cursor:'pointer',boxShadow:'0 4px 12px rgba(240,168,184,0.18)'}}><IconShare size={16} color="#fff"/><Text style={{color:'#fff'}}>生成海报</Text></View>
          </View>

          <View style={{display:'flex',justifyContent:'center',opacity:0.12,paddingTop:'4px'}}><IconBrand size={28} color={z.accent}/></View>
        </View>
      </View>
    );
  }

  /* ---- INPUT ---- */
  return(
    <View style={{display:'flex',flexDirection:'column',flex:1,background:SKY,position:'relative',overflow:'hidden'}}>
      <AnimeBg/>
      <View style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:LAYOUT.padding,maxWidth:LAYOUT.maxWidth,margin:'0 auto',width:'100%',position:'relative',zIndex:1,display:'flex',flexDirection:'column',gap:LAYOUT.gap}}>
        {/* Hero */}
        <View className="anim-fade-in" style={{textAlign:'center',padding:'12px 0'}}>
          <IconAnalysis size={40} color={C.pink}/>
          <Text style={{fontSize:'16px',fontWeight:400,color:C.text,display:'block',marginTop:'10px'}}>AI 聊天分析</Text>
          <Text style={{fontSize:'12px',color:C.sub,display:'block',marginTop:'4px',fontWeight:300}}>粘贴聊天记录，AI 以"清醒之眸"识别危险信号</Text>
        </View>

        {/* Textarea */}
        <View className="anim-fade-in" style={{background:GLASS_BG,backdropFilter:GLASS_FILTER,WebkitBackdropFilter:GLASS_FILTER,borderRadius:LAYOUT.cardRadius,padding:'20px',border:`1px solid ${C.pink}18`,boxShadow:SHADOW_PINK}}>
          <textarea style={{width:'100%',minHeight:'220px',fontSize:'15px',color:C.text,lineHeight:1.8,background:'transparent',border:'none',outline:'none',resize:'none',padding:0,fontFamily:'inherit',fontWeight:300}} value={text} onInput={(e:any)=>setText(e.target?.value||'')} placeholder="粘贴你们的聊天记录，一句一条消息…" maxLength={MAX+50}/>
          <View style={{display:'flex',justifyContent:'space-between',marginTop:'14px',paddingTop:'14px',borderTop:`1px solid ${C.line}`}}>
            <View style={{display:'flex',alignItems:'center',gap:'6px'}}><View style={{width:'5px',height:'5px',borderRadius:'50%',background:over?C.err:text.length>MAX*0.85?C.gold:C.mint}}/><Text style={{fontSize:'12px',color:over?C.err:C.sub,fontWeight:300}}>{text.length}/{MAX}</Text></View>
            {text.length>0&&<View onClick={()=>setText('')}><Text style={{fontSize:'12px',color:C.sub,fontWeight:300}}>清空</Text></View>}
          </View>
        </View>

        <View style={{display:'flex',justifyContent:'space-between',padding:'0 2px'}}>
          <View style={{display:'flex',alignItems:'center',gap:'6px'}}><View style={{width:'5px',height:'5px',borderRadius:'50%',background:freeTimes>0?C.mint:C.muted}}/><Text style={{fontSize:'12px',color:C.sub,fontWeight:300}}>{isPaid?`剩余 ${freeTimes} 次`:`剩余 ${freeTimes} 次（每日1次）`}</Text></View>
          {!isPaid&&<View onClick={()=>setShowAct(true)}><Text style={{fontSize:'12px',color:C.pink,fontWeight:400}}>9.9元解锁 →</Text></View>}
        </View>

        <View onClick={can?analyze:undefined} style={{
          display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',
          width:'100%',height:'48px',borderRadius:LAYOUT.btnRadius,
          background:can?'linear-gradient(135deg, #f0a8b8, #e898a8)':C.line,
          fontSize:'15px',fontWeight:400,color:can?'#fff':C.muted,
          cursor:can?'pointer':'default',letterSpacing:'1.5px',
          boxShadow:can?'0 4px 20px rgba(240,168,184,0.22)':'none',opacity:isLoading?0.7:1,
        }}>
          {isLoading&&<View style={{width:'16px',height:'16px',border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',marginRight:'6px',animation:'spin .7s linear infinite'}}/>}
          <IconEye size={18} color={can?'#fff':C.muted}/>
          <Text style={{color:can?'#fff':C.muted}}>{isLoading?'洞察中…':'开始分析'}</Text>
        </View>

        {isLoading&&<LoadingRitual color={C.pink}/>}
      </View>
      <ActivationModal open={showAct} onClose={()=>setShowAct(false)}/>
    </View>
  );
}
