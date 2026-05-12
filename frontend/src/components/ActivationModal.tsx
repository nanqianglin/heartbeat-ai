import { useState } from 'react';
import { View, Text, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { activateLicense } from '../services/api';
import { useUserStore } from '../stores/userStore';
import { C, LAYOUT } from '../design/tokens';

export default function ActivationModal({open,onClose}:{open:boolean;onClose:()=>void}){
  const [code,setCode]=useState(''); const [loading,setLoading]=useState(false); const [error,setError]=useState('');
  if(!open)return null;

  const handle=async()=>{if(!code.trim()){setError('请输入激活码');return}setLoading(true);setError('');try{await activateLicense(code.trim().toUpperCase());useUserStore.getState().setPaid(true);Taro.showToast({title:'激活成功！',icon:'success'});setCode('');onClose()}catch(e:any){setError(e.message||'激活失败')}finally{setLoading(false)}};

  return(
    <View style={{position:'fixed',inset:0,zIndex:100,display:'flex',alignItems:'flex-end',justifyContent:'center'}}>
      <View onClick={onClose} style={{position:'absolute',inset:0,background:'rgba(60,50,45,0.2)',backdropFilter:'blur(4px)',WebkitBackdropFilter:'blur(4px)'}} className="anim-fade-in"/>
      <View className="anim-slide-up" style={{position:'relative',width:'100%',maxWidth:'420px',background:'rgba(255,255,255,0.92)',backdropFilter:'blur(20px)',WebkitBackdropFilter:'blur(20px)',borderRadius:'20px 20px 0 0',padding:'24px 22px 28px',boxShadow:'0 -4px 24px rgba(0,0,0,0.04)',border:'1px solid rgba(240,168,184,0.08)'}}>
        <View style={{display:'flex',justifyContent:'center',marginBottom:'14px'}}><View style={{width:'32px',height:'3px',borderRadius:'2px',background:C.line}}/></View>
        <View style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'18px'}}>
          <Text style={{fontSize:'16px',fontWeight:400,color:C.text}}>开通永久会员</Text>
          <View onClick={onClose} style={{width:'28px',height:'28px',borderRadius:'50%',background:'rgba(232,224,216,0.4)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Text style={{fontSize:'13px',color:C.sub}}>✕</Text></View>
        </View>

        <View style={{background:'rgba(240,168,184,0.06)',borderRadius:'14px',padding:'14px',marginBottom:'16px',border:'1px solid rgba(240,168,184,0.08)'}}>
          <View style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px'}}><Text style={{fontSize:'15px'}}>💎</Text><Text style={{fontSize:'13px',fontWeight:400,color:C.pink}}>9.9 元 · 永久解锁</Text></View>
          <Text style={{fontSize:'12px',color:C.sub,lineHeight:1.5,display:'block',fontWeight:300}}>每日 15 次 AI 分析 + 终身有效 · 守护你的恋爱脑</Text>
        </View>

        <View style={{marginBottom:'16px'}}>
          <Text style={{fontSize:'11px',fontWeight:400,color:C.sub,display:'block',marginBottom:'6px'}}>激活码</Text>
          <View style={{display:'flex',borderRadius:'14px',overflow:'hidden',border:`1px solid ${error?'#e89898':C.line}`,background:error?'#fefbfb':C.bg}}>
            <Input style={{flex:1,height:'46px',padding:'0 14px',fontSize:'15px',color:C.text,background:'transparent'}} value={code} onInput={e=>{setCode(e.detail.value);setError('')}} placeholder="HB-XXXX-XXXX" maxlength={20}/>
          </View>
          {!!error&&<Text style={{fontSize:'10px',color:'#e89898',display:'block',marginTop:'4px'}}>{error}</Text>}
        </View>

        <Text style={{fontSize:'11px',color:C.pink,textAlign:'center',display:'block',marginBottom:'16px',cursor:'pointer',fontWeight:300}} onClick={()=>{Taro.setClipboardData({data:'https://www.xiaohongshu.com/store/xxx'});Taro.showToast({title:'店铺链接已复制',icon:'success'})}}>如何获取激活码？</Text>

        <View onClick={handle} style={{display:'flex',alignItems:'center',justifyContent:'center',width:'100%',height:'46px',borderRadius:'14px',background:'linear-gradient(135deg, #f0a8b8, #e898a8)',fontSize:'14px',fontWeight:300,cursor:'pointer',opacity:loading?0.7:1,boxShadow:'0 4px 16px rgba(240,168,184,0.22)'}}>
          <Text style={{color:'#fff'}}>{loading?'激活中…':'立即激活'}</Text>
        </View>
      </View>
    </View>
  );
}
