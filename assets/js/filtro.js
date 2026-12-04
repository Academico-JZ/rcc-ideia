// Filtro de pesquisa dos módulos (conteudos.html)
function inicializarFiltro() {
  const busca = document.querySelector("#busca-conteudo");
  const cards = document.querySelectorAll("#lista-modulos .card");
  const contador = document.querySelector("#contador-resultados");
  const vazio = document.querySelector("#mensagem-sem-resultados");
  const btnResetar = document.querySelector("#btn-resetar-busca");

  if (!busca || cards.length === 0) return;

  function filtrarModulos() {
    const termo = busca.value.trim().toLowerCase();
    let visiveis = 0;

    cards.forEach(function (card) {
      const encontrou = card.textContent.toLowerCase().includes(termo);
      card.hidden = !encontrou;
      if (encontrou) visiveis++;
    });

    if (contador) contador.textContent = `Exibindo ${visiveis} de ${cards.length} módulos`;
    if (vazio) vazio.hidden = visiveis > 0;
  }

  busca.addEventListener("input", filtrarModulos);

  if (btnResetar) {
    btnResetar.addEventListener("click", function () {
      busca.value = "";
      filtrarModulos();
      busca.focus();
    });
  }
}

inicializarFiltro();
