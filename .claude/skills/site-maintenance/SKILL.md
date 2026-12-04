---
name: site-maintenance
description: Manutenção do site pessoal estático (felipiadenildo.github.io) — HTML, CSS e JavaScript puros, sem build e sem framework, publicado via GitHub Pages. Cobre edição de páginas existentes, adição de conteúdo novo, manutenção do padrão bilíngue PT/EN, atualização dos PDFs de currículo e ajustes de estilo respeitando o sistema de design já estabelecido. Use quando o usuário pedir para editar, atualizar, adicionar ou revisar algo no site pessoal, em index.html ou no PDF de cv/.
when_to_use: Disparar em pedidos como "atualiza meu site", "adiciona uma seção nova na home", "troca o CV que está linkado", "ajusta essa página", "isso está quebrando no modo escuro", "cria uma página nova pro site".
---

# Manutenção do Site Pessoal

## Contexto do projeto

Repositório: `felipiadenildo/felipiadenildo.github.io`. HTML, CSS e JavaScript puros — sem build step, sem framework, sem bundler. Publicado direto pelo GitHub Pages a partir da branch `main`.

```
├── index.html      # o site inteiro: uma página, CSS e JS inline
├── assets/         # retrato.jpg
└── cv/             # o CV bilíngue linkado na página
```

Página única desde 12/2026 (historia, blog, listas, content/ e a carta foram removidos
por decisão dele). Não crie páginas novas sem conteúdo real para elas.

Rodar localmente, sem instalar nada:
```bash
python3 -m http.server
```

## Antes de editar

O site evolui entre sessões. Sempre leia o arquivo completo antes de editar — não assuma que a estrutura descrita aqui ainda é 100% exata. Este SKILL.md descreve o padrão observado; o arquivo real é a fonte da verdade.

## Padrão bilíngue (PT/EN)

O site mantém português e inglês na mesma marcação, sem builds separados. Ver [reference-i18n-pattern.md](reference-i18n-pattern.md) para o mecanismo completo. Regra prática: **todo conteúdo novo (texto visível) precisa das duas versões**, `pt` e `en`, com paridade de conteúdo e tom entre elas — não é uma tradução literal, é o mesmo texto reescrito naturalmente em cada idioma (para tom e naturalidade, use a skill `writing-review`/`translate-pt-en` conforme o caso).

## Sistema de design

Não introduza cores, fontes ou espaçamentos novos sem necessidade — o site usa um conjunto fechado de tokens CSS e componentes reutilizáveis, incluindo tema claro/escuro com toggle manual. Ver [reference-design-system.md](reference-design-system.md) para a paleta completa (nas três camadas: claro, escuro automático, escuro forçado pelo toggle), tipografia (as classes de componente ali descritas são da versão anterior a 12/2026).

## Layout e entradas (desde 12/2026)

Barra fixa no topo só com links de seção, idioma e tema (sem nome, sem botão de CV).
Grade de 72rem: coluna lateral `.profile` (foto retangular 3:4, nome, formação, cidade,
e-mail, CV, LinkedIn · GitHub · Blog, idiomas; fixa no desktop se couber na altura) e
`.content` (até 50rem). Ordem: Sobre, Competências, Experiência, Formação, Pesquisa e
projetos, Textos (posts do blog em felipiadenildo.github.io/blog, mais recentes primeiro),
Extensão, Prêmios. Cada item: `.head` com título e `.date` alinhada à direita na mesma
linha, `.org`, bullets ou `.desc`, `.tools` em texto simples. Sem foto redonda, pílulas,
caixas coloridas, coluna de datas, frase de efeito, banner, linha de disponibilidade ou
lista de vagas (decisões dele, 03/12/2026). Frases até 25 palavras, começando pelo que
importa. O JSON-LD (ProfilePage + Person) repete só fatos visíveis na página.
Conteúdo vem de `~/Projects/desk/profile/master-content.md`; fato sem fonte lá não entra.
Ao publicar um post novo no blog, acrescente-o em Textos.
Ao mudar layout, meça por DOM no Chrome headless (sem screenshot): sem rolagem lateral, e
a coluna lateral cabe (`scrollHeight + 72 <= innerHeight`) em 1280x720.

## Currículo (cv/)

Um PDF bilíngue: `cv/felipi-sousa-cv-bilingual.pdf`. A carta saiu do site em 12/2026
(decisão dele); o `sync_cvs.sh` do profile ainda copia a carta, e ela não deve voltar.

Os `.tex` fonte vivem em `cv_and_letters/src/` (raiz do projeto, `~/Projects/desk/profile`,
fora deste repo) e os PDFs compilados em `cv_and_letters/dist/`, nomeados com a
data (`cv-bilingual-AAAA-MM-DD.pdf`). Depois de recompilar, rode `./sync_cvs.sh` na
raiz do projeto — ele acha o PDF datado mais recente sozinho e copia pra cá com o
nome estável que os links da home esperam. Os PDFs em si vêm da skill `latex-cv`.

## Checklist antes de considerar pronto

1. Testou localmente com `python3 -m http.server`?
2. Alternou entre PT e EN e o conteúdo novo aparece nos dois?
3. Conferiu modo claro e escuro, incluindo o toggle manual (não só o automático do sistema)?
4. Se mexeu na barra (`.bar`), os links cabem sem cortar no desktop?
5. Testou o toggle de idioma e o de tema depois de recarregar a página (`localStorage` deve manter as duas preferências)?

Apresente o diff antes de gravar mudanças, especialmente em `index.html` — é a página de entrada usada para recrutadores.

**Nunca faça `git push` (nem publique de qualquer outra forma) sem o "pode ir" explícito do Felipi.** No GitHub Pages, push para `main` é publicação imediata — mostrar o diff e ele aprovar o conteúdo não é a mesma coisa que ele autorizar subir para produção.
