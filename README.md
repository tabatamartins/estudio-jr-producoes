# Estúdio JR Produções — Site Oficial (Next.js)

Site institucional oficial do **Estúdio JR Produções** (`https://www.estudiojrproducoes.com.br`), migrado do Wix para **Next.js + React + TypeScript + Tailwind CSS**, mantendo 100% do domínio, das rotas oficiais e do SEO de 13 anos no Google, com visual moderno em modo escuro e camadas de segurança de alto nível.

---

## Como atualizar textos, preços e conteúdo pelo GitHub

Todos os textos, contatos, valores, equipamentos e trabalhos ficam separados na pasta `src/data/`. Basta editar o arquivo desejado direto no GitHub, salvar (*commit*) na branch `main` e a Vercel publica automaticamente:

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

## Como ativar os itens exportados do Wix

1. **Áudios MP3 dos clientes:** salve os arquivos `.mp3` em `public/audio/` e preencha o campo `audio: '/audio/nome-do-arquivo.mp3'` em `src/data/clientes.ts`.
2. **Fotos "Julian Ribeiro & Amigos":** salve as fotos em `public/images/amigos/` e liste os arquivos no array `galeriaAmigos` em `src/data/produtor.ts`.
3. **Player da TV Web JR (LogicaHost):** adicione a URL do iframe da LogicaHost na variável de ambiente `NEXT_PUBLIC_TVWEB_IFRAME_URL` (no `.env.local` ou no painel da Vercel).

---

## Variáveis de Ambiente (Vercel e Local)

Copie `.env.example` para `.env.local` e cadastre na Vercel em **Project Settings → Environment Variables**:

- `NEXT_PUBLIC_SITE_URL=https://www.estudiojrproducoes.com.br`
- `RESEND_API_KEY` (chave gratuita em [resend.com](https://resend.com) — até 3.000 e-mails/mês)
- `CONTACT_TO_EMAIL=contato@estudiojrproducoes.com.br`
- `CONTACT_FROM_EMAIL="Estúdio JR Site <no-reply@estudiojrproducoes.com.br>"`
- `NEXT_PUBLIC_TVWEB_IFRAME_URL` (URL oficial do player da LogicaHost)

---

## Virada de Domínio Segura na Locaweb (Sem Mexer nos E-mails)

O domínio `estudiojrproducoes.com.br` e as contas de e-mail (`contato@`, `julian@`, `gustavo@`) ficam na **Locaweb**.

1. Na Vercel, adicione `www.estudiojrproducoes.com.br` (principal) e `estudiojrproducoes.com.br` (redirecionando `301` para `www`).
2. Na **Zona de DNS da Locaweb**, atualize **somente**:
   - Registro `A` (`@`) → IP informado pela Vercel (ex.: `76.76.21.21`)
   - Registro `CNAME` (`www`) → `cname.vercel-dns.com`
3. **NÃO altere nem apague nenhum registro `MX`, `SPF/TXT` ou subdomínio de e-mail da Locaweb.**
4. Após o HTTPS ficar ativo na Vercel, envie `https://www.estudiojrproducoes.com.br/sitemap.xml` no **Google Search Console**.

---

## Comandos Locais

```bash
npm install
npm run dev       # Desenvolvimento em http://localhost:3000
npm run typecheck # Verificação estrita TypeScript
npm run build     # Build de produção
npm run start     # Servidor de produção local
```
