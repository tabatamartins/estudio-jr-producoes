# Estúdio JR Produções — Site Oficial (Next.js + Cloudflare Pages)

Site institucional oficial do **Estúdio JR Produções** (`https://www.estudiojrproducoes.com.br`), migrado do Wix para **Next.js + React + TypeScript + Tailwind CSS**, hospedado **100% gratuitamente (inclusive para uso comercial)** no **Cloudflare Pages**, preservando 100% do domínio, das rotas oficiais e do SEO de 13 anos no Google.

---

## Como atualizar textos, preços e conteúdo pelo GitHub

Edite qualquer arquivo em `src/data/` direto no GitHub, salve (*commit*) na branch `main` e o **Cloudflare Pages** publica automaticamente:

| Arquivo | O que controla |
| :--- | :--- |
| `src/data/site.ts` | Telefones, WhatsApp, e-mail, horários, redes sociais e SEO global |
| `src/data/servicos.ts` | Fotos do slideshow da Home, 9 serviços e 3 vídeos do YouTube |
| `src/data/equipamentos.ts` | 5 categorias de equipamentos da Home e lista técnica de `/studios` |
| `src/data/valores.ts` | Tabela de preços e descrições de `/rates` |
| `src/data/produtor.ts` | Biografia de Julian Ribeiro e fotos da galeria *"Julian Ribeiro & Amigos"* |
| `src/data/clientes.ts` | Os 20 trabalhos de `/clients` (fotos, créditos, links YouTube e MP3s) |
| `src/data/tvweb.ts` | Configurações da página `/rádio-estúdio-jr` e link do app Android |

---

## Publicação 100% Gratuita no Cloudflare Pages

1. Acesse https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Selecione o repositório **`tabatamartins/estudio-jr-producoes`**.
3. Configure o build exatamente assim:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Em **Settings → Environment Variables**, cadastre:
   - `RESEND_API_KEY` (chave gratuita em [resend.com](https://resend.com) — até 3.000 e-mails/mês)
   - `CONTACT_TO_EMAIL=contato@estudiojrproducoes.com.br`
   - `CONTACT_FROM_EMAIL=Estúdio JR Site <no-reply@estudiojrproducoes.com.br>`
   - `NEXT_PUBLIC_TVWEB_IFRAME_URL` (URL do player LogicaHost da TV Web JR)
5. O formulário `/api/contato` funciona automaticamente via `functions/api/contato.ts` (Cloudflare Pages Functions — gratuito até 100.000 envios/dia).

---

## Virada do Domínio Oficial (`www.estudiojrproducoes.com.br`) sem Mexer nos E-mails da Locaweb

O domínio `estudiojrproducoes.com.br` e os 3 e-mails (`contato@`, `julian@`, `gustavo@`) ficam na **Locaweb**.

1. No projeto do Cloudflare Pages → **Custom domains** → adicione **`www.estudiojrproducoes.com.br`**.
2. Na **Zona de DNS da Locaweb**, atualize **somente**:
   - Registro `CNAME` (`www`) → `<seu-projeto>.pages.dev` (endereço informado pela Cloudflare)
   - Para o domínio raiz (`estudiojrproducoes.com.br` sem `www`) redirecionar para `www.estudiojrproducoes.com.br`: use o redirecionamento web da Locaweb ou gerencie o DNS gratuito na Cloudflare copiando **todos os registros `MX` e `TXT/SPF` da Locaweb sem alteração**.
3. **NÃO apague nem altere nenhum registro `MX` ou `SPF/TXT` de e-mail da Locaweb.**
4. Com o HTTPS ativo, envie `https://www.estudiojrproducoes.com.br/sitemap.xml` no **Google Search Console**.

---

## Segurança de Alto Nível Aplicada
- **Superfície mínima:** 6 páginas 100% estáticas (zero banco de dados, zero `/admin`, zero plugins).
- **Cabeçalhos nota A+:** configurados na borda em `public/_headers` (HSTS, CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).
- **Formulário Edge blindado:** `functions/api/contato.ts` com validação rígida, anti-XSS, honeypot, Rate Limit por IP e suporte a Cloudflare Turnstile.
- **Proteção DDoS & SSL/TLS 1.3:** nativos e gratuitos na Cloudflare.
