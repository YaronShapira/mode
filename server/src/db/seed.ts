import { readFile } from 'node:fs/promises';
import { pool } from './pool.ts';

const sql = await readFile(new URL('../../db/seed.sql', import.meta.url), 'utf8');

await pool.query(sql);
console.info('Seed data loaded');

await pool.end();
