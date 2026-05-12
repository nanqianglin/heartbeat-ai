import { AnalysisResponse, RadarResponse } from '../types';

/* ── Counter Arguments for Radar ── */
const COUNTERS: Record<string, { style: string; text: string }[]> = {
  '画饼型': [
    { style:'绿茶粉碎机', text:'哇，你画饼的技术比米其林大厨还厉害呢，什么时候让我尝尝真的呀？' },
    { style:'废话文学大师', text:'你说得很有道理，但我听君一席话，如听一席话。' },
    { style:'逻辑降维打击', text:'等你有钱了再说吧，我比较关心下周二的晚饭你怎么安排。' },
  ],
  '卖惨型': [
    { style:'绿茶粉碎机', text:'你的故事很感人，但我的同情心余额不足，请充值后再聊。' },
    { style:'废话文学大师', text:'每个人都有自己的故事，但故事不是免责金牌哦。' },
    { style:'逻辑降维打击', text:'你受伤的是过去，我关心的是现在。请回答我的问题。' },
  ],
  '模糊关系型': [
    { style:'绿茶粉碎机', text:'哦？原来"只是朋友"就可以深夜聊天、单独吃饭、互道晚安呀，长见识了～' },
    { style:'废话文学大师', text:'你说得对，但我说得也不对，所以我们到底是什么关系呢？' },
    { style:'逻辑降维打击', text:'请用"是"或"不是"回答：我们现在是排他的恋爱关系吗？' },
  ],
  '忽冷忽热型': [
    { style:'绿茶粉碎机', text:'你是空调吗？冷暖自知，但我需要恒温哦。' },
    { style:'废话文学大师', text:'你的出现如春风拂面，你的消失如秋风扫落叶，而我需要的是四季如春。' },
    { style:'逻辑降维打击', text:'我需要的是稳定的沟通频率。如果你做不到，请告诉我，我好调整期待。' },
  ],
  '责任回避型': [
    { style:'绿茶粉碎机', text:'原来"你想多了"是万能的，下次我也要用呢～' },
    { style:'废话文学大师', text:'我没想多，我只是把你做的事情说了一遍，仅此而已。' },
    { style:'逻辑降维打击', text:'我的感受是真实的。如果你无法共情，我们至少可以讨论事实。' },
  ],
  '情感勒索型': [
    { style:'绿茶粉碎机', text:'哇，付出就要有回报，那你是不是先把之前的账结一下？' },
    { style:'废话文学大师', text:'你说得很感人，但感情不是买卖，付出不能折算。' },
    { style:'逻辑降维打击', text:'真正的付出是不求回报的。如果你觉得亏了，我们可以讨论如何让关系更平衡。' },
  ],
};
const DEFAULT_COUNTERS = [
  { style:'优雅回应', text:'谢谢你的分享，我会认真考虑的。' },
  { style:'机智反问', text:'你觉得这样说合适吗？' },
  { style:'沉稳表态', text:'我需要一点时间消化你说的内容。' },
];

/* ── Chat Analysis ── */
const RISK_KEYWORDS = [
  { patterns: [/你要是爱我|你不听我的就是不爱|分手|拉黑|不许|不准|必须听我的|PUA|打压|贬低|查岗|密码给我|手机给我/], severity:'high' as const, tag:'控制倾向' },
  { patterns: [/从来都是我的错|都是你的问题|你从来不|你总是这样|你变了/], severity:'high' as const, tag:'情感勒索' },
  { patterns: [/前女友|前任|她比你好|忘不了她/], severity:'high' as const, tag:'三角关系' },
  { patterns: [/我都是为你好|你太敏感了|你想多了|太小题大做/], severity:'medium' as const, tag:'煤气灯效应' },
  { patterns: [/我不在乎|随便你怎么想|你又怎么了|别闹了|你至于吗|你怎么又生气了/], severity:'medium' as const, tag:'情感忽视' },
  { patterns: [/在忙|加班|开会|晚点回|晚点聊|以后再说|改天|下次|有时间/], severity:'medium' as const, tag:'忽冷忽热' },
  { patterns: [/等我以后|将来|以后给你|等我有钱|等我忙完|以后一定|承诺|保证/], severity:'medium' as const, tag:'画饼专家' },
  { patterns: [/我只是|我们只是朋友|你别多想|她就是我同事|普通朋友而已|你想太多了/], severity:'medium' as const, tag:'模糊关系' },
  { patterns: [/我很难|你不懂我|我很累|压力大|最近太烦|我需要空间|让我静静/], severity:'low' as const, tag:'卖惨博同情' },
];

