import pg from 'pg';
import dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config();

const { Pool, Client } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'react_admin_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
};

const validateDatabaseName = (dbName) => {
  if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(dbName)) {
    throw new Error('Invalid database name. Only alphanumeric characters and underscores are allowed.');
  }
  return dbName;
};

const createDatabaseIfNotExists = async () => {
  const validatedDbName = validateDatabaseName(dbConfig.database);
  
  const adminClient = new Client({
    host: dbConfig.host,
    port: dbConfig.port,
    database: 'postgres',
    user: dbConfig.user,
    password: dbConfig.password,
  });

  try {
    await adminClient.connect();
    
    const dbCheckResult = await adminClient.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [validatedDbName]
    );

    if (dbCheckResult.rows.length === 0) {
      await adminClient.query(`CREATE DATABASE "${validatedDbName}"`);
      console.log(`✅ Database '${validatedDbName}' created successfully`);
    } else {
      console.log(`✅ Database '${validatedDbName}' already exists`);
    }
  } catch (error) {
    console.error('Error creating database:', error.message);
    throw error;
  } finally {
    await adminClient.end();
  }
};

const createTablesIfNotExist = async () => {
  const client = new Client(dbConfig);
  
  try {
    await client.connect();
    
    const migrationSQL = readFileSync(
      join(__dirname, '../database/migrations/001_create_users_table.sql'),
      'utf8'
    );

    await client.query(migrationSQL);
    console.log('✅ Tables created/verified successfully');
  } catch (error) {
    console.error('Error creating tables:', error.message);
    throw error;
  } finally {
    await client.end();
  }
};

export const initializeDatabase = async () => {
  try {
    await createDatabaseIfNotExists();
    await createTablesIfNotExist();
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
};

const pool = new Pool({
  ...dbConfig,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

export const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Database query error', { text, error: error.message });
    throw error;
  }
};

export const getClient = async () => {
  const client = await pool.connect();
  const query = client.query;
  const release = client.release;

  const timeout = setTimeout(() => {
    console.error('A client has been checked out for more than 5 seconds!');
  }, 5000);

  client.release = () => {
    clearTimeout(timeout);
    client.query = query;
    client.release = release;
    return release.apply(client);
  };

  return client;
};

export default pool;

