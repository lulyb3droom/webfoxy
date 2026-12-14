# Testes e publicação

Na raiz do repositório, com Node 24 e Python 3 disponíveis, execute em ambiente de testes:

```sh
npm ci
npm run build
python -m pip install playwright
python -m playwright install chromium
python tests/showroom.py
npm audit
```

O teste usa um Chromium local ou o instalado pelo Playwright. Serve a pasta dist por interceptação de requisições, sem fazer contato externo. Verifica as rotas emitidas, recarga, links, âncoras, SEO, telas de 320 a 1440 px, menus, formulários, filtros, troca de perfil, fluxo editorial, CRM, painéis, isolamento entre abas, prévias e restauração. O npm pode retornar código diferente de zero pelos alertas documentados em SECURITY.md.

Para revisão manual, testar teclado, Escape, foco do diálogo, redução de movimento, zoom, leitor de tela, contraste e navegação em dispositivos físicos. Conferir o menu institucional, os dois temas, cookies, WhatsApp e Google Agenda. Não efetuar envios ou reservas durante os testes. Revisar o painel Rede dos exemplos com dados sintéticos.

## Preview

Enviar a branch de homologação ao GitHub, sem integrar à main. No projeto webfoxy da Vercel, verificar a correspondência do SHA e o estado READY no ambiente Preview. Abrir /modelos/ na URL do deploy, recarregar rotas internas e verificar o acesso dos revisores. Não desativar proteções para compartilhar a prévia.

## Produção

Somente após autorização explícita, integrar a alteração revisada à main. A Vercel executa npm install e npm run build e serve dist conforme vercel.json. Conferir o SHA, a galeria e todas as rotas diretamente no domínio de produção. Validar canonical, og:image, sitemap e noindex. Se houver regressão, selecionar a versão estável anterior para rollback conforme autorização e corrigir o código antes de republicar.
