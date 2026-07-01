// src/middleware/autenticar.js
// Middleware que protege rotas: verifica se o token JWT no header Authorization
// é válido antes de deixar a requisição passar.
// Equivalente ao JwtAuthFilter.java do projeto anterior.

const { verificarToken } = require('../config/jwt');

function autenticar(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ mensagem: 'Token não fornecido.' });
  }

  const token = authHeader.substring(7);

  try {
    const payload = verificarToken(token);
    req.usuario = {
      email: payload.sub,
      tipo: payload.tipo,
    };
    next();
  } catch (erro) {
    return res.status(401).json({ mensagem: 'Token inválido ou expirado.' });
  }
}

// Middleware que restringe acesso por tipo de usuário.
// Exemplo de uso: autorizarTipo('PROFESSOR')
function autorizarTipo(tipo) {
  return (req, res, next) => {
    if (!req.usuario || req.usuario.tipo !== tipo) {
      return res.status(403).json({ mensagem: 'Acesso não autorizado para este perfil.' });
    }
    next();
  };
}

module.exports = { autenticar, autorizarTipo };
