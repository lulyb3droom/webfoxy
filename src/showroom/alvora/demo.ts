export const editorial = [
  'Rascunho',
  'Aguardando revisão',
  'Em revisão',
  'Ajustes solicitados',
  'Aprovado',
  'Agendado',
  'Publicado',
];
export const stages = [
  'Novo',
  'Em atendimento',
  'Em análise',
  'Proposta enviada',
  'Em negociação',
  'Convertido',
  'Encerrado',
];
export const owners = ['Caio Neri', 'Clara Monteiro'];
export const opportunities = [
  'Ateliê Orvalho',
  'Papelaria Lume',
  'Oficina Pluma',
  'Estúdio Casulo',
  'Café Nimbo',
  'Mercado Aurora',
  'Casa Nascente',
  'Editora Folha Clara',
].map((title, i) => ({
  title,
  owner: owners[i % 2],
  status: stages[i % 7],
  history: ['Exemplo criado pela equipe comercial', stages[i % 7]],
}));
export const access = {
  Diretoria: [
    'Visão geral',
    'Páginas',
    'Serviços',
    'Equipe',
    'FAQ',
    'Artigos',
    'Fluxo editorial',
    'Comercial',
    'Privacidade',
    'Usuários e permissões',
    'Documentação técnica',
    'Configurações',
  ],
  Marketing: ['Visão geral', 'Páginas', 'Serviços', 'Equipe', 'FAQ', 'Artigos', 'Fluxo editorial'],
  Revisor: ['Visão geral', 'Fluxo editorial'],
  Comercial: ['Visão geral', 'Comercial'],
  TI: ['Visão geral', 'Privacidade', 'Usuários e permissões', 'Documentação técnica', 'Configurações'],
};
