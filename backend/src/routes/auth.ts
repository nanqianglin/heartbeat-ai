import { Router, Request, Response } from 'express';
import { store } from '../store';
import { signToken } from '../utils/token';

const router = Router();

router.post('/send-code', (req: Request, res: Response) => {
  const { phone } = req.body;
  if (!phone || !/^1\d{10}$/.test(phone)) { res.status(400).json({ error:'INVALID_PHONE',message:'请输入正确的手机号' }); return; }
  setTimeout(() => res.json({ success: true }), 300);
});

router.post('/login', (req: Request, res: Response) => {
  const { phone, code, inviter } = req.body;
  if (!phone || !/^1\d{10}$/.test(phone)) { res.status(400).json({ error:'INVALID_PHONE',message:'请输入正确的手机号' }); return; }
  if (code !== '123456') { res.status(400).json({ error:'INVALID_CODE',message:'验证码错误' }); return; }

  const user = store.findOrCreate(phone);
  store.resetDailyIfNeeded(user);

  /* Invite reward */
  if (inviter && !store.isDuplicateInvite(user.id)) {
    const inviterUser = store.findByInviteCode(inviter);
    if (inviterUser && inviterUser.id !== user.id) {
      store.addInvite(inviterUser.id, user.id);
    }
  }

  const token = signToken({ userId: user.id, phone: user.phone });
  const { remaining, maxDaily } = store.getRemaining(user);

  res.json({
    token,
    user: {
      id: user.id, phone: user.phone,
      freeTimes: remaining,
      isPaid: user.membership === 'yearly',
      membership: user.membership,
      totalQuota: user.totalQuota,
      dailyUsed: user.dailyUsed,
    },
  });
});

export default router;
