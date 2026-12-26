import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { ensureSchema, pool } from './db/pool.js';
import leadsRouter from './routes/leads.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  })
);
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ ok: true, database: 'connected' });
  } catch (err) {
    return res.status(503).json({ ok: false, database: 'disconnected', error: err.message });
  }
});

app.use('/api/leads', leadsRouter);

app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Unable to process request right now. Please try again.' });
});

try {
  await ensureSchema();
  console.log('PostgreSQL tables ready.');
} catch (err) {
  console.warn('Warning: could not initialize PostgreSQL schema on startup:', err.message);
}

app.listen(port, () => {
  console.log(`Express server running on http://localhost:${port}`);
});
