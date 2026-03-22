import { authRouter } from './AuthRoutes.js';
import { taskRouter } from './TaskRoutes.js';

export const setupRoutes = (app) => {
  app.use('/api/auth', authRouter);
  app.use('/api/tasks', taskRouter);

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP' });
  });
};
