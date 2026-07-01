// loginProfessor.js
// Faz o login do professor via fetch, salva o token JWT recebido e redireciona.

document.getElementById("loginForm").addEventListener("submit", async function (evento) {
    evento.preventDefault();
    ocultarErro("mensagemErro");

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    const botao = evento.target.querySelector(".btn-submit");
    botao.disabled = true;
    botao.textContent = "Entrando...";

    try {
        const resposta = await apiFetch("/auth/professor/login", {
            method: "POST",
            body: JSON.stringify({ email, senha }),
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            exibirErro("mensagemErro", dados.mensagem || "Nao foi possivel fazer login.");
            return;
        }

        salvarSessao(dados);
        window.location.href = "provaProfessor.html";
    } catch (erro) {
        exibirErro("mensagemErro", "Erro ao conectar com o servidor. Tente novamente.");
    } finally {
        botao.disabled = false;
        botao.textContent = "Entrar";
    }
});
