# Webfoxy

- Leia README.md e docs/design-system.md antes de editar o institucional. Consulte docs/art-direction.md e docs/visual-assets.md para alterações de composição.
- Preserve o Astro estático, o Keystatic em desenvolvimento e as rotas existentes. Mantenha os campos de src/content/site.json e keystatic.config.tsx sincronizados.
- Use o logotipo oficial. Mantenha títulos editoriais, texto Inter, fundo de papel, contraste laranja e carvão, grade de 12 colunas e ilustrações em camadas. Mantenha texto e ações em HTML. Evite efeitos de vidro, fotos de banco e alegações comerciais sem comprovação.
- Restrinja o estilo institucional a Base.astro e aos componentes que o utilizam. Os sites fictícios têm layouts próprios. Preserve noindex, os avisos e o isolamento dos dados de demonstração descritos em docs/showroom/.
- Verifique os dois temas, navegação por teclado, foco, movimento reduzido, menu móvel, preferências de cookies, links da agenda e os dois fluxos de WhatsApp sem transmitir dados de teste.
- Execute npm run build e python tests/showroom.py. Confira a página em desktop e celular. Para mudanças nos ativos, siga docs/visual-assets.md.
- Para publicar em produção, aguarde autorização explícita de deploy. O merge em main dispara a Vercel.
