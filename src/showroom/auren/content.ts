export const categories = [
  'Arquitetura residencial',
  'Arquitetura comercial',
  'Design de interiores',
  'Reformas',
  'Espaços corporativos',
];
export const images = [
  'Casa de concreto entre árvores',
  'Café com nichos em terracota',
  'Sala de estar com vista para o mar',
  'Loft de tijolos com estantes',
  'Escritório com mesas em madeira clara',
  'Casa branca com piscina no litoral',
  'Maquete na mesa do ateliê',
  'Luz sobre parede curva',
];
export const projects = [
  [
    'casa-copa',
    'Casa Copa',
    '0',
    'Uma casa térrea em torno da sombra de uma árvore.',
    'A varanda funciona como uma segunda sala de estar.',
    'Preservar as raízes e dar privacidade à área social.',
    'A planta recua junto à copa e um painel ripado filtra a vista da rua.',
    '2',
  ],
  [
    'cafe-argila',
    'Café Argila',
    '1',
    'Um balcão contínuo orienta a chegada e a pausa para o café.',
    'O tom da argila une cerâmica, reboco e mobiliário.',
    'Evitar filas em frente às mesas.',
    'O percurso de retirada acompanha a curva do balcão e termina no salão.',
    '7',
  ],
  [
    'apartamento-baia',
    'Apartamento Baía',
    '2',
    'Uma sala onde a linha do mar define a altura dos móveis.',
    'Linho, pedra e madeira clara refletem a luz do fim da tarde.',
    'Preservar a vista e acomodar visitas.',
    'Módulos baixos e soltos permitem mudar a sala ao longo do dia.',
    '5',
  ],
  [
    'loft-trama',
    'Loft Trama',
    '3',
    'Um antigo galpão ganha uma biblioteca e espaços de convívio.',
    'A reforma parte da textura original do tijolo.',
    'Separar descanso e trabalho sem fechar as janelas altas.',
    'Uma estante vazada organiza a planta e mantém a entrada de luz.',
    '6',
  ],
  [
    'estudio-bosque',
    'Estúdio Bosque',
    '4',
    'Um escritório compartilhado entre jardins internos.',
    'Madeira e verde delimitam pequenos grupos de trabalho.',
    'Combinar conversas em equipe e momentos de concentração.',
    'Cabines junto ao núcleo central deixam a fachada livre para as mesas.',
    '0',
  ],
  [
    'patio-sal',
    'Pátio Sal',
    '0',
    'Uma casa de descanso voltada para um pátio junto ao mar.',
    'O percurso alterna arcos, sombra e céu aberto.',
    'Proteger a área de descanso do sol direto.',
    'O volume abriga uma varanda profunda e recorta a vista da água.',
    '7',
  ],
].map(([slug, title, category, text, concept, challenge, solution, second], i) => ({
  slug,
  title,
  category: categories[+category],
  text,
  concept,
  challenge,
  solution,
  gallery: [i, +second],
}));
export const office = {
  title: 'Um ateliê de escuta e desenho.',
  text: 'Na Auren, começamos por uma conversa sobre os gestos que se repetem todos os dias. Uma mesa para seis, o caminho da luz até a cozinha, o silêncio de uma sala de leitura. Desenhamos a partir dessas pistas.',
};
export const banner = { title: 'Espaços que traduzem histórias.', image: 0 };
export const services = [
  {
    title: 'Arquitetura residencial',
    text: 'Estudos de implantação, plantas e detalhamento de casas desenhadas para o terreno e a rotina da família.',
  },
  {
    title: 'Arquitetura comercial',
    text: 'Percursos para quem chega, trabalha e permanece. Projetos para lojas, cafés e ambientes corporativos.',
  },
  {
    title: 'Interiores e reformas',
    text: 'Leitura do espaço existente, preservação de materiais, iluminação, mobiliário e marcenaria sob medida.',
  },
];
export const faq = [
  [
    'É possível começar por um único ambiente?',
    'Sim. A proposta pode incluir apenas um cômodo, com estudo de layout e especificações.',
  ],
  [
    'O que preciso para a primeira conversa?',
    'Basta uma ideia do espaço e do que deseja mudar. Plantas e referências podem vir depois.',
  ],
  [
    'Como se define o orçamento?',
    'A área, as etapas de projeto e a complexidade orientam a proposta individual. Esta demonstração não gera valores reais.',
  ],
];
