// src/server.js
// Ponto de entrada da API. Configura Express, CORS, rotas e inicia o servidor.
// Equivalente ao UtestBackendApplication.java + SecurityConfig.java.

require('dotenv').config();

const express = require('express');
const cors    = require('cors');

const { inicializarBanco } = require('./config/database');
const authRoutes           = require('./routes/auth');

const app  = express();
const PORT = process.env.PORT || 8080;

// ─── Middlewares globais ────────────────────────────────────────────────────

// CORS: libera apenas o(s) origem(ns) configurado(s) no .env
const origensPermitidas = (process.env.CORS_ALLOWED_ORIGINS || 'http://localhost:8081').split(',');

app.use(cors({
  origin: origensPermitidas,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.use(express.json());

// ─── Rotas ──────────────────────────────────────────────────────────────────

app.use('/api/auth', authRoutes);

// Health check (útil pro docker-compose confirmar que a API está de pé)
app.get('/actuator/health', (req, res) => {
  res.json({ status: 'UP' });
});

// ─── Inicialização ──────────────────────────────────────────────────────────

async function iniciar() {
  try {
    await inicializarBanco();
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
      console.log(`Origens CORS permitidas: ${origensPermitidas.join(', ')}`);
    });
  } catch (erro) {
    console.error('Falha ao iniciar o servidor:', erro);
    process.exit(1);
  }
}

iniciar();
