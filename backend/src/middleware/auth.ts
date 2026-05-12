import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/token';
import { store } from '../store';

const SKIP_PATHS = [
  '/api/auth/send-code',
  '/api/auth/login',
  '/api/analyze/radar',
  '/api/health',
];

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  if (SKIP_PATHS.includes(req.path)) {
    next();
    return;
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: '请先登录' });
    return;
  }

  const token = authHeader.slice(7);
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: 'TOKEN_EXPIRED', message: '登录已过期，请重新登录' });
    return;
  }

  const user = store.findById(payload.userId);
  if (!user) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: '用户不存在' });
    return;
  }

  (req as any).currentUser = user;
  next();
}
