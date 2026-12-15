# Site — log

## 15/12/2026
- [claude] **Assinaturas de e-mail**: estilo "faixa navy" escolhido pelo Kalebe; arquivos em `Design/assinaturas_email/`. Nome, cargo e contatos viram imagens (fontes da marca no Gmail) publicadas em `public/email/` (commits 474b720, 1f35fc6, 30bc2c1). Logo com "Soluções Industriais" alinhado ao wordmark.
- [claude] **GitHub + publicação automática**: código enviado ao GitHub privado `rodrigues-1917/intec-site`; Kalebe ligou ao Worker `nameless-river-9925` (Workers Builds). Primeiro build publicou a versão sem `noindex`; conferido no ar.
- [claude] **Publicação (S-03)**: Kalebe explicou como publica (Worker `nameless-river-9925`, upload manual do `dist/`). `publicar.md` atualizado; aberta `S-06` para publicar a versão sem `noindex`.
- [claude] **Liberar no Google (S-01, S-04)**: confirmado que `Site/` gera exatamente o que está no ar. Tirado `noindex, nofollow` do `index.html` (OK do Kalebe), adicionados canonical, `public/robots.txt` e `public/sitemap.xml`, `dist/` refeito (mesmos arquivos JS/CSS). Git local criado. Cópia antes da mudança em `90_Historico/Site/_bak/antes_liberar_google/`. Ainda não publicado.
- [claude] **Estrutura multiagente**: criados `LEIA-ME.md` e `_conhecimento/` (marca, mapa do código, pendências S-01 a S-05). Nada do código foi alterado.
- [claude] **Arquivos da raiz**: `INSTRUCOES_PROJETO_ATUALIZADAS.md` e `REFERENCIA_DESIGN_SITE.md` vieram para cá; `logo.jpeg` foi para `Design/` (OK do Kalebe, G-01).

## Antes (reconstituído pelas datas dos arquivos)
- 05/10/2026 — Seção de componentes elétricos (`ComponentesEletricos.tsx` + imagens) e nova descrição no `index.html`.
- 02/07/2026 — `IntecLogo.tsx` atualizado.
- 01/07/2026 — Cores/fontes migradas para as da pasta `Design/`.
