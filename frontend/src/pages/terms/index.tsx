import { View, Text } from '@tarojs/components';

const sections=[{t:'1. 服务说明',b:'HeartBeat AI 是一款恋爱关系风险评估工具，通过 AI 分析用户提供的聊天记录，提供参考性建议。分析结果仅供参考，不构成专业的心理咨询或法律建议。'},{t:'2. 使用规则',b:'用户应合法使用本产品。免费用户每日可使用 1 次 AI 聊天分析，付费用户每日可使用 15 次。话术雷达功能对所有用户免费开放。'},{t:'3. 付费服务',b:'永久会员价格为 9.9 元，通过激活码方式开通。激活码一经使用不予退款。本产品保留调整服务价格和次数的权利。'},{t:'4. 免责声明',b:'AI 分析结果基于算法模型生成，可能存在偏差。用户应结合自身判断做出决策。本产品不对分析结果引发的任何后果承担责任。'},{t:'5. 协议变更',b:'本协议可能适时更新，更新后的协议将在产品内公布。继续使用本产品即表示同意更新后的协议。'}];

export default function TermsPage(){
  return(
    <View style={{display:'flex',flexDirection:'column',flex:1}}>
      <View style={{flex:1,overflowY:'auto',padding:'20px',maxWidth:'480px',margin:'0 auto',width:'100%'}}>
        <View style={{background:'var(--c-surface)',borderRadius:'var(--radius-lg)',padding:'24px',border:'1px solid var(--c-border)',boxShadow:'var(--shadow-xs)'}}>
          <Text style={{fontSize:'20px',fontWeight:600,color:'var(--c-text)',display:'block',marginBottom:'20px'}}>用户协议</Text>
          {sections.map(s=>(<View key={s.t} style={{marginBottom:'16px'}}><Text style={{fontSize:'14px',fontWeight:500,color:'var(--c-text)',display:'block',marginBottom:'4px'}}>{s.t}</Text><Text style={{fontSize:'14px',color:'var(--c-text-sub)',lineHeight:1.7,display:'block'}}>{s.b}</Text></View>))}
          <Text style={{fontSize:'11px',color:'var(--c-text-muted)',display:'block'}}>更新日期：2026年5月10日</Text>
        </View>
      </View>
    </View>
  );
}
