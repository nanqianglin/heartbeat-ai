import { Router, Request, Response } from 'express';
import { store } from '../store';

const router = Router();

router.post('/activate', (req: Request, res: Response) => {
  const user = (req as any).currentUser;
  if (!user) { res.status(401).json({ error:'UNAUTHORIZED',message:'请先登录' }); return; }

  const { code } = req.body;
  if (!code || typeof code !== 'string') { res.status(400).json({ error:'INVALID_CODE',message:'请输入激活码' }); return; }

  const result = store.useLicense(code.trim().toUpperCase(), user.id);
  if (!result.success) { res.status(400).json({ error:'INVALID_CODE',message:result.message }); return; }

  res.json({ success: true, message: result.message, type: result.type });
});

export default router;
