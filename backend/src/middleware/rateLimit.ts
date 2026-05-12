import { Request, Response, NextFunction } from 'express';

const ipLogs = new Map<string, number[]>();

const CLEANUP_INTERVAL = 30_000;
const MAX_AGE = 120_000;

setInterval(() => {
  const cutoff = Date.now() - MAX_AGE;
  for (const [ip, timestamps] of ipLogs.entries()) {
    const filtered = timestamps.filter(t => t > cutoff);
    if (filtered.length === 0) {
      ipLogs.delete(ip);
    } else {
      ipLogs.set(ip, filtered);
    }
  }
}, CLEANUP_INTERVAL);

export function createRateLimiter(windowMs: number, maxRequests: number) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
               req.socket.remoteAddress ||
               'unknown';

    const now = Date.now();
    const windowStart = now - windowMs;
    const logs = ipLogs.get(ip) || [];
    const recent = logs.filter(t => t > windowStart);

    if (recent.length >= maxRequests) {
      res.status(429).json({
        error: 'RATE_LIMITED',
        message: '操作太频繁，请稍后再试',
      });
      return;
    }

    recent.push(now);
    ipLogs.set(ip, recent);
    next();
  };
}

export const radarRateLimit = createRateLimiter(60_000, 5);
