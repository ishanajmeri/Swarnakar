const db = {
  client: process.env.DB_CLIENT || 'sqlite3',
  connection: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    socketPath: process.env.DB_SOCKET_PATH,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    // Supabase's certificate is signed by its own CA, which Node doesn't trust
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    multipleStatements: true,
    charset: 'utf8'
  }
};

const path = require('path');

if (process.env.NODE_ENV === 'test') {
  db.client = 'sqlite3';
}

if (db.client === 'sqlite3') {
  db.connection = {
    development: {
      filename: path.resolve('./dev-db.sqlite3')
    },
    production: {
      filename: path.resolve('./prod-db.sqlite3')
    },
    test: {
      filename: ':memory:'
    }
  }[process.env.NODE_ENV || 'development'];
  db.pool = {
    afterCreate: (conn, cb) => {
      conn.run('PRAGMA foreign_keys = ON', cb);
    }
  };
}

export default db;
