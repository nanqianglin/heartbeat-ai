import { useNavigate } from 'react-router-dom';
import BrandLogo from '../../components/BrandLogo';
import { IconShare } from '../../components/icons';
import { T, PageWrap } from '../../components/ui';
import { useAnalysisStore } from '../../stores/analysisStore';
import { useUserStore } from '../../stores/userStore';

const Z:Record<string,{accent:string;mood:string;quote:string}>={
  safe:{accent:T.mint,mood:'治愈·清醒',quote:'清醒，是你给自己最好的恋爱礼包'},
  low:{accent:T.mint,mood:'清醒·平稳',quote:'保持清醒，是对自己最大的温柔'},
  medium:{accent:T.gold,mood:'迷雾·诗意',quote:'每一个犹豫，都是你在保护自己的证明'},
  high:{accent:T.coral,mood:'破碎·清醒',quote:'你的每一次期待，不该变成他的画饼'},
  critical:{accent:'#a87888',mood:'破碎·清醒',quote:'清醒地离开，比盲目地爱更需要勇气'},
};

export default function PosterPage(){
  const {result}=useAnalysisStore();const {phone}=useUserStore();const nav=useNavigate();
  const mask=(p:string)=>!p||p.length<11?'亲爱的用户':p.slice(0,3)+'****'+p.slice(7);
  if(!result)return(<PageWrap noPad><div style={{height:'100%',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}><BrandLogo size={48} color={T.muted} animate={false}/><p style={{fontSize:14,color:T.sub,marginTop:16,fontWeight:300}}>暂无分析结果</p><button onClick={()=>nav(-1)} style={{marginTop:14,padding:'10px 24px',borderRadius:14,border:`1px solid ${T.muted}20`,background:'rgba(232,224,216,0.35)',color:T.text,fontSize:13,cursor:'pointer',fontFamily:'inherit'}}>返回</button></div></PageWrap>);
  const z=Z[result.riskLevel]||Z.medium;
  return(
    <PageWrap noPad>
      <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:20,padding:'24px 20px'}}>
        <div className="glass" style={{width:300,height:400,borderRadius:14,overflow:'hidden',boxShadow:'0 12px 48px rgba(200,150,160,0.12)'}}>
          <div style={{height:'100%',display:'flex',flexDirection:'column',padding:'32px 26px'}}>
            <div style={{display:'flex',justifyContent:'flex-end',marginBottom:20,opacity:0.2}}><BrandLogo size={24} color={z.accent} animate={false}/></div>
            <div style={{marginBottom:22}}><p style={{fontSize:80,fontWeight:200,color:T.text,margin:0,lineHeight:1,letterSpacing:-3}}>{result.score}</p><p style={{fontSize:11,color:T.text,margin:'4px 0 0',fontWeight:300,opacity:0.5}}>风险指数 · {z.mood}</p></div>
            {result.tags.length>0&&<div style={{display:'flex',flexWrap:'wrap',gap:5,marginBottom:22}}>{result.tags.map(t=><span key={t} style={{padding:'2px 8px',borderRadius:10,background:`${z.accent}10`,fontSize:10,color:z.accent}}>{t}</span>)}</div>}
            <div style={{flex:1}}/><div style={{borderTop:`1px solid ${z.accent}20`,paddingTop:14}}><p style={{fontSize:15,fontWeight:300,color:T.text,lineHeight:1.5,margin:0,fontStyle:'italic'}}>"{z.quote}"</p><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:10}}><span style={{fontSize:10,color:T.text,fontWeight:300,opacity:0.35}}>— {mask(phone)}</span><span style={{fontSize:9,color:T.text,fontWeight:300,opacity:0.2}}>HeartBeat AI</span></div></div>
          </div>
        </div>
        <div style={{display:'flex',gap:10,width:300}}><button onClick={()=>nav(-1)} style={{flex:1,height:44,borderRadius:14,border:`1px solid ${T.muted}20`,background:'rgba(232,224,216,0.35)',color:T.text,fontSize:13,cursor:'pointer',fontFamily:'inherit'}}>返回</button><button style={{flex:1,height:44,borderRadius:14,border:'none',background:'linear-gradient(135deg, #f0a8b8, #e898a8)',color:'#fff',fontSize:13,cursor:'pointer',fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}><IconShare s={15} c="#fff"/>保存海报</button></div>
      </div>
    </PageWrap>
  );
}
