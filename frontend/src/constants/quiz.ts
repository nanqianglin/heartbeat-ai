import { QuizQuestion, QuizResult } from '../types';

export const questions: QuizQuestion[] = [
  {
    id: 1,
    text: '他发"在干嘛"，你的第一反应是？',
    options: [
      { text: '想我啦？马上热情回复', emoji: '😊', score: 0, dimensions: ['love'] },
      { text: '又想套路我？礼貌回答', emoji: '🤔', score: 1, dimensions: ['intuition'] },
      { text: '又来钓鱼？直接不理', emoji: '😒', score: 0, dimensions: ['intuition', 'stable'] },
      { text: '先看看他上一句是什么', emoji: '🧐', score: 0, dimensions: ['intuition'] },
    ],
  },
  {
    id: 2,
    text: '他说最近很忙，连续三天没主动联系你，你会？',
    options: [
      { text: '理解他，默默等待他忙完', emoji: '🥺', score: 0, dimensions: ['love'] },
      { text: '主动关心他，但心里有点不安', emoji: '💬', score: 1, dimensions: ['love', 'stable'] },
      { text: '做好自己的事，等他来找你', emoji: '💪', score: 0, dimensions: ['intuition', 'stable'] },
      { text: '直接问他"你是不是不在乎我了"', emoji: '😤', score: 1, dimensions: ['stable'] },
    ],
  },
  {
    id: 3,
    text: '你们吵架后，他说"我都是为你好"，你的感受是？',
    options: [
      { text: '很感动，他真的很在乎我', emoji: '🥰', score: 0, dimensions: ['love'] },
      { text: '有点不舒服，但也许他确实是对的', emoji: '😕', score: 1, dimensions: ['love', 'intuition'] },
      { text: '这听起来像在控制我', emoji: '🚩', score: 0, dimensions: ['intuition'] },
      { text: '我需要时间冷静思考', emoji: '🧘', score: 0, dimensions: ['intuition', 'stable'] },
    ],
  },
  {
    id: 4,
    text: '发现他还留着前女友的微信，你会？',
    options: [
      { text: '直接要求他删除', emoji: '😠', score: 1, dimensions: ['stable'] },
      { text: '心里在意但不说不问', emoji: '😔', score: 1, dimensions: ['love', 'stable'] },
      { text: '观察他和前女友还有没有互动', emoji: '🔍', score: 0, dimensions: ['intuition'] },
      { text: '表达感受，看他愿不愿意删', emoji: '🗣️', score: 0, dimensions: ['intuition', 'stable'] },
    ],
  },
  {
    id: 5,
    text: '他深夜突然发"睡不着，想你"，你会？',
    options: [
      { text: '开心，马上回复陪他聊天', emoji: '😍', score: 0, dimensions: ['love'] },
      { text: '回复但提醒自己别太上头', emoji: '🤨', score: 1, dimensions: ['intuition'] },
      { text: '只有深夜才想起我？有点可疑', emoji: '🤔', score: 0, dimensions: ['intuition'] },
      { text: '第二天再回，不熬夜', emoji: '😴', score: 0, dimensions: ['intuition', 'stable'] },
    ],
  },
];

export const DIMENSION_CONFIG: Record<string, { label: string; icon: string; maxScore: number }> = {
  love: { label: '恋爱脑指数', icon: '💕', maxScore: 5 },
  intuition: { label: '鉴渣直觉', icon: '🔍', maxScore: 5 },
  stable: { label: '情绪稳定度', icon: '🧘', maxScore: 5 },
};

export function calculateResult(answers: Record<number, number>) {
  const dimScores: Record<string, number> = {};

  questions.forEach((q) => {
    const selectedIdx = answers[q.id];
    if (selectedIdx === undefined) return;
    const selected = q.options[selectedIdx];
    if (!selected) return;
    for (const dim of selected.dimensions) {
      dimScores[dim] = (dimScores[dim] || 0) + selected.score;
    }
  });

  const dimensions: QuizResult['dimensions'] = {};
  Object.entries(DIMENSION_CONFIG).forEach(([key, config]) => {
    const raw = dimScores[key] || 0;
    const normalized = Math.min(5, Math.round((raw / config.maxScore) * 5));
    dimensions[key] = { score: normalized, label: config.label, icon: config.icon };
  });

  const totalScore = questions.reduce((sum, q) => {
    const idx = answers[q.id];
    if (idx === undefined) return sum;
    return sum + (q.options[idx]?.score || 0);
  }, 0);

  const totalQuestions = questions.length;
  const maxScore = totalQuestions;
  let level: string;
  let emoji: string;

  if (totalScore <= 1) { level = '人间清醒 · 鉴渣王者'; emoji = '😇'; }
  else if (totalScore <= 2) { level = '恋爱进阶 · 还需修炼'; emoji = '🤨'; }
  else { level = '吸渣体质 · 警报拉满'; emoji = '😭'; }

  const descriptions: Record<string, string> = {
    '人间清醒 · 鉴渣王者': '恭喜你！你的恋爱雷达非常敏锐，在感情中保持着难得的理性和清醒。你善于识别不健康的关系模式，有很强的自我保护意识。继续保持，你的直觉很棒！',
    '恋爱进阶 · 还需修炼': '你处于恋爱智慧的成长阶段，偶尔会有一些小迷茫，但总体方向是对的。建议在感情中多关注自己的感受，相信第一直觉带来的预警信号。',
    '吸渣体质 · 警报拉满': '你太善于为别人找借口了！在感情中容易过度付出和妥协，对方的信号已经很明确了，但你还在为他找理由。从现在开始，把对自己的温柔放在第一位。',
  };

  return {
    totalScore,
    maxScore,
    level,
    emoji,
    dimensions,
    description: descriptions[level] || '',
  };
}

