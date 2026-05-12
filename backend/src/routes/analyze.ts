import { Router, Request, Response } from 'express';
import { store } from '../store';
import { analyzeChat, analyzeRadar } from '../utils/keywords';
import { radarRateLimit } from '../middleware/rateLimit';

const router = Router();
const analysisCache = new Map<string, { result: any; time: number }>();

router.post('/chat', (req: Request, res: Response) => {
  const user = (req as any).currentUser;
  if (!user) { res.status(401).json({ error:'UNAUTHORIZED',message:'请先登录' }); return; }

  const { text } = req.body;
  if (!text || typeof text !== 'string' || text.trim().length < 10) { res.status(400).json({ error:'INVALID_CONTENT',message:'请输入至少10个字' }); return; }
  if (text.length > 2000) { res.status(400).json({ error:'CONTENT_TOO_LONG',message:'不能超过2000字' }); return; }

  /* Idempotency: same text within 10s returns cached result */
  const cacheKey = `${user.id}:${text.trim()}`;
  const cached = analysisCache.get(cacheKey);
  if (cached && Date.now() - cached.time < 10000) {
    res.json(cached.result); return;
  }

  const { remaining } = store.getRemaining(user);
  if (remaining <= 0) {
    res.status(403).json({ error:'QUOTA_EXCEEDED',message:'今日分析次数已用完',isPaid:user.membership==='yearly'});
    return;
  }

  /* Run AI analysis first, then deduct quota on success */
  try {
    const { response } = analyzeChat(text.trim());
    const ok = store.consumeQuota(user);
    if (!ok) {
      res.status(403).json({ error:'QUOTA_EXCEEDED',message:'今日分析次数已用完' }); return;
    }
    analysisCache.set(cacheKey, { result: response, time: Date.now() });

    setTimeout(() => res.json(response), 1500);
  } catch {
    res.status(500).json({ error:'AI_ERROR',message:'分析失败，请稍后重试，本次未消耗次数' });
  }
});

router.post('/radar', radarRateLimit, (req: Request, res: Response) => {
  const { sentence } = req.body;
  if (!sentence || typeof sentence !== 'string' || sentence.trim().length < 5) { res.status(400).json({ error:'INVALID_CONTENT',message:'请输入至少5个字' }); return; }
  if (sentence.length > 500) { res.status(400).json({ error:'CONTENT_TOO_LONG',message:'不能超过500字' }); return; }

  const result = analyzeRadar(sentence.trim());
  setTimeout(() => res.json(result), 800);
});

export default router;
