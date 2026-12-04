# StudyVet — Portal de Apoio aos Estudos em Medicina Veterinária

Trabalho prático desenvolvido na disciplina de **Desenvolvimento Web I (RCC0218)**  
**Curso:** Tecnologia em Redes de Computadores — IFC Campus Araquari  
**Estudante:** Jairuzalôn Maguidiel Vieira  

- **Repositório:** https://github.com/Academico-JZ/rcc-ideia
- **Portal publicado (Vercel):** https://rcc-ideia.vercel.app/
- **Portal publicado (GitHub Pages):** https://academico-jz.github.io/rcc-ideia/

---

## 1. Sobre o Projeto

O **StudyVet** é um portal educativo criado com HTML5 semântico, CSS3 (Flexbox) e JavaScript puro. O objetivo é reunir resumos organizados, casos clínicos fictícios, questões comentadas e um formulário de diagnóstico de estudos para estudantes de Medicina Veterinária.

---

## 2. Estrutura do Site (Mapa de Páginas)

O portal possui 4 páginas ligadas pelo menu de navegação:

- **Início (`index.html`):** Apresentação do portal, organização do material e resumo das disciplinas.
- **Resumos das Matérias (`conteudos.html`):** Catálogo de módulos com busca e filtros, leitor de amostra aberta, bloco de notas pessoais, quadros comparativos e glossário lateral.
- **Exercícios & Casos (`pratica.html`):** Casos clínicos simulados com feedback ocultável, banco de questões com correção e flashcards de revisão.
- **Dúvidas & Contato (`contato.html`):** Apresentação pedagógica, formulário de diagnóstico e contato com validação e perguntas frequentes.

---

## 3. Organização dos Arquivos

```text
rcc-ideia/
├── index.html
├── conteudos.html
├── pratica.html
├── contato.html
├── README.md
└── assets/
    ├── css/
    │   ├── global.css      (entrypoint Atomic Design)
    │   ├── tokens.css      (variáveis de cores, espaçamento e tema escuro)
    │   ├── base.css        (reset, tipografia e container único)
    │   ├── atoms.css       (botões, tags, badges e campos)
    │   ├── molecules.css   (filtros, blocos de notas, opções e formulário)
    │   ├── organisms.css   (cabeçalho, hero, cards, leitor e rodapé)
    │   └── templates.css   (CSS Grid simétrico e responsividade)
    ├── images/
    │   └── ...
    └── js/
        ├── script.js
        ├── filtro.js
        ├── pratica.js
        └── validacao.js
```

---

## Funcionalidades com JavaScript

### 1. Alternância de Tema Claro/Escuro e Botão Voltar ao Topo (`assets/js/script.js`)
- **Objetivo:** Permitir que o usuário alterne entre o modo claro e o modo escuro mantendo a escolha salva no navegador, além de oferecer retorno rápido ao topo após rolar a página.
- **Páginas:** Todas (`index.html`, `conteudos.html`, `pratica.html` e `contato.html`).
- **Eventos utilizados:** `click` (no botão de tema e no botão de voltar ao topo) e `scroll` (na janela).
- **Elementos manipulados:** `#btn-tema`, `document.body` (classe `tema-escuro`), `localStorage` (`studyvet-tema`) e `#btn-topo` (propriedade `hidden`).

### 2. Filtro de Pesquisa, Filtros por Tag e Bloco de Notas (`assets/js/filtro.js`)
- **Objetivo:** Filtrar em tempo real os módulos da biblioteca por palavra-chave, disciplina e nível de dificuldade, informando quando não houver resultados. Também salva automaticamente as anotações do estudante no navegador.
- **Página:** `conteudos.html`.
- **Eventos utilizados:** `input` (campo de busca e bloco de notas) e `click` (botões de disciplina, dificuldade, limpar filtros e limpar notas).
- **Elementos manipulados:** `#busca-conteudo`, botões `[data-disciplina]` e `[data-nivel]`, cards `#lista-modulos .card-apostila` (`hidden`), `#contador-resultados`, `#mensagem-sem-resultados`, `#btn-limpar-filtros`, `#btn-resetar-busca`, `#bloco-notas`, `#status-notas` e `#btn-limpar-notas`.

