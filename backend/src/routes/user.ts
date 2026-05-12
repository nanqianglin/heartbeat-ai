import { Router, Request, Response } from 'express';
import { store } from '../store';

const router = Router();

router.get('/info', (req: Request, res: Response) => {
  const user = (req as any).currentUser;
  if (!user) { res.status(401).json({ error:'UNAUTHORIZED',message:'请先登录' }); return; }

  const { remaining, maxDaily } = store.getRemaining(user);

  res.json({
    freeTimes: remaining,
    isPaid: user.membership === 'yearly',
    phone: user.phone, maxDaily,
    membership: user.membership,
    membershipExpireAt: user.membershipExpireAt,
    totalQuota: user.totalQuota,
    dailyUsed: user.dailyUsed,
  });
});

router.get('/invite-stats', (req: Request, res: Response) => {
  const user = (req as any).currentUser;
  if (!user) { res.status(401).json({ error:'UNAUTHORIZED',message:'请先登录' }); return; }
  res.json({ ...store.getInviteStats(user.id), inviteCode: user.inviteCode });
});

export default router;
