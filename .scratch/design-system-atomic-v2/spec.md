---
title: Design System em Atomic Design e Correção de Alinhamento Global (StudyVet V2)
label: ready-for-agent
date: 2026-12-04
status: ready-for-agent
---

## Problem Statement

O portal StudyVet apresenta quebras visuais e de consistência estrutural entre páginas:
1. Na página da biblioteca de conteúdos, o bloco principal com barra lateral ultrapassa a largura máxima da barra de navegação superior e do rodapé em telas largas, quebrando o alinhamento vertical das bordas do site.
2. As grades de módulos usam Flexbox com crescimento automático, fazendo os cards da última linha esticarem e ficarem muito mais largos do que os cards das linhas anteriores.
3. A página inicial usa classes de grade, ícones, tags e metadados que não possuem regras correspondentes na folha de estilos.
4. Há estilos inline espalhados pelas quatro páginas HTML, além de regras antigas sem uso na folha de estilos única.
5. No tema escuro, selos e tags perdem contraste de leitura e a folha de estilos está concentrada em um único arquivo sem separação por camadas.

## Solution

Reorganizar todo o sistema visual do StudyVet seguindo Atomic Design (Tokens, Base, Atoms, Molecules, Organisms e Templates), mantendo um ponto de entrada único para os documentos HTML. Definir uma largura máxima única e inviolável para barra de navegação, seções principais e rodapé, substituir as grades flexíveis assimétricas por CSS Grid uniforme, corrigir o contraste de cores no tema claro e no tema escuro e remover estilos inline e classes sem uso.

## User Stories

1. As a student on a wide desktop screen, I want every section in the main content and footer to share the exact same maximum width and horizontal edges as the navigation bar, so that the layout stays aligned from top to bottom.
2. As a student browsing the content library, I want all module cards to keep the same column width across every row, so that incomplete rows do not stretch cards disproportionately.
3. As a student viewing the home page, I want the organization pillars and subject cards to render in balanced grids with visible icons, tags, and metadata, so that the visual hierarchy matches the rest of the portal.
4. As a student using dark mode, I want badges, tags, form inputs, error messages, flashcards, and buttons to maintain clear text contrast, so that everything stays readable without eye strain.
5. As a student switching between light and dark modes across pages, I want the selected theme to persist and apply consistently to headers, cards, tables, alerts, and footers.
6. As a student using a tablet or smartphone, I want grids and sidebars to stack cleanly without horizontal overflow, so that I can read summaries and answer questions on small screens.
7. As a student interacting with filters, study notes, clinical cases, practice questions, flashcards, and the contact form, I want all JavaScript interactions to continue working without console errors after the design system refactor.
8. As a maintainer of the portal, I want styles separated into clear Atomic Design layers without inline style attributes or dead rules, so that future updates do not introduce regressions.

## Implementation Decisions

- **Arquitetura em camadas de Atomic Design:** dividir a folha de estilos global em seis camadas carregadas em ordem determinística por um ponto de entrada único:
  - **Tokens:** variáveis de cor para tema claro e tema escuro, tipografia, escala de espaçamento, raios de borda, sombras e medidas canônicas de layout (largura máxima do container principal, largura da barra lateral e largura máxima de leitura).
  - **Base:** reset de box model, tipografia padrão, foco visível acessível, regra global de ocultação para elementos marcados como ocultos e definição única do container principal centralizado.
  - **Atoms:** botões e variações de tamanho e cor, selos e tags de categoria com tokens de contraste próprios para os dois temas, ícones de marca e pilares, campos de texto, seleção, busca, rótulos e mensagens de erro.
  - **Molecules:** barra de navegação, grupo de selos e botões iniciais, cabeçalho e rodapé de cards, grupos de filtros, barra de contagem de resultados, caixa de estado vazio, bloco de anotações, itens de glossário, alertas educacionais, alternativas de questões com estados de acerto e erro, grupos de formulário e contêiner de tabelas comparativas.
  - **Organisms:** cabeçalho fixo, seção hero, cartão de prévia, barra de busca e filtros, cards de pilares e módulos, leitor de amostra aberta, barra lateral de glossário, cards de casos clínicos, questões comentadas, flashcards, contêiner de formulário, cards de perguntas frequentes e rodapé.
  - **Templates:** grades de página em CSS Grid para pilares, disciplinas, catálogo de módulos, layout com barra lateral, flashcards e colunas do rodapé, além dos pontos de quebra responsivos para tablet e celular.
- **Invariante de largura de container e Bento Grid:** nenhuma regra de template ou organismo pode sobrescrever a largura máxima do container canônico; todas as páginas usam mosaicos Bento Grid alinhados aos 1200px da barra de navegação (incluindo destaque dinâmico de duas colunas quando há número ímpar de módulos filtrados e nivelamento exato de topo entre o catálogo e o glossário lateral).
- **Limpeza estrutural:** remover classes órfãs herdadas da primeira versão e substituir estilos inline nos documentos HTML por classes semânticas das camadas de templates, organismos e moléculas, preservando integralmente todos os identificadores e atributos de dados usados pelos scripts JavaScript.

## Testing Decisions

- **Seam única de validação:** auditoria externa no navegador real sobre as quatro páginas servidas via HTTP em três larguras de tela (desktop 1440px, tablet 768px e celular 375px), nos temas claro e escuro.
- **Comportamentos externos verificados:**
  - Alinhamento geométrico: todo container dentro do conteúdo principal e do rodapé respeita a largura máxima de 1200px e possui as mesmas coordenadas horizontais esquerda e direita da barra de navegação.
  - Simetria de grade: todos os cards de módulos e flashcards em uma mesma grade mantêm largura uniforme entre linhas.
  - Integridade visual e responsiva: zero overflow horizontal em todas as larguras testadas, contraste legível nos dois temas e zero erros no console do navegador.
  - Regressão funcional: alternância e persistência de tema, filtro combinado com aviso de nenhum resultado, salvamento automático de notas, validação de formulário e interatividade de prática continuam operando sem falhas.

## Out of Scope

- Uso de frameworks CSS externos, pré-processadores ou ferramentas de build.
- Implementação de backend, banco de dados ou envio real de e-mails no formulário.
- Alteração das regras de negócio já definidas para as funcionalidades JavaScript da Versão 2.

## Further Notes

- Entrega acadêmica da disciplina Desenvolvimento Web I (RCC0218) com prazo hoje às 22:00.
- Fluxo de entrega via GitFlow (feature branch para develop, e develop para main) com validação final nos ambientes publicados (Vercel e GitHub Pages) antes da submissão no Google Classroom.
