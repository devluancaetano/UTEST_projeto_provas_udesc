// src/config/jwt.js
// Funções para gerar e validar tokens JWT.
// Equivalente ao JwtUtil.java do projeto anterior.

const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'troque-esta-chave-por-uma-bem-longa-e-aleatoria-antes-de-usar-em-producao';
const EXPIRACAO = process.env.JWT_EXPIRATION_MS
  ? Math.floor(parseInt(process.env.JWT_EXPIRATION_MS) / 1000) + 's'
  : '24h';

function gerarToken(email, tipo) {
  return jwt.sign(
    { tipo },           // payload: tipo de usuário (PROFESSOR ou ALUNO)
    SECRET,
    {
      subject: email,   // quem é o usuário
      expiresIn: EXPIRACAO,
    }
  );
}

function verificarToken(token) {
  // Retorna o payload decodificado se o token for válido,
  // ou lança um erro se estiver expirado ou adulterado.
  return jwt.verify(token, SECRET);
}

module.exports = { gerarToken, verificarToken };
