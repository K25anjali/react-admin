import pool from '../config/database.js';

const rollbackMigration = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('DROP TABLE IF EXISTS users CASCADE');
    await client.query('COMMIT');

    console.log('✅ Rollback completed successfully');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Rollback failed:', error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
};

rollbackMigration();

