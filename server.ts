import express from 'express';
import { createServer as createViteServer } from 'vite';
import authRoutes from './server/routes/authRoutes';
import startupRoutes from './server/routes/startupRoutes';
import applicationRoutes from './server/routes/applicationRoutes';
import evaluationRoutes from './server/routes/evaluationRoutes';
import mentorshipRoutes from './server/routes/mentorshipRoutes';
import fundingRoutes from './server/routes/fundingRoutes';
import knowledgeRoutes from './server/routes/knowledgeRoutes';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.use('/api/auth', authRoutes);
  app.use('/api/startups', startupRoutes);
  app.use('/api/applications', applicationRoutes);
  app.use('/api/scorecards', evaluationRoutes);
  app.use('/api/mentor-assignments', mentorshipRoutes);
  app.use('/api/funding', fundingRoutes);
  app.use('/api/articles', knowledgeRoutes);

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
