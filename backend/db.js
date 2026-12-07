const { Pool } = require('pg');
const os = require('os');

const connectionString = process.env.DATABASE_URL;

const pool = connectionString 
    ? new Pool({ 
        connectionString, 
        ssl: { rejectUnauthorized: false } 
      })
    : new Pool({
        user: process.env.DB_USER || os.userInfo().username || 'postgres',
        host: process.env.DB_HOST || 'localhost',
        database: process.env.DB_NAME || 'mio store',
        password: process.env.DB_PASSWORD || '',
        port: parseInt(process.env.DB_PORT || '5432', 10),
      });

// Catch unexpected errors on idle pool clients to prevent Node server crashes during network resets or Neon scale-to-zero
pool.on('error', (err, client) => {
    console.error('[PostgreSQL Pool] Unexpected error on idle client:', err.message);
});

module.exports = pool;

