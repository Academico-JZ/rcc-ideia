// StudyVet - Interatividade de casos clínicos, questões e flashcards (pratica.html)

function inicializarCasosClinicos() {
  const botoesCaso = document.querySelectorAll(".btn-toggle-feedback");

  botoesCaso.forEach(function (botao) {
    botao.addEventListener("click", function () {
      const card = botao.closest(".card-caso-clinico");
      if (!card) {
        return;
      }

      const feedback = card.querySelector(".feedback-educacional");
      if (!feedback) {
        return;
      }

      const vaiMostrar = feedback.hidden;
      feedback.hidden = !vaiMostrar;
      botao.setAttribute("aria-expanded", String(vaiMostrar));
      botao.textContent = vaiMostrar
        ? "Ocultar feedback educacional"
        : "Mostrar feedback educacional";
    });
  });
}

function inicializarQuestoes() {
  const cardsQuestao = document.querySelectorAll(".card-questao");
  const placar = document.querySelector("#placar-questoes");

  if (cardsQuestao.length === 0) {
    return;
  }

  const resultados = {};

  function atualizarPlacar() {
    if (!placar) {
      return;
    }

    const chaves = Object.keys(resultados);
    let acertos = 0;
    chaves.forEach(function (chave) {
      if (resultados[chave]) {
        acertos++;
      }
    });

    placar.textContent = `Progresso: ${chaves.length} de ${cardsQuestao.length} questões respondidas (${acertos} acertos)`;
  }

  cardsQuestao.forEach(function (card) {
    const botaoVerificar = card.querySelector(".btn-verificar-questao");
    const erroQuestao = card.querySelector(".erro-questao");
    const feedback = card.querySelector(".feedback-educacional");
    const opcoes = card.querySelectorAll(".opcao-item");
    const radios = card.querySelectorAll('input[type="radio"]');
    const idQuestao = card.dataset.questao || "";
    const alternativaCorreta = card.dataset.correta || "";

    radios.forEach(function (radio) {
      radio.addEventListener("change", function () {
        if (erroQuestao) {
          erroQuestao.textContent = "";
        }
      });
    });

    if (!botaoVerificar) {
      return;
    }

    botaoVerificar.addEventListener("click", function () {
      const selecionada = card.querySelector('input[type="radio"]:checked');

      if (!selecionada) {
        if (erroQuestao) {
          erroQuestao.textContent = "Selecione uma alternativa antes de verificar.";
        }
        return;
      }

      if (erroQuestao) {
        erroQuestao.textContent = "";
      }

      opcoes.forEach(function (item) {
        item.classList.remove("opcao-correta", "opcao-incorreta");
        const input = item.querySelector('input[type="radio"]');
        if (!input) {
          return;
        }
        if (input.value === alternativaCorreta) {
          item.classList.add("opcao-correta");
        } else if (input.checked) {
          item.classList.add("opcao-incorreta");
        }
      });

      if (feedback) {
        feedback.hidden = false;
      }

      resultados[idQuestao] = selecionada.value === alternativaCorreta;
      atualizarPlacar();
    });
  });

  atualizarPlacar();
}

function inicializarFlashcards() {
  const botoesFlashcard = document.querySelectorAll(".btn-toggle-flashcard");

  botoesFlashcard.forEach(function (botao) {
    botao.addEventListener("click", function () {
      const card = botao.closest(".card-flashcard");
      if (!card) {
        return;
      }

      const resposta = card.querySelector(".flashcard-resposta");
      if (!resposta) {
        return;
      }

      const vaiMostrar = resposta.hidden;
      resposta.hidden = !vaiMostrar;
      botao.setAttribute("aria-expanded", String(vaiMostrar));
      botao.textContent = vaiMostrar ? "Ocultar resposta" : "Ver resposta";
    });
  });
}

inicializarCasosClinicos();
inicializarQuestoes();
inicializarFlashcards();
