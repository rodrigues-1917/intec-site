# Marca Intec — fonte única

| Papel | Valor | Uso |
|---|---|---|
| Navy (primária) | `#0D1B3F` | fundos escuros, títulos |
| Azul técnico (destaque) | `#1464D8` | botões, links, ícone |
| Azul escuro | `#0F50B8` | hover/ativo |
| Cinza | `#6B7A99` | texto secundário |
| Fundo | `#FFFFFF` | — |
| Rodapé (mais escuro) | `#070D20` | derivado do navy |
| Fundo de seção clara | `#F0F4FA` | seção de produtos |

- Fontes: **Rajdhani** 400–700 (títulos, wordmark INTEC) + **Barlow** 300–700 (texto, tagline, labels). Labels em caixa alta com espaçamento largo.
- Cantos retos (`--radius: 0rem`). Tom formal/técnico, sem animações exageradas nem ilustrações.
- Logo: componente vetorizado `Site/src/app/components/IntecLogo.tsx` (`IntecMark`, `IntecWordmark`, `IntecLogo`). Imagem original: `Design/logo.jpeg` e `Site/src/imports/logo.jpeg`.
- No código: `Site/src/styles/theme.css` (tokens). Vitrine visual: `Design/src/app/App.tsx`.

Cores vencidas (não usar): `#0B1F3B`, `#1B6FDB`, `#8B909A`, Barlow Condensed. Decisão: `../../01_Contexto/decisoes_kalebe/site.md`.
