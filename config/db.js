const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'Simon',
  password: process.env.DB_PASS || 'SHAWARMa1',
  database: process.env.DB_NAME || 'lab_auth',
  port: process.env.DB_PORT || 33069, 
});

connection.connect(err => {
  if (err) {
    console.error('❌ DB connection failed:', err.message);
    return;
  }
  console.log('✅ MySQL connected');
});

module.exports = connection;