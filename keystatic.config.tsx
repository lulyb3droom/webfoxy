import { config, fields, singleton } from '@keystatic/core';

const textos = (label: string, itemLabel = 'Item') =>
  fields.array(fields.text({ label: itemLabel, multiline: true }), {
    label,
    itemLabel: (p) => p.value.slice(0, 50) || itemLabel,
  });

const tituloTexto = (labelItem: string) =>
  fields.array(
    fields.object({
      titulo: fields.text({ label: 'Título' }),
      texto: fields.text({ label: 'Texto', multiline: true }),
    }),
    { label: labelItem, itemLabel: (p) => p.fields.titulo.value || 'Item' }
  );

export default config({
  storage: { kind: 'local' },
  ui: { brand: { name: 'Webfoxy' } },
  singletons: {
    site: singleton({
      label: 'Conteúdo do site',
      path: 'src/content/site',
      format: 'json',
      schema: {
        marca: fields.object(
          {
            nome: fields.text({ label: 'Nome da marca' }),
            url: fields.url({ label: 'Endereço do site (domínio)' }),
            descricaoSeo: fields.text({ label: 'Descrição para o Google (até ~160 caracteres)', multiline: true }),
            email: fields.text({ label: 'E-mail de contato (deixe vazio enquanto não existir)' }),
            whatsapp: fields.text({ label: 'WhatsApp, só números com DDD. Ex.: 5511999999999' }),
            agendaUrl: fields.text({ label: 'Link da agenda (Cal.com, Google Agenda...)' }),
            instagram: fields.text({ label: 'Instagram (link)' }),
          },
          { label: 'Marca e contatos' }
        ),
        secoes: fields.object(
          {
            mostrarExemplos: fields.checkbox({ label: 'Mostrar seção "Exemplos de solução"', defaultValue: false }),
            mostrarProvaSocial: fields.checkbox({ label: 'Mostrar seção de depoimentos e cases', defaultValue: false }),
          },
          { label: 'Mostrar ou ocultar seções' }
        ),
        hero: fields.object(
          {
            selo: fields.text({ label: 'Selo acima do título' }),
            segundaLinha: fields.text({ label: 'Segunda linha' }),
            destaque: fields.text({ label: 'Trecho em itálico' }),
            titulo: fields.text({ label: 'Título' }),
            subtitulo: fields.text({ label: 'Subtítulo', multiline: true }),
            botao: fields.text({ label: 'Botão principal' }),
            botaoSecundario: fields.text({ label: 'Botão secundário' }),
            apoio: fields.text({ label: 'Indicadores separados por ·' }),
          },
          { label: 'Topo (Hero)' }
        ),
        projetos: fields.object({
          titulo: fields.text({ label: 'Título' }),
          destaque: fields.text({ label: 'Trecho em itálico' }),
          descricao: fields.text({ label: 'Descrição' }),
        }, { label: 'Faixa de projetos' }),
        problemas: fields.object(
          { titulo: fields.text({ label: 'Título' }), itens: textos('Situações', 'Situação') },
          { label: 'Problemas que resolvo' }
        ),
        ofertas: fields.object(
          {
            descricao: fields.text({ label: 'Descrição' }),
            titulo: fields.text({ label: 'Título' }),
            itens: fields.array(
              fields.object({
                titulo: fields.text({ label: 'Título' }),
                texto: fields.text({ label: 'Texto', multiline: true }),
                nota: fields.text({ label: 'Etiqueta (opcional)' }),
              }),
              { label: 'Ofertas', itemLabel: (p) => p.fields.titulo.value || 'Oferta' }
            ),
            suporteTitulo: fields.text({ label: 'Suporte: título' }),
            suporteTexto: fields.text({ label: 'Suporte: texto', multiline: true }),
          },
          { label: 'O que eu faço' }
        ),
        processo: fields.object(
          {
            titulo: fields.text({ label: 'Título' }),
            subtitulo: fields.text({ label: 'Subtítulo', multiline: true }),
            passos: tituloTexto('Passos'),
          },
          { label: 'Como funciona' }
        ),
        porque: fields.object(
          {
            titulo: fields.text({ label: 'Título' }),
            itens: tituloTexto('Motivos'),
            iaTitulo: fields.text({ label: 'Bloco de IA: título' }),
            iaTexto: fields.text({ label: 'Bloco de IA: texto', multiline: true }),
          },
          { label: 'Por que trabalhar comigo' }
        ),
        publico: fields.object(
          {
            titulo: fields.text({ label: 'Título' }),
            subtitulo: fields.text({ label: 'Subtítulo', multiline: true }),
            nichos: fields.array(
              fields.object({
                titulo: fields.text({ label: 'Segmento' }),
                itens: textos('Exemplos de sistemas', 'Exemplo'),
              }),
              { label: 'Segmentos', itemLabel: (p) => p.fields.titulo.value || 'Segmento' }
            ),
            fecho: fields.text({ label: 'Frase final' }),
          },
          { label: 'Para quem é' }
        ),
        exemplos: fields.object(
          {
            titulo: fields.text({ label: 'Título' }),
            aviso: fields.text({ label: 'Aviso "projeto demonstrativo"', multiline: true }),
            itens: fields.array(
              fields.object({
                titulo: fields.text({ label: 'Nome do projeto' }),
                problema: fields.text({ label: 'Problema', multiline: true }),
                solucao: fields.text({ label: 'Solução', multiline: true }),
              }),
              { label: 'Projetos demonstrativos', itemLabel: (p) => p.fields.titulo.value || 'Projeto' }
            ),
          },
          { label: 'Exemplos de solução' }
        ),
        sobre: fields.object(
          {
            titulo: fields.text({ label: 'Título' }),
            nome: fields.text({ label: 'Seu nome' }),
            papel: fields.text({ label: 'Cargo / papel' }),
            paragrafos: textos('Parágrafos', 'Parágrafo'),
            foto: fields.image({
              label: 'Sua foto',
              directory: 'public/images/sobre',
              publicPath: '/images/sobre/',
            }),
            linkedin: fields.url({ label: 'Perfil do LinkedIn' }),
            portfolio: fields.url({ label: 'Portfólio no Behance' }),
          },
          { label: 'Sobre mim' }
        ),
        piloto: fields.object(
          {
            titulo: fields.text({ label: 'Título' }),
            texto: fields.text({ label: 'Texto', multiline: true }),
            botao: fields.text({ label: 'Botão' }),
          },
          { label: 'Oferta de lançamento' }
        ),
        provaSocial: fields.object(
          {
            titulo: fields.text({ label: 'Título' }),
            depoimentos: fields.array(
              fields.object({
                texto: fields.text({ label: 'Depoimento (só com autorização do cliente)', multiline: true }),
                autor: fields.text({ label: 'Nome' }),
                empresa: fields.text({ label: 'Empresa' }),
              }),
              { label: 'Depoimentos', itemLabel: (p) => p.fields.autor.value || 'Depoimento' }
            ),
          },
          { label: 'Depoimentos e cases (oculta até ativar)' }
        ),
        faq: fields.object(
          {
            titulo: fields.text({ label: 'Título' }),
            itens: fields.array(
              fields.object({
                pergunta: fields.text({ label: 'Pergunta' }),
                resposta: fields.text({ label: 'Resposta', multiline: true }),
              }),
              { label: 'Perguntas', itemLabel: (p) => p.fields.pergunta.value || 'Pergunta' }
            ),
          },
          { label: 'Perguntas frequentes' }
        ),
        contato: fields.object(
          {
            titulo: fields.text({ label: 'Título' }),
            texto: fields.text({ label: 'Texto', multiline: true }),
            botaoAgenda: fields.text({ label: 'Botão da agenda' }),
            botaoWhatsapp: fields.text({ label: 'Botão do WhatsApp' }),
            botaoEnviar: fields.text({ label: 'Botão de enviar' }),
            segmentos: textos('Opções de segmento', 'Segmento'),
          },
          { label: 'Contato' }
        ),
      },
    }),
  },
});
