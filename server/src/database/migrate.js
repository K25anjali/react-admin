import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import pool from '../config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const runMigrations = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const migrationSQL = readFileSync(
      join(__dirname, 'migrations', '001_create_users_table.sql'),
      'utf8'
    );

    await client.query(migrationSQL);
    await client.query('COMMIT');

    console.log('✅ Migration completed successfully');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
};

runMigrations();

