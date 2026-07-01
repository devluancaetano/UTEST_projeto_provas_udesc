// loginAluno.js
// Faz o login do aluno via fetch usando apenas o email institucional, salva o token e redireciona.

document.getElementById("loginForm").addEventListener("submit", async function (evento) {
    evento.preventDefault();
    ocultarErro("mensagemErro");

    const email = document.getElementById("email").value.trim();

    const botao = evento.target.querySelector(".btn-submit");
    botao.disabled = true;
    botao.textContent = "Entrando...";

    try {
        const resposta = await apiFetch("/auth/aluno/login", {
            method: "POST",
            body: JSON.stringify({ email }),
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            exibirErro("mensagemErro", dados.mensagem || "Nao foi possivel fazer login.");
            return;
        }

        salvarSessao(dados);
        window.location.href = "prova.html";
    } catch (erro) {
        exibirErro("mensagemErro", "Erro ao conectar com o servidor. Tente novamente.");
    } finally {
        botao.disabled = false;
        botao.textContent = "Começar";
    }
});
