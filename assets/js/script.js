// StudyVet - Script global (tema claro/escuro e botão voltar ao topo)

const CHAVE_TEMA = "studyvet-tema";

function aplicarTema(temaEscuroAtivo) {
  document.body.classList.toggle("tema-escuro", temaEscuroAtivo);

  const botaoTema = document.querySelector("#btn-tema");
  if (!botaoTema) {
    return;
  }

  const textoBotao = botaoTema.querySelector("span");
  if (textoBotao) {
    textoBotao.textContent = temaEscuroAtivo ? "Modo Claro" : "Modo Escuro";
  }
  botaoTema.setAttribute("aria-pressed", String(temaEscuroAtivo));
}

function inicializarTema() {
  const temaSalvo = localStorage.getItem(CHAVE_TEMA);
  aplicarTema(temaSalvo === "escuro");

  const botaoTema = document.querySelector("#btn-tema");
  if (!botaoTema) {
    return;
  }

  botaoTema.addEventListener("click", function () {
    const ativouEscuro = !document.body.classList.contains("tema-escuro");
    aplicarTema(ativouEscuro);
    localStorage.setItem(CHAVE_TEMA, ativouEscuro ? "escuro" : "claro");
  });
}

function inicializarBotaoTopo() {
  const botaoTopo = document.querySelector("#btn-topo");
  if (!botaoTopo) {
    return;
  }

  window.addEventListener("scroll", function () {
    botaoTopo.hidden = window.scrollY <= 300;
  });

  botaoTopo.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

inicializarTema();
inicializarBotaoTopo();
