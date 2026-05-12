import express from 'express';
import cors from 'cors';
import { authMiddleware } from './middleware/auth';
import authRoutes from './routes/auth';
import userRoutes from './routes/user';
import analyzeRoutes from './routes/analyze';
import licenseRoutes from './routes/license';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use(authMiddleware);

  app.use('/api/auth', authRoutes);
  app.use('/api/user', userRoutes);
  app.use('/api/analyze', analyzeRoutes);
  app.use('/api/license', licenseRoutes);

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  return app;
}
