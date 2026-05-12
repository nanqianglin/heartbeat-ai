import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { IconBrand, IconShare, IconSparkle } from '../../components/icons';
import AnimeBg from '../../components/AnimeBg';
import { C, SKY, GLASS_BG, GLASS_FILTER, SHADOW_PINK, LAYOUT, sparkleRow } from '../../design/tokens';
import { useAnalysisStore } from '../../stores/analysisStore';
import { useUserStore } from '../../stores/userStore';
import { isWeapp } from '../../utils/env';

const Z:Record<string,{accent:string;accentBg:string;mood:string;quote:string}> = {
  safe:{accent:C.mint,accentBg:'rgba(140,200,168,0.06)',mood:'治愈 · 清醒',quote:'清醒，是你给自己最好的恋爱礼包'},
  low:{accent:C.mint,accentBg:'rgba(140,200,168,0.06)',mood:'清醒 · 平稳',quote:'保持清醒，是对自己最大的温柔'},
  medium:{accent:C.gold,accentBg:'rgba(232,200,120,0.06)',mood:'迷雾 · 诗意',quote:'每一个犹豫，都是你在保护自己的证明'},
  high:{accent:C.coral,accentBg:'rgba(232,152,122,0.06)',mood:'破碎 · 清醒',quote:'你的每一次期待，不该变成他的画饼'},
  critical:{accent:'#a87888',accentBg:'rgba(168,120,136,0.06)',mood:'破碎 · 清醒',quote:'清醒地离开，比盲目地爱更需要勇气'},
};

export default function PosterPage(){
  const {result}=useAnalysisStore(); const {phone}=useUserStore();
  const mask=(p:string)=>!p||p.length<11?'亲爱的用户':p.slice(0,3)+'****'+p.slice(7);

  if(!result)return(
    <View style={{display:'flex',flexDirection:'column',flex:1,background:SKY,position:'relative',overflow:'hidden'}}>
      <AnimeBg/>
      <View style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',position:'relative',zIndex:1}}>
        <IconBrand size={48} color={C.muted}/>
        <Text style={{fontSize:'14px',color:C.sub,display:'block',marginTop:'16px',fontWeight:300}}>暂无分析结果</Text>
        <View onClick={()=>Taro.navigateBack()} style={{marginTop:'14px',padding:'10px 24px',borderRadius:LAYOUT.btnRadius,background:'rgba(232,224,216,0.35)',fontSize:'13px',color:C.text,cursor:'pointer',fontWeight:300}}><Text>返回分析</Text></View>
      </View>
    </View>
  );

  const r=result; const z=Z[r.riskLevel]||Z.medium;

  return(
    <View style={{display:'flex',flexDirection:'column',flex:1,background:SKY,position:'relative',overflow:'hidden'}}>
      <AnimeBg/>
      <View style={{flex:1,overflowY:'auto',WebkitOverflowScrolling:'touch',padding:'24px 20px',display:'flex',flexDirection:'column',alignItems:'center',gap:'20px',position:'relative',zIndex:1}}>
        {/* 3:4 Poster */}
        <View style={{width:'300px',height:'400px',background:GLASS_BG,backdropFilter:GLASS_FILTER,WebkitBackdropFilter:GLASS_FILTER,borderRadius:'14px',overflow:'hidden',boxShadow:'0 12px 48px rgba(200,150,160,0.12)',border:`1px solid ${C.pink}18`,display:'flex',flexDirection:'column'}}>
          <View style={{flex:1,display:'flex',flexDirection:'column',padding:'32px 26px'}}>
            <View style={{display:'flex',justifyContent:'flex-end',marginBottom:'20px',opacity:0.2}}><IconBrand size={24} color={z.accent}/></View>
            <View style={{marginBottom:'22px'}}>
              <Text style={{fontSize:'80px',fontWeight:200,color:C.text,display:'block',lineHeight:1,letterSpacing:'-3px'}}>{r.score}</Text>
              <Text style={{fontSize:'11px',color:C.text,display:'block',marginTop:'4px',fontWeight:300,opacity:0.5}}>风险指数 · {z.mood}</Text>
            </View>
            {r.tags.length>0&&<View style={{display:'flex',flexWrap:'wrap',gap:'5px',marginBottom:'22px'}}>{r.tags.map(t=><View key={t} style={{padding:'2px 8px',borderRadius:'10px',background:z.accentBg,fontSize:'10px',color:z.accent,fontWeight:300}}>{t}</View>)}</View>}
            <View style={{flex:1}}/>
            <View style={{borderTop:`1px solid ${z.accent}20`,paddingTop:'14px'}}>
              <Text style={{fontSize:'15px',fontWeight:300,color:C.text,lineHeight:1.5,display:'block',fontStyle:'italic'}}>"{z.quote}"</Text>
              <View style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'10px'}}><Text style={{fontSize:'10px',color:C.text,fontWeight:300,opacity:0.35}}>— {mask(phone)}</Text><Text style={{fontSize:'9px',color:C.text,fontWeight:300,opacity:0.2}}>HeartBeat AI</Text></View>
            </View>
          </View>
        </View>

        <View style={{display:'flex',gap:'10px',width:'300px'}}>
          <View onClick={()=>Taro.navigateBack()} style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',height:'44px',borderRadius:LAYOUT.btnRadius,background:'rgba(232,224,216,0.35)',fontSize:'13px',fontWeight:300,color:C.text,cursor:'pointer',border:`1px solid ${C.line}`}}><Text>返回</Text></View>
          <View onClick={()=>Taro.showToast({title:isWeapp?'请截图保存':'请长按图片保存',icon:'none'})} style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:'6px',height:'44px',borderRadius:LAYOUT.btnRadius,background:'linear-gradient(135deg, #f0a8b8, #e898a8)',fontSize:'13px',fontWeight:300,cursor:'pointer',boxShadow:'0 4px 12px rgba(240,168,184,0.18)'}}><IconShare size={15} color="#fff"/><Text style={{color:'#fff'}}>{isWeapp?'截图保存':'保存海报'}</Text></View>
        </View>
        <View style={sparkleRow}><IconSparkle size={10} color={C.pink}/><IconSparkle size={14} color={C.pink}/></View>
      </View>
    </View>
  );
}