const ANALYSIS_TEMPLATES: Record<string, { analysis: string[]; suggestion: string[] }> = {
  safe: {
    analysis: ['你们的沟通模式非常健康，对话中充满了相互尊重和理解。对方在表达关心时真诚自然，能够给你足够的安全感。','从对话中可以看出你们建立了良好的信任关系，对方在交流中表现出一致性和可靠性。'],
    suggestion: ['继续保持这种良好的沟通方式，同时建议定期审视关系中的互动模式，让感情持续升温。','珍惜这段关系中健康的沟通习惯，也可以适当引导对方尝试更深层次的情感交流。'],
  },
  low: {
    analysis: ['对话中存在一些轻微的警示信号，比如偶尔出现的忽冷忽热或模糊表态。整体来看问题不大，但值得你关注这些细节。','你们的聊天记录中存在值得关注的模式——对方有时会表现出不一致的态度，可能反映出某些潜在的问题。'],
    suggestion: ['建议关注对方在忙碌或压力状态下的态度变化，这往往是看清一个人真实面目的窗口。可以尝试在他态度冷淡时适当后撤。','建议保持一定的情感独立性，不要投入过快。观察他是否会在你减少主动联系时主动靠近你。'],
  },
  medium: {
    analysis: ['对话中检测到一些值得警惕的模式。对方可能在使用某些常见的情感操纵策略，包括忽冷忽热、模糊表态或过度承诺却缺乏行动。','关系中出现了一些中等级别的风险信号，包括情感忽视的倾向和关系模糊化处理。如果不加以重视，可能升级。'],
    suggestion: ['建议你认真考虑：他是否愿意公开你们的关系？他的承诺是否都有明确的行动支持？建议减少情感投入，观察一段时间再做决定。','建议明确表达你的需求，如果对方持续回避或敷衍，这本身就是一个重要信号。真正的伴侣会愿意为关系的清晰和安全感付出努力。'],
  },
  high: {
    analysis: ['对话中存在明显的风险信号！对方频繁使用情感操纵策略，包括画饼式承诺、忽冷忽热的情感操控、以及对关系状态的刻意模糊化。','检测到多个高风险行为模式：过度的情绪控制、对关系的刻意模糊、以及可能的情感三角关系。'],
    suggestion: ['建议立即采取行动保护自己的情感健康：停止过度付出和主动联系；明确要求对方给出具体承诺和行动时间表；如果对方持续回避，请认真考虑结束这段关系。','强烈建议你退一步重新审视这段关系。列出他最近三个月的实际行动，对比他对你说的甜言蜜语。行动和语言之间的巨大差距本身就是最明显的信号。'],
  },
  critical: {
    analysis: ['检测到严重的风险信号！这段关系中存在多项情感操纵特征，包括系统性贬低、情感勒索、极端控制倾向等。这些行为模式可能对你的心理健康造成持久伤害。','这段关系呈现出严重的情感虐待模式。检测到的信号包括权力控制、系统性贬低、情感勒索和可能的多角关系。'],
    suggestion: ['强烈建议你：优先保护自己的安全和心理健康；与值得信赖的朋友或家人分享你的感受；考虑寻求专业心理咨询师的帮助。','请务必重视这些警告信号。建议立即减少或切断联系，并向身边可信任的人寻求支持。你现在最重要的任务不是修复这段关系，而是保护好自己。'],
  },
};

