import { ensureSchema, pool } from './pool.js';

try {
  await ensureSchema();
  console.log('PostgreSQL schema initialized successfully.');
  process.exit(0);
} catch (err) {
  console.error('Failed to initialize PostgreSQL schema:', err.message);
  process.exit(1);
} finally {
  await pool.end();
}
