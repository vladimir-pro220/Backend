const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host     : process.env.DB_HOST,
  port     : parseInt(process.env.DB_PORT) || 3306,
  user     : process.env.DB_USER,
  password : process.env.DB_PASSWORD,
  database : process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit   : 10,
  queueLimit        : 0,
  connectTimeout    : 10000,
  ssl: {
    rejectUnauthorized: false   // passer à true si le serveur a un certificat valide
  }
});

// Test de connexion au démarrage
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connexion à la base de données distante réussie');
    connection.release();
  } catch (err) {
    console.error('❌ Échec de connexion à la base de données :', err.message);
    process.exit(1);
  }
})();

module.exports = pool;
