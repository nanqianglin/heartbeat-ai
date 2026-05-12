import { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { IconQuiz, IconRefresh, IconShare, IconSparkle } from '../../components/icons';
import AnimeBg from '../../components/AnimeBg';
import { C, SKY, GLASS_BG, GLASS_FILTER, SHADOW_PINK, LAYOUT, sparkleRow } from '../../design/tokens';
import { questions, calculateResult } from '../../constants/quiz';

const bc=['#f0a8b8','#d8a0c0','#8cc8a8'];

export default function QuizPage(){
  const [cur,setCur]=useState(0); const [ans,setAns]=useState<Record<number,number>>({});
  const [result,setResult]=useState<ReturnType<typeof calculateResult>|null>(null);
  const [sel,setSel]=useState<number|null>(null); const [fade,setFade]=useState(false);
  const q=questions[cur];
  const pick=(i:number)=>{setSel(i);setAns(p=>({...p,[q.id]:i}))};
  const next=()=>{if(sel===null)return;setFade(true);setTimeout(()=>{if(cur<questions.length-1){setCur(cur+1);setSel(ans[questions[cur+1].id]??null)}else{setResult(calculateResult(ans))}setFade(false)},200)};

  if(result)return(
    <View style={{display:'flex',flexDirection:'column',flex:1,background:SKY,position:'relative',overflow:'hidden'}}>
      <AnimeBg/>
      <View style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:LAYOUT.padding,maxWidth:LAYOUT.maxWidth,margin:'0 auto',width:'100%',position:'relative',zIndex:1,display:'flex',flexDirection:'column',gap:LAYOUT.gap}}>
        <View className="anim-bloom" style={{background:GLASS_BG,backdropFilter:GLASS_FILTER,WebkitBackdropFilter:GLASS_FILTER,borderRadius:LAYOUT.cardRadius,padding:'28px 20px',border:`1px solid ${C.pink}18`,boxShadow:SHADOW_PINK,textAlign:'center'}}>
          <Text style={{fontSize:'44px',display:'block',marginBottom:'8px'}}>{result.emoji}</Text>
          <Text style={{fontSize:'18px',fontWeight:400,color:C.text,display:'block',letterSpacing:'0.5px'}}>{result.level}</Text>
          <Text style={{fontSize:'12px',color:C.sub,display:'block',marginTop:'4px',fontWeight:300}}>综合评分 {result.totalScore}/{result.maxScore}</Text>
        </View>
        <View style={{background:C.surface,borderRadius:'16px',padding:'20px',border:`1px solid ${C.line}`}}>
          <Text style={{fontSize:'10px',fontWeight:400,color:C.muted,textTransform:'uppercase',letterSpacing:'1.5px',display:'block',marginBottom:'14px'}}>维度分析</Text>
          {Object.entries(result.dimensions).map(([k,d],i)=>(<View key={k} style={{marginBottom:i<2?'14px':'0'}}>
            <View style={{display:'flex',justifyContent:'space-between',marginBottom:'6px'}}><View style={{display:'flex',alignItems:'center',gap:'6px'}}><Text style={{fontSize:'14px'}}>{d.icon}</Text><Text style={{fontSize:'12px',color:C.text,fontWeight:300}}>{d.label}</Text></View><Text style={{fontSize:'11px',color:C.sub,fontWeight:300}}>{d.score}/5</Text></View>
            <View style={{height:'4px',borderRadius:'2px',background:'rgba(232,224,216,0.5)',overflow:'hidden'}}><View style={{height:'100%',borderRadius:'2px',width:`${(d.score/5)*100}%`,background:bc[i],transition:'width .8s ease'}}/></View>
          </View>))}
        </View>
        <View style={{padding:'16px',borderRadius:'14px',background:`${C.pink}08`,border:`1px solid ${C.pink}10`}}><Text style={{fontSize:'13px',color:C.text,lineHeight:1.7,display:'block',fontWeight:300}}>{result.description}</Text></View>
        <View style={{display:'flex',gap:'10px',paddingBottom:'8px'}}>
          <View onClick={()=>{setResult(null);setCur(0);setAns({});setSel(null)}} style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:'6px',height:'46px',borderRadius:LAYOUT.btnRadius,background:'rgba(232,224,216,0.35)',fontSize:'13px',fontWeight:300,color:C.text,cursor:'pointer',border:`1px solid ${C.line}`}}><IconRefresh size={15} color={C.text}/><Text>重新测试</Text></View>
          <View onClick={()=>Taro.navigateTo({url:'/pages/poster/index'})} style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:'6px',height:'46px',borderRadius:LAYOUT.btnRadius,background:'linear-gradient(135deg, #f0a8b8, #e898a8)',fontSize:'13px',fontWeight:300,cursor:'pointer',boxShadow:'0 4px 12px rgba(240,168,184,0.18)'}}><IconShare size={15} color="#fff"/><Text style={{color:'#fff'}}>生成海报</Text></View>
        </View>
        <View style={sparkleRow}><IconSparkle size={10} color={C.pink}/><IconSparkle size={14} color={C.pink}/><IconSparkle size={8} color={C.pink}/></View>
      </View>
    </View>
  );

  return(
    <View style={{display:'flex',flexDirection:'column',flex:1,background:SKY,position:'relative',overflow:'hidden'}}>
      <AnimeBg/>
      <View style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:LAYOUT.padding,maxWidth:LAYOUT.maxWidth,margin:'0 auto',width:'100%',position:'relative',zIndex:1,display:'flex',flexDirection:'column',gap:LAYOUT.gap}}>
        {/* Hero */}
        <View className="anim-fade-in" style={{textAlign:'center',padding:'12px 0'}}>
          <IconQuiz size={40} color={C.pink}/>
          <Text style={{fontSize:'16px',fontWeight:400,color:C.text,display:'block',marginTop:'10px'}}>恋爱人格实验室</Text>
          <Text style={{fontSize:'12px',color:C.sub,display:'block',marginTop:'4px',fontWeight:300}}>5 道趣味测试题，发现你的恋爱人格画像</Text>
        </View>

        {/* Progress */}
        <View>
          <View style={{display:'flex',gap:'4px'}}>{Array.from({length:questions.length}).map((_,i)=><View key={i} style={{flex:1,height:'2px',borderRadius:'1px',background:i<=cur?C.pink:C.line,boxShadow:i<=cur?'0 0 4px rgba(240,168,184,0.3)':'none',transition:'all .4s ease'}}/>)}</View>
          <Text style={{fontSize:'11px',color:C.sub,textAlign:'center',display:'block',marginTop:'8px',fontWeight:300}}>{cur+1}/{questions.length}</Text>
        </View>
        <View style={{opacity:fade?0:1,transition:'opacity .2s'}}>
          <View style={{background:GLASS_BG,backdropFilter:GLASS_FILTER,WebkitBackdropFilter:GLASS_FILTER,borderRadius:LAYOUT.cardRadius,padding:'22px',border:`1px solid ${C.pink}18`,boxShadow:SHADOW_PINK}}>
            <Text style={{fontSize:'16px',fontWeight:400,color:C.text,display:'block',marginBottom:'20px',lineHeight:1.5}}>{q.text}</Text>
            {q.options.map((o,i)=>{const isS=sel===i;return(<View key={i} onClick={()=>pick(i)} style={{display:'flex',alignItems:'center',gap:'10px',padding:'13px',borderRadius:'14px',marginBottom:i<q.options.length-1?'8px':'0',border:`1.5px solid ${isS?C.pink:C.line}`,background:isS?`${C.pink}06`:'#fefaf6',cursor:'pointer',transition:'all .2s'}}>
              <View style={{width:'25px',height:'25px',borderRadius:'50%',background:isS?C.pink:'rgba(232,224,216,0.5)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'11px',fontWeight:400,flexShrink:0}}><Text style={{color:isS?'#fff':C.sub}}>{String.fromCharCode(65+i)}</Text></View>
              <Text style={{fontSize:'14px',color:C.text,lineHeight:1.45,flex:1,fontWeight:300}}>{o.emoji} {o.text}</Text>
            </View>)})}
          </View>
        </View>
        <View onClick={sel!==null?next:undefined} style={{display:'flex',alignItems:'center',justifyContent:'center',width:'100%',height:'48px',borderRadius:LAYOUT.btnRadius,background:sel!==null?'linear-gradient(135deg, #f0a8b8, #e898a8)':C.line,fontSize:'14px',fontWeight:400,color:sel!==null?'#fff':C.muted,cursor:sel!==null?'pointer':'default',boxShadow:sel!==null?'0 4px 16px rgba(240,168,184,0.2)':'none',letterSpacing:'1px'}}>
          <Text style={{color:sel!==null?'#fff':C.muted}}>{cur<questions.length-1?'下一题':'查看结果'}</Text>
        </View>
        <View style={sparkleRow}><IconSparkle size={10} color={C.pink}/><IconSparkle size={14} color={C.pink}/><IconSparkle size={8} color={C.pink}/></View>
      </View>
    </View>
  );
}
