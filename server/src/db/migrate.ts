import { readdir, readFile } from 'node:fs/promises';
import { pool } from './pool.ts';

const migrationsDirectory = new URL('../../db/migrations/', import.meta.url);

await pool.query('CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY)');

const { rows } = await pool.query<{ name: string }>('SELECT name FROM schema_migrations');
const appliedNames = new Set(rows.map(row => row.name));

const migrationFileNames = (await readdir(migrationsDirectory)).filter(fileName => fileName.endsWith('.sql')).sort();

for (const fileName of migrationFileNames) {
  if (appliedNames.has(fileName)) {
    continue;
  }

  const sql = await readFile(new URL(fileName, migrationsDirectory), 'utf8');
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    await client.query(sql);
    await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [fileName]);
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }

  console.info(`Applied migration ${fileName}`);
}

await pool.end();
