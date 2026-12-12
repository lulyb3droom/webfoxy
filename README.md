# Webfoxy

Site estático feito com Astro. Todo o texto fica em `src/content/site.json` e é editado por uma interface visual.

## Editar o conteúdo

```bash
npm run editar
```

Abre o editor em http://localhost:4321/keystatic. Edite, clique em **Save**, e o site já reflete a mudança.
Nele você preenche e-mail, WhatsApp, link da agenda e foto, e liga ou desliga as seções "Exemplos de solução" e "Depoimentos e cases".

## Rodar e publicar

```bash
npm run dev      # visualizar localmente
npm run build    # gera a pasta dist/ (site final)
```

### Hospedagem na Vercel

Este site é **estático** e pode ser publicado na Vercel em minutos. A Vercel detecta automaticamente o framework Astro:

1. **Conecte seu repositório** (GitHub/GitLab/Bitbucket) através do painel da Vercel.
2. **Variáveis de ambiente** (Settings → Environment Variables) — configure antes do primeiro deploy:
   - `RESEND_API_KEY` – chave da sua conta Resend
   - `CONTACT_TO` – e-mail que receberá as mensagens
   - `CONTACT_FROM` – remetente verificado no Resend (ex.: `Webfoxy <contato@seudominio.com.br>`)
3. **Deploy**: a Vercel executa `npm run build` (output: static) e publica a pasta `dist/`. O endpoint `/api/contato` (arquivo `api/contato.js` na raiz) roda como Serverless Function Node.js automaticamente.

> Se a Vercel não detectar o Astro, configure manualmente: Framework Preset = **Astro**, Build Command = `npm run build`, Output Directory = `dist`.

#### Deploy automático (push → site no ar)

Depois de importar uma vez, **todo push na branch de produção (`main`) gera deploy automático**:
a Vercel instala o app no GitHub e observa o repositório. Sem MCP, sem token, sem CI manual.

Passos:

1. Acesse [vercel.com/new](https://vercel.com/new) logado com GitHub.
2. Selecione `lulyb3droom/webfoxy` (autorize o app da Vercel no seu GitHub, se pedir).
3. Confirme Framework = **Astro** (já vem do `vercel.json`) e clique em **Deploy**.
4. Opcional: adicione as variáveis `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`.

A URL gerada (`webfoxy-xxx.vercel.app`) passa a receber deploy a cada push.

### Hospedagem na Cloudflare Pages

Caso prefira Cloudflare Pages, a pasta de saída é `dist` e o comando `npm run build`. O formulário original está em `functions/api/contato.js` (Cloudflare Workers).

## Formulário de contato

Este projeto possui duas implementações equivalentes:

- **Vercel**: `api/contato.js`
- **Cloudflare Pages**: `functions/api/contato.js`

Ambas enviam e-mail via Resend. Configure estas variáveis no painel da hospedagem (nunca no código):

- `RESEND_API_KEY` — chave do Resend
- `CONTACT_TO` — e-mail que recebe as mensagens
- `CONTACT_FROM` — remetente verificado no Resend (ex.: `Webfoxy <contato@seudominio.com.br>`)

Enquanto não estiverem configuradas, o formulário avisa que não conseguiu enviar.

## Antes de publicar

- Trocar o domínio em `marca.url` (editor) e em `public/robots.txt`.
- Revisar Política de Privacidade e Termos com um advogado e remover o `noindex` dessas páginas.
