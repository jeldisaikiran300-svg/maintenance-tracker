import express from 'express';
import cors from 'cors';
import { login, requireAuth } from './auth.js';
import { router } from './routes.js';

export const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/login', login);
app.use('/api', requireAuth, router);

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }
  if (err.code === 11000) return res.status(409).json({ error: 'Record already exists' });
  if (err.status < 500) return res.status(err.status).json({ error: 'Bad request' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});
