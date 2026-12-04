# StudyVet — Portal de Estudos em Medicina Veterinária

Trabalho prático desenvolvido na disciplina de **Desenvolvimento Web I (RCC0218)**  
**Curso:** Tecnologia em Redes de Computadores — IFC Campus Araquari  
**Estudante:** Jairuzalôn Maguidiel Vieira  

- **Repositório:** https://github.com/Academico-JZ/rcc-ideia
- **Portal publicado (GitHub Pages):** https://academico-jz.github.io/rcc-ideia/

## Páginas e Arquivos

```text
rcc-ideia/
├── index.html          (Início e resumo das disciplinas)
├── conteudos.html      (Resumos com filtro de pesquisa, glossário e tabela)
├── pratica.html        (Casos clínicos, questões comentadas e flashcards)
├── contato.html        (Sobre o projeto, formulário com validação e FAQ)
├── README.md
└── assets/
    ├── css/
    │   └── global.css
    ├── images/
    └── js/
        ├── script.js
        ├── filtro.js
        └── validacao.js
```

## Funcionalidades com JavaScript

### 1. Alternância de Tema Claro e Escuro (`assets/js/script.js`)
- **Objetivo:** Permitir alternar entre modo claro e modo escuro, mantendo a escolha salva no navegador.
- **Páginas:** Todas (`index.html`, `conteudos.html`, `pratica.html` e `contato.html`).
- **Evento:** `click` no botão `#btn-tema`.
- **Elementos manipulados:** `#btn-tema`, `document.body` (classe `tema-escuro` com `classList.toggle`) e `localStorage` (`studyvet-tema`).

### 2. Filtro de Pesquisa de Módulos (`assets/js/filtro.js`)
- **Objetivo:** Filtrar os resumos conforme o termo digitado, ignorando maiúsculas/minúsculas, e avisar quando nenhum módulo for encontrado.
- **Página:** `conteudos.html`.
- **Eventos:** `input` no campo `#busca-conteudo` e `click` em `#btn-resetar-busca`.
- **Elementos manipulados:** `#busca-conteudo`, `#lista-modulos .card` (`hidden`), `#contador-resultados`, `#mensagem-sem-resultados` e `#btn-resetar-busca`.

### 3. Validação do Formulário de Contato (`assets/js/validacao.js`)
- **Objetivo:** Validar nome (mínimo 3 caracteres), e-mail válido e mensagem (mínimo 10 caracteres) antes do envio, exibindo erros próximos aos campos e confirmação na própria página.
- **Página:** `contato.html`.
- **Eventos:** `submit` no `#form-studyvet` (com `preventDefault()`) e `input` para limpar o erro ao corrigir o campo.
- **Elementos manipulados:** `#form-studyvet`, `#campo-nome`, `#campo-email`, `#campo-mensagem` (classe `campo-invalido`), `#erro-nome`, `#erro-email`, `#erro-mensagem` e `#feedback-formulario`.

### Como Testar
1. **Tema:** Clique em **Modo Escuro** no topo e navegue entre as páginas para confirmar que o tema continua ativo.
2. **Filtro (`conteudos.html`):** Digite `IMUNO` para ver 1 módulo, depois `teste123` para ver a mensagem de nenhum resultado e clique em **Mostrar todos os módulos**.
3. **Formulário (`contato.html`):** Envie vazio para ver os erros em cada campo obrigatório; depois preencha nome, e-mail válido e mensagem para ver a confirmação verde na página.

### Dificuldades Encontradas e Soluções
- **Contraste no modo escuro:** Botões primários perderam contraste ao clarear a cor principal no tema escuro; foi criada uma variável `--btn-fundo` específica para manter leitura.
- **Maiúsculas e minúsculas na busca:** A comparação foi padronizada com `toLowerCase()` no termo digitado e no texto dos cards.
- **Validação padrão do navegador:** Foi usado `novalidate` no `<form>` para exibir todas as mensagens personalizadas na própria página.

## Como Executar Localmente

```bash
git clone https://github.com/Academico-JZ/rcc-ideia.git
cd rcc-ideia
python -m http.server 8080
```
Acesse `http://localhost:8080`.
