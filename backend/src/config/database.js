// src/config/database.js
// Configura a conexão com o PostgreSQL usando o driver "pg".
// Todas as credenciais vêm de variáveis de ambiente (definidas no .env ou docker-compose.yml).

const { Pool } = require('pg');

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME     || 'utest_db',
  user:     process.env.DB_USER     || 'utest_user',
  password: process.env.DB_PASSWORD || 'utest_password',
});

// Cria as tabelas automaticamente na primeira execução,
// equivalente ao ddl-auto: update do Spring/Hibernate.
async function inicializarBanco() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS professor (
      id         SERIAL PRIMARY KEY,
      nome       VARCHAR(255) NOT NULL,
      email      VARCHAR(255) NOT NULL UNIQUE,
      senha_hash VARCHAR(255) NOT NULL
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS aluno (
      id                  SERIAL PRIMARY KEY,
      nome                VARCHAR(255) NOT NULL,
      email_institucional VARCHAR(255) NOT NULL UNIQUE
    )
  `);

  console.log('Banco de dados inicializado com sucesso.');
}

module.exports = { pool, inicializarBanco };
