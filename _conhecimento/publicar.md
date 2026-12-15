# Site — como publicar no Cloudflare

Atualizado: 15/12/2026 [claude]

## O que já se sabe
- O site no ar (https://intecindustrial.com.br/) é servido pelo Cloudflare e é **exatamente** o `dist/` desta pasta: em 15/12/2026 o build de `Site/` gerou os mesmos arquivos (`index-DIM49XV8.js`, `index-DxqTKiF2.css` e as 15 imagens) que estão no ar.
- O que vai para o ar é só o conteúdo de `dist/` (gerado por `npm run build`). `node_modules/` e o código-fonte não sobem.
- Arquivos de `public/` (`robots.txt`, `sitemap.xml`) são copiados para `dist/` no build.
- O `robots.txt` que aparece hoje no ar é o **gerenciado pelo Cloudflare** (libera buscadores, bloqueia robôs de IA). Ao subir o nosso `public/robots.txt`, o Cloudflare junta o dele com o nosso.
- Ainda **não se sabe** qual método de envio o Kalebe usa (pendência `S-03`). Os métodos possíveis estão abaixo.

## Passo comum (antes de qualquer método)
Na pasta `Site/`:
1. `npm i` (só na primeira vez ou se mudar `package.json`)
2. `npm run build` → gera `dist/`
3. Conferir: `dist/index.html` sem `noindex`; `dist/robots.txt` e `dist/sitemap.xml` existem.

## Métodos possíveis (confirmar com o Kalebe qual é o dele)
1. **Cloudflare Pages, envio direto (arrastar pasta):** painel do Cloudflare → Workers & Pages → projeto do site → *Create deployment* / *Create new deployment* → enviar a pasta `dist/`.
2. **Cloudflare Pages pela linha de comando:** `npx wrangler pages deploy dist --project-name=<nome-do-projeto>` (pede login no Cloudflare na primeira vez).
3. **Cloudflare Pages ligado a um repositório Git (GitHub):** cada `git push` publica sozinho. O Cloudflare usa comando de build `npm run build` e pasta de saída `dist`. Hoje o repositório git é só local (`Site/.git`), sem GitHub.

## Depois de publicar
- Abrir https://intecindustrial.com.br/ e ver o código-fonte (Ctrl+U): não pode ter `noindex`.
- https://intecindustrial.com.br/sitemap.xml deve abrir.
- Google Search Console: adicionar a propriedade `intecindustrial.com.br`, enviar `sitemap.xml` e pedir indexação da página inicial.

## Controle de versão
- `Site/` tem git local desde 15/12/2026 (branch `main`). Ignorados: `node_modules/`, `dist/`, `.vercel`.
- Depois de mudar o site: `git add -A` e `git commit -m "o que mudou"`.
