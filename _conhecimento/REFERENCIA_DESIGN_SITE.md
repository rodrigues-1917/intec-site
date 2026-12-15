# Referência Intec — Site vs Design

Snapshot de 2026-07-01. As duas pastas são scaffolds Vite+React+TS+Tailwind+shadcn idênticos em `src/app/components/ui/*` (shadcn completo) e no helper `figma/ImageWithFallback.tsx` — só o `App.tsx` e os estilos divergem em propósito.

## Propósito de cada pasta
- **Site/** — o produto real. `Site/src/app/App.tsx` hoje é um arquivo único contendo a página inteira (header/nav, hero, sobre, produtos, contato, footer) — **ainda não** segue a divisão de arquivos das instruções do projeto (Header.tsx, Hero.tsx, ProductCard.tsx etc. separados). Qualquer pedido de "editar o header" ou "editar um card de produto" hoje é uma edição dentro desse único App.tsx, até que seja refatorado.
- **Design/** — manual de marca / visualizador de estilo. `Design/src/app/App.tsx` NÃO faz parte do site; é uma página avulsa que renderiza a logo (como componente SVG inline `IntecLogo`/`IntecMark`), paleta de cores e amostras de tipografia. Usar essa pasta só para consultar direção de marca/logo, não como fonte de código do site.

## Tokens de design canônicos (atualizado em 2026-07-01 — migrado para bater com `Design/`, a pedido do usuário, pois as instruções do projeto estavam desatualizadas)
- `--primary` / navy: `#0D1B3F` (era `#0B1F3B`)
- `--accent` / azul técnico: `#1464D8` (era `#1B6FDB`)
- Tom escuro de destaque / hover: `#0F50B8` (era `#1558b8`)
- `--muted-foreground` / cinza: `#6B7A99` (era `#8B909A`)
- Fundo mais escuro do footer: `#070D20` (era `#060F1E`) — derivado proporcionalmente do novo navy, não é um valor explícito do Design
- `--background`: `#FFFFFF`, `--radius: 0rem` (sem mudança — cantos retos, visual técnico/industrial)
- `--font-weight-medium: 600` (sem mudança)
- Fontes (`Site/src/styles/fonts.css`, via Google Fonts): **Rajdhani** (títulos/destaque, `--font-display`, pesos 400/500/600/700) + **Barlow** (corpo, `--font-sans`, pesos 300–700)

As substituições foram aplicadas em `Site/src/app/App.tsx` (54 ocorrências de hex) e `Site/src/styles/theme.css`. **As instruções escritas do projeto (que ainda citam `#0B1F3B` / `#1B6FDB` / `#8B909A` / Barlow+Barlow Condensed) estão desatualizadas** — a pasta Design + este arquivo são a fonte da verdade atual, não o texto das instruções.

## Paleta própria da pasta Design (constantes JS inline em `Design/src/app/App.tsx`, não importadas em nenhum outro lugar)
- NAVY `#0D1B3F`, BLUE `#1464D8`, BLUE_DARK `#0F50B8`, Cinza Neutro `#6B7A99`. `Design/src/styles/theme.css` e `globals.css` estão ambos vazios (1 linha) — essa pasta não tem arquivo de tokens compartilhado real, tudo é hardcoded por componente em `App.tsx`.
- Fontes usadas na vitrine do Design: **Rajdhani** (logo/títulos) + **Barlow** (tagline/corpo) — agora também usadas no `Site/`.

## Guidelines.md
Tanto `Site/guidelines/Guidelines.md` quanto `Design/guidelines/Guidelines.md` ainda são o template padrão do shadcn, sem nenhuma regra real do projeto. As regras de fato estão nas instruções do projeto (Claude), não nesses arquivos.

## Fatos de conteúdo do Site (estado atual de `Site/src/app/App.tsx`)
- Número de WhatsApp é placeholder: `5500000000000` (precisa do número real antes do lançamento); link montado como `https://wa.me/{numero}?text=...`.
- Links de navegação: Início `#home`, Sobre Nós `#sobre`, Produtos `#produtos`, Contato `#contato`.
- 3 produtos (bate com a exigência de 3 produtos das instruções do projeto): Série THC-F (Trocador de Calor — Feixe Tubular), Série THC-P (Trocador de Calor — Placas), Série ACI-R (Ar Condicionado Industrial) — cada um com código de modelo, nome, descrição, specs em bullet e ícone lucide (Thermometer/Thermometer/Wind).
- Logo usado diretamente como imagem: `Site/src/imports/logo.jpeg` (não é o SVG inline `IntecLogo` da pasta Design).
- Biblioteca de ícones: `lucide-react`.

## Como aplicar
Antes de editar conteúdo/tokens do Site, verificar diretamente `Site/src/app/App.tsx` e `Site/src/styles/theme.css` — são a fonte viva da verdade. Usar esta referência para ir direto ao arquivo/seção certa em vez de reler as duas pastas inteiras, mas reconferir qualquer hex ou string de conteúdo aqui contra o arquivo se a edição for precisa/de alto impacto (este snapshot pode ficar desatualizado conforme o site evolui).
