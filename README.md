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
2. Confira o número de WhatsApp em `marca.whatsapp` antes de publicar.
3. A Vercel executa `npm run build` e publica a pasta `dist/`.

> Se a Vercel não detectar o Astro, configure manualmente: Framework Preset = **Astro**, Build Command = `npm run build`, Output Directory = `dist`.

#### Deploy automático (push → site no ar)

Depois de importar uma vez, **todo push na branch de produção (`main`) gera deploy automático**:
a Vercel instala o app no GitHub e observa o repositório. Sem MCP, sem token, sem CI manual.

Passos:

1. Acesse [vercel.com/new](https://vercel.com/new) logado com GitHub.
2. Selecione `lulyb3droom/webfoxy` (autorize o app da Vercel no seu GitHub, se pedir).
3. Confirme Framework = **Astro** (já vem do `vercel.json`) e clique em **Deploy**.

A URL gerada (`webfoxy-xxx.vercel.app`) passa a receber deploy a cada push.

### Hospedagem na Cloudflare Pages

Caso prefira Cloudflare Pages, a pasta de saída é `dist` e o comando `npm run build`.

## Formulário de contato

Configure `marca.whatsapp` em `src/content/site.json` com o código do país, DDD e número, apenas dígitos. O formulário monta a mensagem no navegador e abre o WhatsApp para o visitante revisar e enviar. Se o número estiver vazio, o botão fica desativado. O formulário não chama a API de e-mail e dispensa as credenciais do Resend.

## Antes de publicar

- Trocar o domínio em `marca.url` (editor) e em `public/robots.txt`.
- Revisar Política de Privacidade e Termos com um advogado e remover o `noindex` dessas páginas.
