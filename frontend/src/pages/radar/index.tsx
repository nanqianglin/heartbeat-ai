import { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { IconRadar, IconEye, IconBrand, IconSparkle } from '../../components/icons';
import AnimeBg from '../../components/AnimeBg';
import { C, SKY, GLASS_BG, GLASS_FILTER, SHADOW_PINK, LAYOUT, sparkleRow } from '../../design/tokens';
import { analyzeRadar } from '../../services/api';

const K='radar_history';
function ld(){try{return JSON.parse(Taro.getStorageSync(K)||'[]')}catch{return[]}}
function sv(i:{t:string;c:string}){const h=ld();h.unshift(i);Taro.setStorageSync(K,JSON.stringify(h.slice(0,5)))}

export default function RadarPage(){
  const [s,setS]=useState(''); const [loading,setLoading]=useState(false);
  const [result,setResult]=useState<any>(null);
  const [history,setHistory]=useState(ld()); const [last,setLast]=useState(0);

  const detect=async()=>{const t=s.trim();if(!t||t.length<5){Taro.showToast({title:'请输入至少5个字',icon:'none'});return}if(Date.now()-last<1000)return;setLast(Date.now());setLoading(true);try{const r=await analyzeRadar(t);setResult(r);sv({t:t.slice(0,40)+(t.length>40?'…':''),c:r.category});setHistory(ld())}catch{Taro.showToast({title:'检测失败',icon:'none'})}finally{setLoading(false)}};

  return(
    <View style={{display:'flex',flexDirection:'column',flex:1,background:SKY,position:'relative',overflow:'hidden'}}>
      <AnimeBg/>
      <View style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:LAYOUT.padding,maxWidth:LAYOUT.maxWidth,margin:'0 auto',width:'100%',position:'relative',zIndex:1,display:'flex',flexDirection:'column',gap:LAYOUT.gap}}>
        <View className="anim-fade-in" style={{textAlign:'center',padding:'12px 0'}}>
          <IconRadar size={40} color={C.pink}/>
          <Text style={{fontSize:'16px',fontWeight:400,color:C.text,display:'block',marginTop:'10px'}}>话术雷达</Text>
          <Text style={{fontSize:'12px',color:C.sub,display:'block',marginTop:'4px',fontWeight:300}}>输入 TA 的一句话，AI 识别隐藏的操纵话术</Text>
        </View>

        <View style={{background:GLASS_BG,backdropFilter:GLASS_FILTER,WebkitBackdropFilter:GLASS_FILTER,borderRadius:LAYOUT.cardRadius,padding:'18px',border:`1px solid ${C.pink}18`,boxShadow:SHADOW_PINK}}>
          <textarea style={{width:'100%',minHeight:'80px',fontSize:'14px',color:C.text,lineHeight:1.7,background:'transparent',border:'none',outline:'none',resize:'none',padding:0,fontFamily:'inherit',fontWeight:300}} value={s} onInput={(e:any)=>setS(e.target?.value||'')} placeholder="例如：我还没准备好谈恋爱…" maxLength={500}/>
          <View style={{marginTop:'12px'}}>
            <View onClick={detect} style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',width:'100%',height:'48px',borderRadius:LAYOUT.btnRadius,background:'linear-gradient(135deg, #f0a8b8, #e898a8)',color:'#fff',fontSize:'15px',fontWeight:400,cursor:'pointer',boxShadow:'0 4px 16px rgba(240,168,184,0.2)',letterSpacing:'1px'}}><IconEye size={17} color="#fff"/><Text style={{color:'#fff'}}>{loading?'识别中…':'识别话术'}</Text></View>
          </View>
          <Text style={{fontSize:'10px',color:C.muted,textAlign:'center',display:'block',marginTop:'10px',fontWeight:300}}>免费 · 无限使用 · 每分钟限 5 次</Text>
        </View>

        {loading&&<View className="anim-bloom" style={{display:'flex',flexDirection:'column',alignItems:'center',padding:'24px 0',gap:'12px'}}><View className="anim-breathe"><IconBrand size={36} color={C.pink}/></View><Text style={{fontSize:'12px',color:C.sub,fontWeight:300}}>AI 正在透视话术…</Text></View>}

        {result&&!loading&&<View className="anim-slide-up" style={{display:'flex',flexDirection:'column',gap:'10px'}}>
          <View style={{padding:'16px',borderRadius:'14px',background:`${C.pink}08`,border:`1px solid ${C.pink}10`}}><View style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'6px'}}><IconEye size={16} color={C.pink}/><Text style={{fontSize:'14px',fontWeight:400,color:C.pink}}>{result.category}</Text></View><Text style={{fontSize:'13px',color:C.text,lineHeight:1.6,display:'block',fontWeight:300}}>{result.explanation}</Text></View>
          <View style={{background:C.surface,borderRadius:'14px',padding:'16px',border:`1px solid ${C.line}`}}><Text style={{fontSize:'10px',fontWeight:400,color:C.muted,textTransform:'uppercase',letterSpacing:'1.5px',display:'block',marginBottom:'6px'}}>建议</Text><Text style={{fontSize:'13px',color:C.text,lineHeight:1.6,display:'block',fontWeight:300}}>{result.advice}</Text></View>
        </View>}

        {history.length>0&&<View style={{paddingBottom:'8px'}}>
          <View style={{display:'flex',justifyContent:'space-between',marginBottom:'8px'}}><Text style={{fontSize:'10px',fontWeight:400,color:C.muted,textTransform:'uppercase',letterSpacing:'1.5px'}}>最近检测</Text><View onClick={()=>{Taro.removeStorageSync(K);setHistory([])}}><Text style={{fontSize:'11px',color:C.muted,fontWeight:300}}>清空</Text></View></View>
          {history.map((h:any,i:number)=><View key={i} style={{display:'flex',justifyContent:'space-between',padding:'11px 14px',background:C.surface,borderRadius:'10px',marginBottom:'6px',border:`1px solid ${C.line}`}}><Text style={{fontSize:'13px',color:C.text,flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',marginRight:'12px',fontWeight:300}}>{h.t||h.text}</Text><Text style={{fontSize:'11px',color:C.sub,flexShrink:0,fontWeight:300}}>{h.c||h.category}</Text></View>)}
        </View>}

        <View style={sparkleRow}><IconSparkle size={10} color={C.pink}/><IconSparkle size={14} color={C.pink}/><IconSparkle size={8} color={C.pink}/></View>
      </View>
    </View>
  );
}
