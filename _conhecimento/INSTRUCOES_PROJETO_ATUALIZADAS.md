INSTRUÇÃO PARA COMPOSIÇÃO DO PROJETO — Site Intec Soluções Industriais
(Versão atualizada em 2026-07-01 — substitui a instrução original do projeto, que tinha cores/fontes desatualizadas)

STACK TÉCNICA
- React + TypeScript
- Vite como bundler
- Tailwind CSS para estilização
- shadcn/ui para componentes de interface
- Estrutura de pastas: src/app (com subpasta components), imports, styles

ESTRUTURA DE ARQUIVOS ESPERADA
src/
  app/
    App.tsx (componente raiz — hoje ainda concentra o site inteiro num arquivo só; a divisão abaixo é o alvo para uma futura refatoração)
    components/
      IntecLogo.tsx (já existe — ícone + wordmark "INTEC" vetorizados a partir da logo real, ver ATIVOS DE MARCA abaixo)
      Header.tsx
      Hero.tsx
      ProductCard.tsx
      ProductsSection.tsx
      AboutSection.tsx
      WhatsAppButton.tsx
      Footer.tsx
  styles/
    globals.css
    theme.css (variáveis de cor da marca)
    tailwind.css
    fonts.css

TEMA / DESIGN TOKENS (theme.css)
Definir como variáveis CSS:
--color-primary: #0D1B3F (azul-marinho / navy)
--color-accent: #1464D8 (azul técnico)
--color-accent-dark: #0F50B8 (hover/estado ativo do azul)
--color-gray: #6B7A99
--color-background: #FFFFFF
--radius: 0rem (cantos retos em toda a UI — visual técnico/industrial, sem arredondamento)

Tipografia:
- Rajdhani (peso 400–700) para títulos, destaques e o wordmark "INTEC" da logo
- Barlow (peso 300–700) para corpo de texto, tagline e labels
- Sans-serif geométrica, com letter-spacing largo em labels/tags uppercase

ATIVOS DE MARCA
- A logo real (logo.jpeg) já foi recebida e vetorizada. O ícone (duas formas navy/azul) e o wordmark "INTEC" (texto real em Rajdhani Bold, não imagem) vivem em src/app/components/IntecLogo.tsx, exportando IntecMark (só ícone) e IntecLogo (ícone + texto, com tagline "Soluções Industriais" opcional). Usar esse componente em vez de qualquer imagem de logo — ele já suporta variação de cor para fundo claro/escuro.

COMPONENTES A GERAR
1. Header: IntecLogo + navegação (Home, Sobre, Produtos, Contato) + versão mobile com menu hambúrguer
2. Hero: título de impacto, subtítulo com proposta de valor, CTA "Falar no WhatsApp". Fundo sólido navy com camadas sutis de profundidade (glow radial, grid técnico leve, vinheta) — evitar fotos de banco de imagens genéricas como fundo
3. ProductCard (componente reutilizável): imagem placeholder, nome do produto, descrição curta, aplicação técnica — usar para os 3 produtos (Trocador de Calor tipo 1, tipo 2, Ar Condicionado Industrial)
4. AboutSection: texto institucional sobre a empresa
5. WhatsAppButton: botão flutuante fixo (canto inferior direito) + botão inline nas seções de produto, com link wa.me. Número real: +55 45 99127-1590
6. Footer: logo, dados de contato (WhatsApp +55 45 99127-1590, e-mail vendas.intecindustrial@gmail.com), copyright

RESPONSIVIDADE
Mobile-first, breakpoints padrão Tailwind (sm, md, lg, xl). Menu de navegação colapsa em mobile. Cards de produto em coluna única no mobile, grid de 3 colunas no desktop.

REGRAS GERAIS
- Placeholders de imagem apenas nos cards de produto (a logo já é real, não precisa de placeholder)
- Nenhum formulário de contato — apenas CTA para WhatsApp
- Sem seção de blog, sem loja, sem login
- Tom visual formal/técnico — evitar animações exageradas, ilustrações ou elementos decorativos não industriais
- index.html deve ter lang="pt-BR" e meta notranslate (evita bug de tradução automática do navegador bagunçando o texto)
- Código limpo, componentizado, sem lógica de backend (site estático)
