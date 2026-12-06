/**
 * Database Connection Pool (MySQL2 Promise Pool)
 * Automatically reads credentials from `backend/.env`.
 * Note: If you choose PostgreSQL instead of MySQL, we will swap `mysql2/promise`
 * with `pg` Pool using the exact same DB_* environment variables.
 */
const mysql = require('mysql2/promise');

let pool = null;

function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'zyrahub_ecommerce',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined
    });
  }
  return pool;
}

async function testConnection() {
  const conn = await getPool().getConnection();
  try {
    await conn.ping();
    return true;
  } finally {
    conn.release();
  }
}

module.exports = { getPool, testConnection };
