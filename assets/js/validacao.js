// StudyVet - Validação do formulário de diagnóstico e contato (contato.html)

function mostrarErro(campo, elementoErro, mensagem) {
  if (campo) {
    campo.classList.add("campo-invalido");
    campo.setAttribute("aria-invalid", "true");
  }
  if (elementoErro) {
    elementoErro.textContent = mensagem;
  }
}

function limparErro(campo, elementoErro) {
  if (campo) {
    campo.classList.remove("campo-invalido");
    campo.removeAttribute("aria-invalid");
  }
  if (elementoErro) {
    elementoErro.textContent = "";
  }
}

function inicializarFormularioContato() {
  const formulario = document.querySelector("#form-studyvet");
  if (!formulario) {
    return;
  }

  const campoNome = document.querySelector("#campo-nome");
  const campoEmail = document.querySelector("#campo-email");
  const campoSemestre = document.querySelector("#campo-semestre");
  const radiosNivel = document.querySelectorAll('input[name="nivel-dominio"]');
  const checkboxesArea = document.querySelectorAll('input[name="dificuldade"]');
  const campoMensagem = document.querySelector("#campo-mensagem");
  const contadorCaracteres = document.querySelector("#contador-caracteres");
  const feedbackFormulario = document.querySelector("#feedback-formulario");

  const erroNome = document.querySelector("#erro-nome");
  const erroEmail = document.querySelector("#erro-email");
  const erroSemestre = document.querySelector("#erro-semestre");
  const erroNivel = document.querySelector("#erro-nivel");
  const erroMensagem = document.querySelector("#erro-mensagem");

  function validarNome() {
    const valor = campoNome.value.trim();
    if (valor === "") {
      mostrarErro(campoNome, erroNome, "Informe seu nome completo.");
      return false;
    }
    if (valor.length < 3) {
      mostrarErro(campoNome, erroNome, "O nome deve ter pelo menos 3 caracteres.");
      return false;
    }
    limparErro(campoNome, erroNome);
    return true;
  }

  function validarEmail() {
    const valor = campoEmail.value.trim();
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (valor === "") {
      mostrarErro(campoEmail, erroEmail, "Informe seu e-mail universitário.");
      return false;
    }
    if (!padraoEmail.test(valor)) {
      mostrarErro(campoEmail, erroEmail, "Digite um e-mail válido (ex: nome@universidade.edu.br).");
      return false;
    }
    limparErro(campoEmail, erroEmail);
    return true;
  }

  function validarSemestre() {
    if (campoSemestre.value === "") {
      mostrarErro(campoSemestre, erroSemestre, "Selecione o semestre atual do curso.");
      return false;
    }
    limparErro(campoSemestre, erroSemestre);
    return true;
  }

  function validarNivel() {
    const nivelSelecionado = document.querySelector('input[name="nivel-dominio"]:checked');
    if (!nivelSelecionado) {
      mostrarErro(null, erroNivel, "Escolha seu nível de domínio nas disciplinas de base.");
      return false;
    }
    limparErro(null, erroNivel);
    return true;
  }

  function validarMensagem() {
    const valor = campoMensagem.value.trim();
    if (valor === "") {
      mostrarErro(campoMensagem, erroMensagem, "Escreva uma mensagem, dúvida ou sugestão.");
      return false;
    }
    if (valor.length < 10) {
      mostrarErro(campoMensagem, erroMensagem, "A mensagem deve ter pelo menos 10 caracteres.");
      return false;
    }
    if (valor.length > 500) {
      mostrarErro(campoMensagem, erroMensagem, "A mensagem não pode ultrapassar 500 caracteres.");
      return false;
    }
    limparErro(campoMensagem, erroMensagem);
    return true;
  }

  function atualizarContador() {
    if (!contadorCaracteres || !campoMensagem) {
      return;
    }
    const total = campoMensagem.value.length;
    contadorCaracteres.textContent = `${total} / 500 caracteres`;
    contadorCaracteres.classList.toggle("contador-alerta", total >= 450);
  }

  function obterAreasSelecionadas() {
    const lista = [];
    checkboxesArea.forEach(function (checkbox) {
      if (checkbox.checked) {
        const rotulo = checkbox.parentElement ? checkbox.parentElement.textContent.trim() : checkbox.value;
        lista.push(rotulo);
      }
    });
    return lista;
  }

  function montarRecomendacao(semestreNumero, nivelValor) {
    if (nivelValor === "iniciante" || semestreNumero <= 3) {
      return "Comece pelos resumos de Imunologia Veterinária e Bioquímica Comparada na Biblioteca e use o bloco de notas para revisar os termos do glossário.";
    }
    if (nivelValor === "intermediario" || semestreNumero <= 6) {
      return "Foque nos módulos de Farmacologia Clínica e Patologia Geral e resolva os dois casos clínicos simulados na página de Exercícios.";
    }
    return "Priorize o Banco de Questões Comentadas e os Flashcards de revisão rápida para consolidar o raciocínio clínico.";
  }

  function exibirConfirmacao(nome, email, semestreTexto, recomendacao, areas) {
    if (!feedbackFormulario) {
      return;
    }

    feedbackFormulario.textContent = "";

    const titulo = document.createElement("h3");
    titulo.textContent = "Diagnóstico e mensagem registrados com sucesso";

    const resumo = document.createElement("p");
    resumo.textContent = `Obrigado, ${nome}. Registramos seu contato (${email}) para o ${semestreTexto}.`;

    const textoTrilha = document.createElement("p");
    textoTrilha.textContent = `Trilha sugerida: ${recomendacao}`;

    feedbackFormulario.appendChild(titulo);
    feedbackFormulario.appendChild(resumo);
    feedbackFormulario.appendChild(textoTrilha);

    if (areas.length > 0) {
      const tituloAreas = document.createElement("p");
      tituloAreas.textContent = `Áreas priorizadas: ${areas.join(", ")}.`;
      feedbackFormulario.appendChild(tituloAreas);
    }

    const botaoFechar = document.createElement("button");
    botaoFechar.type = "button";
    botaoFechar.className = "btn btn-sm btn-secundario";
    botaoFechar.textContent = "Fechar aviso";
    botaoFechar.addEventListener("click", function () {
      feedbackFormulario.hidden = true;
    });

    feedbackFormulario.appendChild(botaoFechar);
    feedbackFormulario.hidden = false;
  }

  campoNome.addEventListener("input", validarNome);
  campoEmail.addEventListener("input", validarEmail);
  campoSemestre.addEventListener("change", validarSemestre);
  radiosNivel.forEach(function (radio) {
    radio.addEventListener("change", validarNivel);
  });
  campoMensagem.addEventListener("input", function () {
    atualizarContador();
    if (erroMensagem.textContent !== "") {
      validarMensagem();
    }
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nomeOk = validarNome();
    const emailOk = validarEmail();
    const semestreOk = validarSemestre();
    const nivelOk = validarNivel();
    const mensagemOk = validarMensagem();

    if (!nomeOk || !emailOk || !semestreOk || !nivelOk || !mensagemOk) {
      if (feedbackFormulario) {
        feedbackFormulario.hidden = true;
      }

      if (!nomeOk) {
        campoNome.focus();
      } else if (!emailOk) {
        campoEmail.focus();
      } else if (!semestreOk) {
        campoSemestre.focus();
      } else if (!nivelOk && radiosNivel.length > 0) {
        radiosNivel[0].focus();
      } else if (!mensagemOk) {
        campoMensagem.focus();
      }
      return;
    }

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const semestreNumero = Number(campoSemestre.value);
    const semestreTexto = campoSemestre.options[campoSemestre.selectedIndex].textContent;
    const nivelMarcado = document.querySelector('input[name="nivel-dominio"]:checked');
    const nivelValor = nivelMarcado ? nivelMarcado.value : "iniciante";
    const areas = obterAreasSelecionadas();
    const recomendacao = montarRecomendacao(semestreNumero, nivelValor);

    exibirConfirmacao(nome, email, semestreTexto, recomendacao, areas);
    formulario.reset();
    atualizarContador();
  });

  atualizarContador();
}

inicializarFormularioContato();
