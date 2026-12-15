# Site — como publicar no Cloudflare

Atualizado: 15/12/2026 [claude]

## O que já se sabe
- O site no ar (https://intecindustrial.com.br/) é servido pelo Cloudflare e é **exatamente** o `dist/` desta pasta: em 15/12/2026 o build de `Site/` gerou os mesmos arquivos (`index-DIM49XV8.js`, `index-DxqTKiF2.css` e as 15 imagens) que estão no ar.
- O que vai para o ar é só o conteúdo de `dist/` (gerado por `npm run build`). `node_modules/` e o código-fonte não sobem.
- Arquivos de `public/` (`robots.txt`, `sitemap.xml`) são copiados para `dist/` no build.
- O `robots.txt` que aparece hoje no ar é o **gerenciado pelo Cloudflare** (libera buscadores, bloqueia robôs de IA). Ao subir o nosso `public/robots.txt`, o Cloudflare junta o dele com o nosso.
- Método confirmado pelo Kalebe em 15/12/2026 (abaixo).

## Onde está no Cloudflare
- Tipo: **Worker com arquivos estáticos** (formato novo, não Pages clássico). Sem GitHub e sem `wrangler`.
- Projeto: `nameless-river-9925` (endereço temporário `nameless-river-9925.kaleberodrigues52.workers.dev`).
- Domínio `intecindustrial.com.br` registrado no Registro.br, nameservers `jim.ns.cloudflare.com` e `rosalie.ns.cloudflare.com`. Ligado ao Worker como *Custom Domain* (registro DNS tipo "Worker", proxy ativo). Registros MX/TXT de e-mail mantidos.
- Vercel (`vercel --prod`, pasta `.vercel/`, projeto `intec-site`) foi a hospedagem anterior; saiu porque o plano gratuito não permite uso comercial. Não é o site oficial.

## Como atualizar o site (método novo, decidido em 15/12/2026)
- Código no GitHub, repositório **privado** `rodrigues-1917/intec-site` (branch `main`). O Claude envia com o app do Claude instalado nesse repositório.
- O Worker `nameless-river-9925` fica ligado ao repositório pelo **Workers Builds**: cada envio (push) para `main` gera o build e publica sozinho.
- Configuração do Worker no código: `wrangler.jsonc` (nome do Worker + pasta `dist/`). O `name` lá tem que ser igual ao nome no painel.
- Configuração no painel (Worker → Settings → Build): comando de build `npm run build`; comando de deploy `npx wrangler deploy`; pasta raiz `/`; branch `main`.
- Depois de mudar o site: commit em `Site/` e push para o GitHub. Não precisa mais arrastar `dist/`.
- Repositório ligado ao Worker pelo Kalebe em 15/12/2026. Ligar não dispara build sozinho: o primeiro build vem com o próximo push.

## Método antigo (só se o GitHub falhar)
Rodar `npm run build` em `Site/`; Cloudflare → Workers & Pages → `nameless-river-9925` → **New deployment** → arrastar o **conteúdo** de `dist/`.

## Depois de publicar
- Abrir https://intecindustrial.com.br/ e ver o código-fonte (Ctrl+U): não pode ter `noindex`.
- https://intecindustrial.com.br/sitemap.xml deve abrir.
- Google Search Console: adicionar a propriedade `intecindustrial.com.br`, enviar `sitemap.xml` e pedir indexação da página inicial.

## Controle de versão
- `Site/` tem git local desde 15/12/2026 (branch `main`). Ignorados: `node_modules/`, `dist/`, `.vercel`.
- Depois de mudar o site: `git add -A` e `git commit -m "o que mudou"`.
