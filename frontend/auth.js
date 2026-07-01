// auth.js
// Funcoes utilitarias compartilhadas entre as paginas de login.
// Centraliza a URL da API e o acesso ao token JWT salvo no navegador.

const API_BASE_URL = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://localhost:8080/api"
    : `${window.location.protocol}//${window.location.hostname}:8080/api`;

const AUTH_STORAGE_KEY = "utest_auth";

function salvarSessao(authResponse) {
    // sessionStorage: o token fica disponivel apenas durante a aba/sessao do navegador,
    // e e' apagado ao fechar a aba — mais seguro que localStorage para um token de acesso.
    sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authResponse));
}

function obterSessao() {
    const dados = sessionStorage.getItem(AUTH_STORAGE_KEY);
    return dados ? JSON.parse(dados) : null;
}

function limparSessao() {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
}

function obterToken() {
    const sessao = obterSessao();
    return sessao ? sessao.token : null;
}

// Helper para chamar a API ja anexando o header Authorization quando houver token salvo.
async function apiFetch(path, options = {}) {
    const token = obterToken();
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const resposta = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers,
    });

    return resposta;
}

function exibirErro(elementoId, mensagem) {
    const el = document.getElementById(elementoId);
    if (el) {
        el.textContent = mensagem;
        el.style.display = "block";
    }
}

function ocultarErro(elementoId) {
    const el = document.getElementById(elementoId);
    if (el) {
        el.style.display = "none";
    }
}

// Protege uma pagina: redireciona para o login adequado se nao houver sessao
// ou se o tipo de usuario logado nao for o esperado ("PROFESSOR" ou "ALUNO").
function exigirSessao(tipoEsperado, paginaLogin) {
    const sessao = obterSessao();
    if (!sessao || sessao.tipo !== tipoEsperado) {
        window.location.replace(paginaLogin);
        return null; // Para a execução do script após o redirecionamento
    }
    return sessao;
}
