import { View, Text } from '@tarojs/components';

const sections=[{t:'1. 信息收集',b:'我们仅收集您的手机号码用于账号标识。我们不会收集您的地理位置、通讯录或其他个人信息。'},{t:'2. 聊天记录处理',b:'您提交的聊天记录仅用于 AI 分析，分析完成后不会在服务器端存储。所有分析请求在处理完毕后立即丢弃原始文本数据。'},{t:'3. 数据安全',b:'您的账号信息采用加密传输和存储。我们不会将您的个人信息分享给任何第三方。'},{t:'4. 用户权利',b:'您可以随时在个人中心退出登录以清除本地数据。如需完全删除账号信息，请联系客服处理。'},{t:'5. 联系方式',b:'如有任何隐私相关问题，请通过小红书店铺客服联系我们。'}];

export default function PrivacyPage(){
  return(
    <View style={{display:'flex',flexDirection:'column',flex:1}}>
      <View style={{flex:1,overflowY:'auto',padding:'20px',maxWidth:'480px',margin:'0 auto',width:'100%'}}>
        <View style={{background:'var(--c-surface)',borderRadius:'var(--radius-lg)',padding:'24px',border:'1px solid var(--c-border)',boxShadow:'var(--shadow-xs)'}}>
          <Text style={{fontSize:'20px',fontWeight:600,color:'var(--c-text)',display:'block',marginBottom:'20px'}}>隐私政策</Text>
          {sections.map(s=>(<View key={s.t} style={{marginBottom:'16px'}}><Text style={{fontSize:'14px',fontWeight:500,color:'var(--c-text)',display:'block',marginBottom:'4px'}}>{s.t}</Text><Text style={{fontSize:'14px',color:'var(--c-text-sub)',lineHeight:1.7,display:'block'}}>{s.b}</Text></View>))}
          <Text style={{fontSize:'11px',color:'var(--c-text-muted)',display:'block'}}>更新日期：2026年5月10日</Text>
        </View>
      </View>
    </View>
  );
}
