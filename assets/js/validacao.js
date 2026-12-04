// Validação do formulário de contato (contato.html)
function definirErro(campo, elementoErro, mensagem) {
  if (campo) {
    campo.classList.toggle("campo-invalido", Boolean(mensagem));
    if (mensagem) campo.setAttribute("aria-invalid", "true");
    else campo.removeAttribute("aria-invalid");
  }
  if (elementoErro) elementoErro.textContent = mensagem;
}

function inicializarValidacao() {
  const form = document.querySelector("#form-studyvet");
  if (!form) return;

  const nome = document.querySelector("#campo-nome");
  const email = document.querySelector("#campo-email");
  const mensagem = document.querySelector("#campo-mensagem");
  const erroNome = document.querySelector("#erro-nome");
  const erroEmail = document.querySelector("#erro-email");
  const erroMensagem = document.querySelector("#erro-mensagem");
  const feedback = document.querySelector("#feedback-formulario");

  function validarNome() {
    const valor = nome.value.trim();
    if (valor.length < 3) {
      definirErro(nome, erroNome, valor === "" ? "Informe seu nome." : "Mínimo de 3 caracteres.");
      return false;
    }
    definirErro(nome, erroNome, "");
    return true;
  }

  function validarEmail() {
    const valor = email.value.trim();
    const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    if (!valido) {
      definirErro(email, erroEmail, valor === "" ? "Informe seu e-mail." : "Digite um e-mail válido.");
      return false;
    }
    definirErro(email, erroEmail, "");
    return true;
  }

  function validarMensagem() {
    const valor = mensagem.value.trim();
    if (valor.length < 10) {
      definirErro(mensagem, erroMensagem, valor === "" ? "Escreva uma mensagem." : "Mínimo de 10 caracteres.");
      return false;
    }
    definirErro(mensagem, erroMensagem, "");
    return true;
  }

  nome.addEventListener("input", function () { if (erroNome.textContent) validarNome(); });
  email.addEventListener("input", function () { if (erroEmail.textContent) validarEmail(); });
  mensagem.addEventListener("input", function () { if (erroMensagem.textContent) validarMensagem(); });

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const ok = validarNome() & validarEmail() & validarMensagem();

    if (!ok) {
      if (feedback) feedback.hidden = true;
      const primeiroInvalido = form.querySelector(".campo-invalido");
      if (primeiroInvalido) primeiroInvalido.focus();
      return;
    }

    if (feedback) {
      feedback.textContent = `Obrigado, ${nome.value.trim()}! Sua mensagem foi validada e enviada com sucesso (${email.value.trim()}).`;
      feedback.hidden = false;
    }
    form.reset();
  });
}

inicializarValidacao();
