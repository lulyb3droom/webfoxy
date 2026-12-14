# Showroom da Webfoxy

Acesse `/modelos/` pelo menu Modelos. As duas empresas são exemplos fictícios. O visitante pode navegar pelo site, abrir o painel e experimentar edições. Para falar com a Webfoxy, use **Quero um site como este**. O link leva à seção de contato institucional.

## Roteiro para homologação

1. Na Alvora, filtre artigos e consulte um serviço. Abra o painel como Diretoria, crie um artigo, mude seu estado e visualize a prévia. Alterne entre Marketing, Revisor, Comercial e TI. Em Comercial, mude a etapa de uma oportunidade e confira o histórico.
2. Na Auren, abra um projeto e navegue para o próximo. No painel, cadastre um projeto, escolha imagens, altere a capa e confira a prévia. Mude a situação de um orçamento.
3. Em uma segunda aba, confira que os exemplos originais continuam intactos. Clique em **Restaurar demonstração** em cada painel para reiniciar a página.
4. Use dados inventados nos dois contatos. O aviso final deve confirmar a simulação. Os contatos institucionais da Webfoxy são reais.

## Manutenção

Edite os exemplos em `src/showroom/<marca>/content.ts` e os registros comerciais em `demo.ts`. Execute `npm ci`, `npm run dev` e abra `/modelos/`. Para testar a versão estática, execute `npm run build` e `npm run preview`. O Keystatic existente continua voltado ao site institucional.

- [Arquitetura](ARCHITECTURE.md)
- [Identidades e ativos](DESIGN_SYSTEM.md)
- [Segurança](SECURITY.md)
- [Privacidade](PRIVACY.md)
- [Novos modelos](ADDING_NEW_MODELS.md)
- [Testes e publicação](TESTING.md)
