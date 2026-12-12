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

Hospedagem sugerida: Cloudflare Pages (pasta de saída `dist`, comando `npm run build`).

## Formulário de contato

`functions/api/contato.js` roda no servidor da Cloudflare. Configure estas variáveis no painel da hospedagem (nunca no código):

- `RESEND_API_KEY`
- `CONTACT_TO` (e-mail que recebe)
- `CONTACT_FROM` (remetente verificado no Resend)

Enquanto não estiverem configuradas, o formulário avisa que não conseguiu enviar.

## Antes de publicar

- Trocar o domínio em `marca.url` (editor) e em `public/robots.txt`.
- Revisar Política de Privacidade e Termos com um advogado e remover o `noindex` dessas páginas.
