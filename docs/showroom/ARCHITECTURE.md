# Arquitetura

A galeria em `src/pages/modelos/index.astro` usa o layout institucional Base e o catálogo de `src/showroom/catalog.ts`. Apenas o menu e o espaço para metadados sociais foram estendidos em Base. As marcas usam documentos HTML próprios. O CSS institucional não entra nos modelos.

| Prefixo | Caminhos relativos gerados |
| --- | --- |
| /modelos/alvora/ | página inicial, sobre, servicos, servicos/[slug], equipe, blog, blog/[slug], contato, privacidade, painel |
| /modelos/auren/ | página inicial, sobre, servicos, projetos, projetos/[slug], contato, privacidade, painel |

Cada pasta usa uma rota Astro `[...path].astro` com getStaticPaths e uma rota explícita `painel.astro`. Os seis serviços e seis artigos da Alvora e os seis projetos da Auren são páginas HTML reais. Processo e FAQ da Auren estão em serviços, com âncoras processo e perguntas.

Em `src/showroom`, DemoBar identifica a simulação. Menu, Filter, Contact e Privacy compartilham navegação, busca, formulários e informações de tratamento. Layout, theme.css, content.ts, demo.ts e admin.ts são específicos de cada marca. Os filtros operam sobre o HTML estático.

Panel.astro e panel.ts fornecem controles e uma prévia de leitura em dialog e iframe de mesma origem. O editor reaproveita o documento do registro ou um exemplo de referência e atualiza o conteúdo selecionado no DOM. Não gera uma nova URL nem altera páginas interligadas. O estado fica em memória no módulo de cada painel. O status Publicado é uma simulação editorial. Agendado não executa tarefas futuras. As preferências de TI não alteram infraestrutura.

O sitemap preserva a galeria e omite suas subrotas. Os modelos não emitem dados estruturados comerciais. A URL canônica e a imagem social da galeria usam marca.url do site existente. Conferir o domínio antes da publicação definitiva.
