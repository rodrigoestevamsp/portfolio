# Design System — rodrigoestevam.co

Sistema visual do portfolio. Tema escuro, tipografia grande e silenciosa, uma cor de texto quente sobre quase-preto, movimento discreto.

**Fontes da verdade**
| Arquivo | Papel |
|---|---|
| `src/app/globals.css` (`:root`) | Tokens usados pelo código. **É a referência.** |
| `design-tokens.json` | Os mesmos tokens no formato W3C Design Tokens, para importar no Figma (Tokens Studio ou variáveis). |
| `src/lib/constants.ts` | Curvas e presets de animação usados pelo Framer Motion. |
| `DESIGN_SYSTEM.md` | Este documento: o que cada token é e quando usar. |
| [Figma: rodrigoestevam.co — Design System](https://www.figma.com/design/UAeMOgB0hTOpp3A2O25Oen) | Variáveis (Color, Dimension, Layout e Typography com modos Desktop/Mobile), 15 estilos de texto, sombra, páginas Foundations e Image Map, e componentes (Button, Link, Nav, Hero, Timeline Row, Footer). |

Mudou um token? Atualize o código, este documento, `bun run tokens` e a variável correspondente no Figma.

---

## Princípios

1. **Tipografia faz o trabalho.** Sem ícones decorativos, sem cores de destaque. Hierarquia vem de tamanho, peso e opacidade.
2. **Tudo em minúsculas.** O `body` aplica `text-transform: lowercase`. Escreva o texto normalmente no código (com maiúsculas corretas); a interface baixa sozinha.
3. **Uma margem só.** Toda seção usa `--page-gutter` dos dois lados. Nada começa fora dessa linha.
4. **Nenhum valor solto.** Cor, tamanho, espaço, raio e sombra vêm de um token. Se faltar um, crie o token aqui antes de usar.
5. **Movimento serve à leitura.** Entradas curtas de baixo para cima, uma vez só. Respeitar `prefers-reduced-motion`.

---

## Cores

Tema único, escuro.

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#141414` | Fundo da página, texto de botões claros |
| `--color-surface` | `#1f1f1f` | Painéis e áreas atrás de imagens que ainda carregam |
| `--color-text` | `#ece8df` | Texto principal, fundo de botões (off-white quente) |
| `--color-text-warm` | `#f6f4f0` | Hover de botões claros |
| `--color-text-muted` | `rgba(236,232,223,.6)` | Texto secundário: cargos, descrições, legendas, metadados |
| `--color-overlay-sm` | `rgba(236,232,223,.12)` | Linhas divisórias e bordas |
| `--color-nav-bg` | `rgba(20,20,20,.9)` | Fundo da nav fixa |
| `--color-white` | `#ffffff` | Texto sobre fotos e vídeos |
| `--color-scrim` | `rgba(20,20,20,.88)` | Degradê atrás de texto sobre foto (legenda do retrato) |

Regras
- Texto sempre `--color-text` ou `--color-text-muted`. Não há terceira cor de texto.
- Divisórias sempre 1px de `--color-overlay-sm`.
- `Results` é o único bloco invertido: fundo `--color-white`, todo o texto em `--color-bg` e divisórias de `--color-bg` a 15%.
- Cores de marca de um case ficam no CSS do componente do case, não aqui.

---

## Tipografia

**Família:** Inter (via `next/font`, eixo `opsz`). Em tamanhos grandes o navegador usa o corte **Inter Display** sozinho (`font-optical-sizing: auto`).

| Token | Valor |
|---|---|
| `--font-family` | Inter, sans-serif |
| `--font-family-name` | igual a `--font-family` (reservado para o nome no hero) |

### Pesos
| Token | Valor | Uso |
|---|---|---|
| `--font-weight-reg` | 400 | Parágrafos longos (bio), descrições |
| `--font-weight-med` | 500 | Corpo padrão, links, botões, legendas |
| `--font-weight-sbd` | 600 | Nome no hero |
| `--font-weight-bld` | 700 | Títulos display ("my experience", "together.", anos) |

### Escala
| Token | Valor | Uso |
|---|---|---|
| `--text-display-xl` | `clamp(56px, 13vw, 225px)` | Nome no hero |
| `--text-display-lg` | `clamp(52px, 8vw, 104px)` | Títulos de seção grandes, CTA do footer |
| `--text-heading-lg` | 32px | Subtítulos ("let's work") |
| `--text-body-lg` | 24px | Texto de destaque |
| `--text-body-md` | 20px | Corpo padrão do `body`, botões |
| `--text-body-sm` | 16px | Corpo menor, links de navegação |
| `--text-caption` | 14px | Legendas de foto |
| `--text-meta` | 13px | Copyright, letras miúdas |
| `--text-label` | 12px | Categoria e ano nos cards |

### Espaçamento entre letras
| Token | Valor | Uso |
|---|---|---|
| `--tracking-display` | -0.06em | Tudo em `display-*` |
| `--tracking-tight` | -0.04em | Títulos médios, botões |
| `--tracking-tag` | -0.03em | Labels e meta |
| `--tracking-normal` | -0.02em | Corpo |

### Altura de linha
| Token | Valor | Uso |
|---|---|---|
| `--leading-display` | 0.9em | Títulos display |
| `--leading-body` | 1.2em | Corpo curto (padrão do `body`) |

Parágrafos longos (bio, descrições) usam 1.5–1.55 no próprio componente.

---

## Espaçamento

Escala de 10 passos. Use o passo, não o pixel.

| Token | Valor | | Token | Valor |
|---|---|---|---|---|
| `--space-1` | 10px | | `--space-6` | 28px |
| `--space-2` | 12px | | `--space-7` | 32px |
| `--space-3` | 16px | | `--space-8` | 40px |
| `--space-4` | 20px | | `--space-9` | 60px |
| `--space-5` | 24px | | `--space-10` | 80px |

Espaços verticais de seção que crescem com a tela usam `clamp()` no componente (ex.: `clamp(80px, 10vw, 160px)`).

---

## Layout

| Token | Valor | Uso |
|---|---|---|
| `--page-gutter` | `clamp(24px, 5vw, 80px)` | Margem lateral de **toda** seção: nav, hero, bio, experiência, footer. 24px no celular, 72px em 1440px, 80px no máximo. |
| `--container-content` | 1660px | Largura máxima do conteúdo das páginas do portfolio (cases, grid) |
| `--grid-gap` | 24px | Espaço entre cards no grid de projetos |

**Breakpoint:** um só, `max-width: 809px` (celular). Acima disso, layout de desktop.

**Nav:** fixa, 64px de altura, largura total, logo alinhado à `--page-gutter`.

---

## Forma e elevação

| Token | Valor | Uso |
|---|---|---|
| `--radius-chip` | 4px | Botões de filtro |
| `--radius-button` | 10px | Botões |
| `--radius-card-lg` | 11px | Cards de projeto e mídia |
| `--shadow-float` | `0 40px 100px rgba(0,0,0,.5), 0 8px 24px rgba(0,0,0,.3)` | Card flutuando sobre foto (bloco overlay dos cases) |

---

## Movimento

**CSS (hover, cor):**
| Token | Valor |
|---|---|
| `--ease-out` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| `--duration-fast` | 0.2s — hover, cor, sublinhado |
| `--duration-normal` | 0.4s — linhas que crescem |

**Framer Motion (`src/lib/constants.ts`):**
| Preset | Movimento | Uso |
|---|---|---|
| `EASE_OUT` | mesma curva do CSS | Padrão de todas as entradas |
| `REVEAL_SUBTLE` | sobe 10px, 0.4s | Textos pequenos, meta |
| `REVEAL_STANDARD` | sobe 120px, 0.7s | Blocos e cards |
| `REVEAL_DRAMATIC` | sobe 1500px, 1.1s | Título de página (work, contact) |
| `STAGGER_*` | 0.08s entre itens | Listas e grids |

Padrões
- **Entrada de texto:** opacidade 0→1 e 20px→0 em 0.7s com `EASE_OUT`, uma vez (`viewport: { once: true }`).
- **Nome no hero:** cada palavra sobe por trás de uma máscara (`clip-path`), 0.9s, 0.12s de atraso entre palavras.
- **Hover do nome (splash):** distorção líquida em WebGL (`LiquidName`), só com mouse e sem `prefers-reduced-motion`.
- **Hero dos cases:** imagem fixa, o conteúdo sobe por cima (cortina) e a imagem desce 7svh.

---

## Imagens

Mapa de todas as imagens do site. Exporte **no tamanho exato** da tabela: o Next.js gera as versões menores (AVIF/WebP) sozinho. Fonte original do mapa: `03_portfolio/Portfolio Image Map.html`.

### Proporções
| Proporção | Tamanho de exportação | Onde |
|---|---|---|
| **3:2** | 1800 × 1200 | Thumbnail do card de projeto |
| **16:9** | 3200 × 1800 | Hero do case, bloco full, fundo dos blocos overlay |
| **4:3** | 1600 × 1200 | Card dos blocos overlay, blocos feature |
| **3:4** | 1600 × 2133 | Blocos split (dois retratos lado a lado) |
| **3:4** | 3024 × 4032 | Retrato do about / splash |

### Por projeto
Cada projeto tem 10 imagens em `public/images/projects/<slug>/`. Projetos: decathlon-brand-identity, decathlon-campaign, brand-project, geekie, reframe-pixelate, reframe-wood-shade, reframe-zoom-blur.

| Arquivo | Página | Bloco | Posição | Tamanho |
|---|---|---|---|---|
| `thumbnail.png` | `/work` (grid) | project-card | imagem do card | 1800 × 1200 |
| `hero.png` | `/work/<slug>` | hero | tela cheia (100svh, cover, parallax), q95 | 3200 × 1800 |
| `overlay-bg.png` | `/work/<slug>` | overlay | fundo | 3200 × 1800 |
| `overlay-card.png` | `/work/<slug>` | overlay | card na frente | 1600 × 1200 |
| `split-left.png` | `/work/<slug>` | split | coluna esquerda | 1600 × 2133 |
| `split-right.png` | `/work/<slug>` | split | coluna direita | 1600 × 2133 |
| `feature.png` | `/work/<slug>` | feature | imagem à direita do texto | 1600 × 1200 |
| `feature-reverse.png` | `/work/<slug>` | feature-reverse | imagem à esquerda do texto | 1600 × 1200 |
| `overlay-reverse-bg.png` | `/work/<slug>` | overlay-reverse | fundo | 3200 × 1800 |
| `overlay-reverse-card.png` | `/work/<slug>` | overlay-reverse | card na frente | 1600 × 1200 |

### Páginas
| Arquivo | Página | Posição | Tamanho |
|---|---|---|---|
| `public/images/rodrigoabout.jpg` | `/` (splash) e `/about` | retrato na coluna direita (52vw × altura da tela, cover), q95 | 3024 × 4032 |
| `public/images/profile.jpg` | home do portfolio (branch `main`) | foto redonda de 120px que segue o cursor no nome | 716 × 754 |

### Regras
- **Recorte:** toda imagem usa `object-fit: cover`. Deixe o assunto principal no centro: o hero tela cheia e o retrato cortam as bordas conforme a tela.
- **Mobile (até 809px):** os blocos **split** passam de 3:4 para **4:3**, então o retrato vertical perde topo e base. Mantenha o assunto no terço central.
- **Formato:** PNG para gráficos e telas, JPG para fotos. Nunca envie menor que a tabela.
- **Placeholder:** enquanto a imagem carrega, o fundo é `--color-surface`.

---

## Componentes

| Componente | Arquivo | O que é |
|---|---|---|
| **Nav** | `components/nav` | Barra fixa, 64px, fundo `--color-nav-bg`. Na splash: só o logo. |
| **Hero** | `components/hero/Hero.tsx` | Nome em `--text-display-xl`, peso 600. Prop `hover`: `'image'` (foto segue o cursor, portfolio) ou `'liquid'` (splash). |
| **LiquidName** | `components/hero/LiquidName.tsx` | Canvas WebGL que redesenha o nome e distorce em volta do cursor. |
| **Footer** | `components/footer` | "let's work / together." + botão "Say hi" (abre e-mail) + copyright. |
| **Botão primário** | `.ctaButton` (Footer, Nav) | Fundo `--color-text`, texto `--color-bg`, raio `--radius-button`, padding 14×32. Hover: `--color-text-warm` e sobe 2px. |
| **Link no texto** | `.link` (ExperienceTimeline) | Dentro de uma frase: `--color-text`, sublinhado com offset 3px em `--color-text-muted`, que clareia no hover. |
| **Link solto** | `.socialLink` (bio) | Em lista (e-mail, linkedin…): `--color-text` sem sublinhado, passa para `--color-text-muted` no hover. |
| **ExperienceTimeline** | `components/about` | Linhas com empresa/cargo · descrição · anos, divisória `--color-overlay-sm`. No celular a descrição some. |
| **MediaRenderer** | `components/media` | Imagem (`next/image`), gif ou vídeo em loop. Qualidade 95 para heros e retratos. |
| **ScrollReveal / StaggerParent** | `components/motion` | Entradas com os presets acima. |
| **CaseBlocks** | `components/cases` | Blocos dos cases: full, split, text, feature, overlay, key-problems, results. |
| **ProjectCard / ProjectGrid / FilterBar** | `components/projects` | Grid de projetos com filtro. |

---

## Checklist para uma tela nova

- [ ] Margens laterais = `--page-gutter`
- [ ] Só `--color-text` e `--color-text-muted` no texto
- [ ] Tamanhos de fonte só da escala; títulos grandes com `--tracking-display` e `--leading-display`
- [ ] Espaços da escala `--space-*` (ou `clamp()` documentado)
- [ ] Testado em 375px e 1440px
- [ ] Animações respeitam `prefers-reduced-motion`
