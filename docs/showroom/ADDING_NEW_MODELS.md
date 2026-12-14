# Adicionar um segmento

1. Escolha um identificador de rota exclusivo. Registre nome, segmento, descrição, funcionalidades e texto alternativo em `src/showroom/catalog.ts`.
2. Crie uma pasta da marca em `src/showroom/`. Separe Layout.astro, theme.css, content.ts e as simulações demo.ts e admin.ts. Importe os estilos apenas na marca e mantenha DemoBar, o link de salto e as diretivas de privacidade e noindex.
3. Em `src/pages/modelos/<marca>/`, gere rotas com getStaticPaths e slugs públicos fixos. Crie painel.astro ou condicione o botão do catálogo e a barra caso a marca não ofereça painel.
4. Coloque a capa em `public/modelos/<marca>/0.webp` e registre licenças. Adapte a descrição das imagens. Use nomes inventados e canais .example.
5. Reutilize o contato local sem endpoints. Restrinja os caminhos da prévia às páginas geradas. Verifique se a restauração apaga todas as alterações locais.
6. Atualize a matriz de rotas, os testes e a documentação. Revise a navegação em celular, o acesso direto, os links comerciais, o sitemap e a ausência de transmissões antes de pedir homologação.
