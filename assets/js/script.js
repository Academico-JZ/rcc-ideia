// Alternância de tema claro e escuro
const CHAVE_TEMA = "studyvet-tema";

function aplicarTema(escuro) {
  document.body.classList.toggle("tema-escuro", escuro);
  const botao = document.querySelector("#btn-tema");
  if (botao) {
    botao.textContent = escuro ? "Modo Claro" : "Modo Escuro";
    botao.setAttribute("aria-pressed", String(escuro));
  }
}

function inicializarTema() {
  aplicarTema(localStorage.getItem(CHAVE_TEMA) === "escuro");
  const botao = document.querySelector("#btn-tema");
  if (!botao) return;

  botao.addEventListener("click", function () {
    const escuro = !document.body.classList.contains("tema-escuro");
    aplicarTema(escuro);
    localStorage.setItem(CHAVE_TEMA, escuro ? "escuro" : "claro");
  });
}

inicializarTema();
