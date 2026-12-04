// StudyVet - Filtro de módulos e bloco de notas (conteudos.html)

const CHAVE_NOTAS = "studyvet-notas-imunologia";

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function atualizarBotoesAtivos(grupoBotoes, botaoSelecionado) {
  grupoBotoes.forEach(function (botao) {
    const ativo = botao === botaoSelecionado;
    botao.classList.toggle("ativo", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });
}

function inicializarFiltros() {
  const campoBusca = document.querySelector("#busca-conteudo");
  const botoesDisciplina = document.querySelectorAll("[data-disciplina]");
  const botoesNivel = document.querySelectorAll("[data-nivel]");
  const cards = document.querySelectorAll("#lista-modulos .card-apostila");
  const contadorResultados = document.querySelector("#contador-resultados");
  const mensagemVazia = document.querySelector("#mensagem-sem-resultados");
  const botaoLimpar = document.querySelector("#btn-limpar-filtros");
  const botaoResetarBusca = document.querySelector("#btn-resetar-busca");

  if (!campoBusca || cards.length === 0) {
    return;
  }

  let disciplinaAtiva = "todas";
  let nivelAtivo = "todos";

  function aplicarFiltros() {
    const termo = normalizarTexto(campoBusca.value.trim());
    let totalVisiveis = 0;
    let primeiroCardVisivel = null;

    cards.forEach(function (card) {
      card.classList.remove("card-bento-largo");

      const textoCard = normalizarTexto(card.textContent);
      const disciplinaCard = card.dataset.disciplina || "";
      const nivelCard = card.dataset.nivel || "";

      const bateTexto = termo === "" || textoCard.includes(termo);
      const bateDisciplina = disciplinaAtiva === "todas" || disciplinaCard === disciplinaAtiva;
      const bateNivel = nivelAtivo === "todos" || nivelCard === nivelAtivo;

      const visivel = bateTexto && bateDisciplina && bateNivel;
      card.hidden = !visivel;

      if (visivel) {
        totalVisiveis++;
        if (!primeiroCardVisivel) {
          primeiroCardVisivel = card;
        }
      }
    });

    if (primeiroCardVisivel && totalVisiveis % 2 === 1) {
      primeiroCardVisivel.classList.add("card-bento-largo");
    }

    if (contadorResultados) {
      contadorResultados.textContent = `Exibindo ${totalVisiveis} de ${cards.length} módulos`;
    }

    if (mensagemVazia) {
      mensagemVazia.hidden = totalVisiveis > 0;
    }

    const existeFiltroAtivo =
      termo !== "" || disciplinaAtiva !== "todas" || nivelAtivo !== "todos";

    if (botaoLimpar) {
      botaoLimpar.hidden = !existeFiltroAtivo;
    }
  }

  function limparFiltros() {
    campoBusca.value = "";
    disciplinaAtiva = "todas";
    nivelAtivo = "todos";

    const botaoTodas = document.querySelector('[data-disciplina="todas"]');
    const botaoTodosNiveis = document.querySelector('[data-nivel="todos"]');

    if (botaoTodas) {
      atualizarBotoesAtivos(botoesDisciplina, botaoTodas);
    }
    if (botaoTodosNiveis) {
      atualizarBotoesAtivos(botoesNivel, botaoTodosNiveis);
    }

    aplicarFiltros();
  }

  campoBusca.addEventListener("input", aplicarFiltros);

  botoesDisciplina.forEach(function (botao) {
    botao.addEventListener("click", function () {
      disciplinaAtiva = botao.dataset.disciplina || "todas";
      atualizarBotoesAtivos(botoesDisciplina, botao);
      aplicarFiltros();
    });
  });

  botoesNivel.forEach(function (botao) {
    botao.addEventListener("click", function () {
      nivelAtivo = botao.dataset.nivel || "todos";
      atualizarBotoesAtivos(botoesNivel, botao);
      aplicarFiltros();
    });
  });

  if (botaoLimpar) {
    botaoLimpar.addEventListener("click", limparFiltros);
  }

  if (botaoResetarBusca) {
    botaoResetarBusca.addEventListener("click", limparFiltros);
  }

  aplicarFiltros();
}

function inicializarBlocoNotas() {
  const campoNotas = document.querySelector("#bloco-notas");
  const statusNotas = document.querySelector("#status-notas");
  const botaoLimparNotas = document.querySelector("#btn-limpar-notas");

  if (!campoNotas) {
    return;
  }

  const notasSalvas = localStorage.getItem(CHAVE_NOTAS);
  if (notasSalvas !== null) {
    campoNotas.value = notasSalvas;
  }

  campoNotas.addEventListener("input", function () {
    localStorage.setItem(CHAVE_NOTAS, campoNotas.value);
    if (statusNotas) {
      statusNotas.textContent = "Anotações salvas automaticamente neste navegador.";
    }
  });

  if (botaoLimparNotas) {
    botaoLimparNotas.addEventListener("click", function () {
      campoNotas.value = "";
      localStorage.removeItem(CHAVE_NOTAS);
      if (statusNotas) {
        statusNotas.textContent = "Anotações limpas.";
      }
      campoNotas.focus();
    });
  }
}

inicializarFiltros();
inicializarBlocoNotas();