### 3. Validação do Formulário e Contador de Caracteres (`assets/js/validacao.js`)
- **Objetivo:** Validar os campos obrigatórios do formulário de diagnóstico e contato antes do envio, exibir mensagens de erro próximas a cada campo com problema e mostrar uma confirmação com trilha sugerida na própria página quando tudo estiver correto.
- **Página:** `contato.html`.
- **Eventos utilizados:** `submit` (no formulário), `input` (nome, e-mail e mensagem) e `change` (semestre e rádios de nível).
- **Elementos manipulados:** `#form-studyvet`, `#campo-nome`, `#campo-email`, `#campo-semestre`, `input[name="nivel-dominio"]`, `#campo-mensagem`, `#contador-caracteres`, `#erro-nome`, `#erro-email`, `#erro-semestre`, `#erro-nivel`, `#erro-mensagem` e `#feedback-formulario`.

### 4. Interatividade em Casos Clínicos, Questões e Flashcards (`assets/js/pratica.js`)
- **Objetivo:** Esconder as respostas inicialmente para estimular o estudo ativo, permitindo revelar o feedback dos casos clínicos, corrigir questões de múltipla escolha com placar e virar flashcards de revisão.
- **Página:** `pratica.html`.
- **Eventos utilizados:** `click` (botões de feedback, verificação de questão e flashcards) e `change` (rádios das questões).
- **Elementos manipulados:** `.btn-toggle-feedback`, `.card-caso-clinico .feedback-educacional`, `.btn-verificar-questao`, `.card-questao`, `.opcao-item` (classes `opcao-correta` e `opcao-incorreta`), `#placar-questoes`, `.btn-toggle-flashcard` e `.flashcard-resposta`.

---

### Como Testar

1. **Tema escuro e botão de topo:** Clique em **Modo Escuro** no cabeçalho de qualquer página e navegue para outra página para confirmar que o tema continua escuro. Role a página para baixo para ver o botão **↑ Topo** aparecer no canto inferior direito.
2. **Filtro em `conteudos.html`:** Digite termos como `neutrofilo` ou `IMUNO` na busca, clique em uma disciplina (ex.: `Bioquímica`) e depois combine com `Introdutório` para testar o aviso de **Nenhum módulo encontrado**. Clique em **Mostrar todos os módulos** para restaurar a lista. Escreva algo no **Bloco de Notas** e recarregue a página para conferir que o texto ficou salvo.
3. **Prática em `pratica.html`:** Clique em **Mostrar feedback educacional** nos casos clínicos. Nas questões, clique em **Verificar resposta** sem marcar nada para ver o aviso e depois selecione uma alternativa para conferir o destaque verde/vermelho e o placar. Nos flashcards, clique em **Ver resposta**.
4. **Formulário em `contato.html`:** Clique em **Enviar Diagnóstico & Mensagem** com os campos vazios para ver as mensagens de erro abaixo de cada campo obrigatório. Depois preencha nome (mín. 3 letras), e-mail válido, semestre, nível e mensagem (mín. 10 caracteres), observando o contador de caracteres, e envie para ver a caixa verde de confirmação na própria página.

---

## Dificuldades Encontradas e Soluções Adotadas

- **Contraste no modo escuro:** Alguns componentes (botões primários, flashcards e rodapé) usavam a mesma variável `--cor-primaria` dos títulos. Ao inverter a variável para verde claro no modo escuro, o texto branco desses botões perdeu contraste. A solução foi manter fundos escuros específicos para botões, flashcards e rodapé dentro de `body.tema-escuro`.
- **Conflito com a validação nativa do navegador:** O atributo `required` do HTML5 mostrava apenas o balão padrão do navegador e impedia a execução do `submit` para exibir todas as mensagens personalizadas na página. A solução foi adicionar `novalidate` na tag `<form>` e tratar todas as regras no `validacao.js`.
- **Combinação de busca e filtros por botão:** Filtrar só pelo campo de texto apagava o efeito dos botões de disciplina e dificuldade. A solução foi centralizar os três critérios (texto digitado, `data-disciplina` e `data-nivel`) em uma única função `aplicarFiltros()`, normalizando acentos e maiúsculas/minúsculas.

---

## 4. Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Academico-JZ/rcc-ideia.git
   ```
2. Entre na pasta do projeto e abra com a extensão **Live Server** do VS Code ou rode um servidor local:
   ```bash
   python -m http.server 8080
   ```
3. Acesse `http://localhost:8080` no navegador.
