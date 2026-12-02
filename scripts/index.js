const API_URL = "http://localhost:3000/api/movimentacoes";

document.getElementById("btn-todas").addEventListener("click", async () => {
  const lista = document.getElementById("lista");
  const mensagem = document.getElementById("mensagem");

  try {
    const resposta = await fetch(API_URL);
    if (!resposta.ok) throw new Error("Falha ao buscar movimentações");

    const dados = await resposta.json();
    lista.replaceChildren();

    dados.db.forEach((movimentacao) => {
      const item = document.createElement("li");
      item.textContent =
        `#${movimentacao.id} — ${movimentacao.produto} — ${movimentacao.tipoMovimentacao} — ` +
        `${movimentacao.quantidade} — ${movimentacao.responsavel}`;
      lista.appendChild(item);
    });

    mensagem.textContent = "Movimentações carregadas.";
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
});

document.getElementById("btn-criar").addEventListener("click", async () => {
  const movimentacao = {
    id: Number(document.getElementById("id").value),
    produto: document.getElementById("produto").value.trim(),
    tipoMovimentacao: document.getElementById("tipo-movimentacao").value,
    quantidade: Number(document.getElementById("quantidade").value),
    responsavel: document.getElementById("responsavel").value.trim()
  };
  const mensagem = document.getElementById("mensagem");

  if (!movimentacao.id || !movimentacao.produto ||
      !movimentacao.quantidade || !movimentacao.responsavel) {
    mensagem.textContent = "Preencha todos os campos.";
    return;
  }

  try {
    const resposta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(movimentacao)
    });
    const resultado = await resposta.json();

    if (!resposta.ok) throw new Error(resultado.message || "Falha ao criar.");

    mensagem.textContent = resultado.message;
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
});

document.getElementById("btn-deletar").addEventListener("click", async () => {
  const id = Number(document.getElementById("id").value);
  const mensagem = document.getElementById("mensagem");

  if (!id) {
    mensagem.textContent = "Informe o ID da movimentação.";
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const resultado = await resposta.json();

    if (!resposta.ok) throw new Error(resultado.message || "Falha ao deletar.");

    mensagem.textContent = resultado.message;
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
});
document.getElementById("btn-alterar").addEventListener("click", async () => {
  const id = Number(document.getElementById("id").value);
  const mensagem = document.getElementById("mensagem");

  const movimentacao = {
    produto: document.getElementById("produto").value.trim(),
    tipoMovimentacao: document.getElementById("tipo-movimentacao").value,
    quantidade: Number(document.getElementById("quantidade").value),
    responsavel: document.getElementById("responsavel").value.trim()
  };

  if (!id || !movimentacao.produto ||
      !movimentacao.quantidade || !movimentacao.responsavel) {
    mensagem.textContent = "Informe o ID e preencha todos os campos.";
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(movimentacao)
    });
    const resultado = await resposta.json();

    if (!resposta.ok) throw new Error(resultado.message || "Falha ao alterar.");

    mensagem.textContent = resultado.message;
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
});
