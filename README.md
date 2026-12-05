# felipiadenildo.github.io

[English](#english) · [Português](#português)

## English

Source for [felipiadenildo.github.io](https://felipiadenildo.github.io), my personal site: one page in English (`/`)
and one in Portuguese (`/pt/`). Built with [Astro](https://astro.build) and published to GitHub Pages by a GitHub
Actions workflow on every push to `main`.

### Where things are

| Path | What it holds |
|---|---|
| `src/data/en.ts`, `src/data/pt.ts` | All page text, one file per language, same shape (`src/data/types.ts`) |
| `src/data/site.ts` | Shared facts: name, links, CV path, reference links to organizations |
| `src/components/Page.astro` | The page structure: top bar, profile column, sections |
| `src/components/Cover.astro` | The drawn project covers (SVG that follows the theme) |
| `src/layouts/Base.astro` | `<head>`: title, description, canonical, hreflang, Open Graph, JSON-LD |
| `src/styles/site.css` | All styles, in page order |
| `src/scripts/site.ts` | Theme switch, copy e-mail, photo dialog, section in view |
| `src/assets/` | Photos and post covers; Astro makes the AVIF/WebP sizes at build time |
| `public/` | Files served as they are: CV PDF, robots.txt, favicon, link preview, Search Console file |
| `scripts/check.sh` | Checks on the built site (SEO tags, text rules, DOM probe in headless Chrome) |
| `scripts/og/` | Source of the link preview image (`bash scripts/og/build.sh`) |

### Common changes

- **Text:** edit `src/data/en.ts` and the same entry in `src/data/pt.ts`.
- **CV:** replace `public/cv/felipi-sousa-cv-bilingual.pdf` (keep the name; links point to it).
- **Blog posts in "Writing":** the `posts` list in both data files, and the cover in `src/assets/posts/<slug>.jpg`.

### Running it locally

Needs Node 22.23 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/
npm run check      # after a build: SEO, text and layout checks (needs Google Chrome)
```

---

## Português

Fonte do [felipiadenildo.github.io](https://felipiadenildo.github.io), meu site pessoal: uma página em inglês (`/`)
e uma em português (`/pt/`). Feito com [Astro](https://astro.build) e publicado no GitHub Pages por um workflow do
GitHub Actions a cada push na `main`.

### Onde fica cada coisa

| Caminho | O que tem |
|---|---|
| `src/data/en.ts`, `src/data/pt.ts` | Todo o texto da página, um arquivo por idioma, mesma estrutura (`src/data/types.ts`) |
| `src/data/site.ts` | Dados comuns: nome, links, caminho do CV, links de referência das organizações |
| `src/components/Page.astro` | A estrutura da página: barra superior, coluna de perfil, seções |
| `src/components/Cover.astro` | As capas desenhadas dos projetos (SVG que acompanha o tema) |
| `src/layouts/Base.astro` | `<head>`: título, descrição, canonical, hreflang, Open Graph, JSON-LD |
| `src/styles/site.css` | Todos os estilos, na ordem da página |
| `src/scripts/site.ts` | Tema, copiar e-mail, foto ampliada, seção visível |
| `src/assets/` | Fotos e capas dos posts; o Astro gera os tamanhos AVIF/WebP na build |
| `public/` | Arquivos servidos como estão: PDF do CV, robots.txt, favicon, prévia de link, arquivo do Search Console |
| `scripts/check.sh` | Checagens do site gerado (tags de SEO, regras de texto, sonda de DOM no Chrome headless) |
| `scripts/og/` | Fonte da imagem de prévia de link (`bash scripts/og/build.sh`) |

### Mudanças comuns

- **Texto:** edite `src/data/en.ts` e a mesma entrada em `src/data/pt.ts`.
- **CV:** substitua `public/cv/felipi-sousa-cv-bilingual.pdf` (mantenha o nome; os links apontam para ele).
- **Posts em "Textos":** a lista `posts` nos dois arquivos de dados e a capa em `src/assets/posts/<slug>.jpg`.

### Rodando localmente

Precisa do Node 22.23 ou mais novo.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # gera dist/
npm run check      # depois da build: checagens de SEO, texto e layout (precisa do Google Chrome)
```