export function analyzeChat(text: string): { response: AnalysisResponse } {
  const matched: { severity: string; tag: string }[] = [];
  for (const group of RISK_KEYWORDS) {
    for (const pattern of group.patterns) {
      if (pattern.test(text) && !matched.find(m => m.tag === group.tag)) {
        matched.push({ severity: group.severity, tag: group.tag }); break;
      }
    }
  }

  let score = 0;
  for (const m of matched) {
    if (m.severity === 'high') score += 20;
    else if (m.severity === 'medium') score += 10;
    else score += 4;
  }
  score = Math.max(5, Math.min(100, score + Math.min(15, Math.floor(text.length / 100)) + Math.floor(Math.random() * 10) - 5));

  let riskLevel: AnalysisResponse['riskLevel'];
  if (score <= 20) riskLevel = 'safe';
  else if (score <= 40) riskLevel = 'low';
  else if (score <= 60) riskLevel = 'medium';
  else if (score <= 80) riskLevel = 'high';
  else riskLevel = 'critical';

  const t = ANALYSIS_TEMPLATES[riskLevel];
  return {
    response: {
      score, riskLevel,
      tags: matched.map(m => m.tag),
      analysis: t.analysis[Math.floor(Math.random() * t.analysis.length)],
      suggestion: t.suggestion[Math.floor(Math.random() * t.suggestion.length)],
      valence: (score - 50) / 50,
      arousal: Math.min(0.9, 0.3 + matched.length * 0.15),
    },
  };
}

/* ── Radar Analysis ── */
const RADAR_PATTERNS: { patterns: RegExp[]; category: string; explanation: string; advice: string }[] = [
  { patterns: [/以后|将来|等我|以后给你|等我有钱|等我忙完|改天|下次一定|以后一定|承诺/], category:'画饼型', explanation:'经常许诺美好未来却不给出具体行动时间点，用虚幻的期待来回避当下的责任和付出。', advice:'要求对方给出具体的时间节点和可验证的行动计划。如果对方持续用"以后"来搪塞，说明他并没有真正的诚意。' },
  { patterns: [/前女友|前任|受过伤|被伤害|害怕|不敢爱|不相信|有阴影|有创伤/], category:'卖惨型', explanation:'通过展示自己的情感创伤来博取同情，让对方降低期待、容忍不合理行为。', advice:'同情不等于降低标准。每个人都有过去，但不能用过去的伤痛作为现在行为的借口。' },
  { patterns: [/只是朋友|别多想|普通朋友|你想多了|没什么|她就是我同事|别那么大反应/], category:'模糊关系型', explanation:'刻意模糊与异性朋友的边界，当你表达不安时反过来指责你"想太多"。', advice:'健康的关系需要清晰的边界。观察对方是否愿意为你的安全感调整行为。' },
  { patterns: [/在忙|加班|开会|不方便|晚点聊|太累了|最近太忙|没时间/], category:'忽冷忽热型', explanation:'用忙碌作为忽冷忽热的挡箭牌，让关系节奏完全由自己掌控。', advice:'观察他是在特定时段"忙"还是在你想推进关系时"忙"。真在乎你的人即使再忙也会让你安心。' },
  { patterns: [/你想多了|你太敏感|你又怎么了|至于吗|小题大做|别闹了|你又生气了/], category:'责任回避型', explanation:'当你表达合理需求时，对方将问题归结为你的"敏感"或"情绪化"，回避责任。', advice:'你的感受是真实且重要的。坚定地表达"这不是敏感，这是我在乎"。' },
  { patterns: [/你怎么这样|你以前不是这样的|你变了|我对你很失望|我为你付出了这么多/], category:'情感勒索型', explanation:'利用你的愧疚感来操控行为，通过暗示"你应该感到亏欠"来让你妥协。', advice:'真正的付出是无条件的，不应该成为要挟你的筹码。' },
];

export function analyzeRadar(text: string): RadarResponse {
  for (const group of RADAR_PATTERNS) {
    for (const pattern of group.patterns) {
      if (pattern.test(text)) {
        return { category:group.category, explanation:group.explanation, advice:group.advice, counterArguments:COUNTERS[group.category]||DEFAULT_COUNTERS };
      }
    }
  }
  return { category:'普通表达', explanation:'未检测到明显的操纵话术，这句话看起来是正常沟通。', advice:'保持警惕，观察整体沟通模式而非单句话语。', counterArguments:DEFAULT_COUNTERS };
}
