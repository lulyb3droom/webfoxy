# Limites técnicos

Não há login, senhas ou autorização real. Os perfis alteram os controles visíveis. Os dados sintéticos são públicos. Não usar conteúdo confidencial nem conectar dados reais. Um painel contratado precisaria de autenticação, autorização no servidor, proteção de sessões, trilha de auditoria, validação no servidor, backups e revisão das integrações.

As edições usam controles nativos, limites de comprimento, opções de imagens locais e atribuição por textContent ou value. Nunca inserir HTML fornecido pelo visitante ou montar caminhos com o texto livre dos campos. A prévia aponta apenas para rotas locais determinadas pelo código. Os formulários não têm nomes de campos enviados, o botão inicia desativado e a simulação cancela o envio. A política CSP das páginas compiladas restringe form-action, connect-src, object-src e base-uri. O modo dev precisa do canal do Vite.

Nenhum endpoint foi criado. A função de contato legada do institucional não é chamada pelos modelos. Não inserir chaves, pixels, webhooks ou plugins de terceiros nos exemplos.

## Dependências

Executar `npm audit` após atualizar o lockfile. Na implementação, o npm reportou os mesmos seis alertas moderados antes e depois da inclusão das fontes. Pacotes sinalizados incluem @keystatic/core, astro, css-select, css-what, minimatch e svgo. Não houve alerta alto ou crítico nesse levantamento. Avaliar correções em branch própria, especialmente quando a sugestão envolve troca de versão principal do Astro. A auditoria de pacotes não certifica segurança.
