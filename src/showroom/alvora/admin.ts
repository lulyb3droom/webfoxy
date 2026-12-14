import { pages, services, team, faq, posts } from './content';
import { access, opportunities, stages, owners, editorial } from './demo';
import { el, group, button, select, field, preview, setText, panel, metric } from '../panel';
const { area, menu, status, show } = panel();
const root = '/modelos/alvora/';
const profile = document.querySelector<HTMLSelectElement>('#profile')!;
type Role = keyof typeof access;
let role: Role = 'Diretoria';
let moduleName = 'Visão geral';
let active = 0;
const collections = {
  Páginas: pages,
  Serviços: services,
  Equipe: team,
  FAQ: faq,
  Artigos: posts,
  'Fluxo editorial': posts,
};
const settings = {
  Privacidade: {
    'Prazo fictício de retenção': ['Sem retenção', '7 dias', '30 dias'],
    'Medição simulada': ['Desligada', 'Ligada'],
  },
  Configurações: {
    'Frequência do resumo comercial': ['Semanal', 'Diária', 'Desativada'],
    'Alertas de revisão': ['Ativos', 'Inativos'],
  },
};
const preferences = new Map<string, string>();
function content(name: keyof typeof collections) {
  const list = collections[name];
  const article = list === posts;
  const row = list[active];
  const post = posts[active];
  const choices = el('label', 'Selecionar registro');
  const pick = el('select');
  list.forEach((item, i) =>
    pick.add(new Option(item.title + (article ? ' · ' + posts[i].status : ''), String(i))),
  );
  pick.value = String(active);
  pick.onchange = () => {
    active = pick.selectedIndex;
    render();
  };
  choices.append(pick);
  area.append(choices);
  if (name === 'Artigos')
    area.append(
      button('Criar artigo', () => {
        posts.unshift({
          ...posts[0],
          slug: '',
          title: 'Novo artigo',
          text: '',
          body: '',
          status: editorial[0],
        });
        active = 0;
        render();
      }),
    );
  const editor = el('article');
  const inputs = [
    field(name === 'FAQ' ? 'Pergunta' : 'Título', row.title, (v) => {
      row.title = v;
      pick.options[active].text = v;
    }),
    field(name === 'FAQ' ? 'Resposta' : 'Descrição', row.text, (v) => (row.text = v), true),
  ];
  if (article) {
    inputs.push(
      field('Categoria', post.category, (v) => (post.category = v)),
      field('Conteúdo', post.body, (v) => (post.body = v), true),
    );
    const states =
      role === 'Marketing'
        ? editorial.slice(0, 2)
        : role === 'Revisor'
          ? editorial.slice(2, 5)
          : editorial;
    const proposed = select(
      'Mover para',
      states,
      states.includes(post.status) ? post.status : states[0],
      () => {},
    );
    editor.append(
      el('p', 'Estado atual · ' + post.status),
      group(
        proposed,
        button('Aplicar etapa', () => {
          if (!post.title || !post.text || !post.body) {
            status.textContent = 'Preencha título, descrição e conteúdo.';
            return;
          }
          post.status = proposed.querySelector('select')!.value;
          status.textContent = post.status + ' · somente nesta simulação';
          render();
        }),
      ),
    );
  }
  const view = button('Visualizar prévia', () => {
    const path =
      list === pages
        ? pages[active].slug
        : list === services
          ? 'servicos/' + services[active].slug
          : article
            ? 'blog/' + (post.slug || 'fluxo-de-caixa')
            : list === team
              ? 'equipe'
              : '';
    preview(root + (path ? path + '/' : ''), (doc) => {
      if (list === faq || list === team) {
        const key = list === faq ? 'faq' : 'team';
        list.forEach((item, i) => {
          const target = '[data-' + key + '="' + i + '"]';
          setText(doc, target + (list === faq ? ' summary' : ' h3'), item.title);
          setText(doc, target + ' p', item.text);
          if (list === faq) doc.querySelector(target)?.setAttribute('open', '');
        });
        doc.querySelector('[data-' + key + '="' + active + '"]')?.scrollIntoView();
      } else {
        setText(doc, '[data-title]', row.title);
        setText(doc, '[data-text]', row.text);
        if (article) {
          setText(doc, 'article img + p', post.body);
          setText(doc, '.intro small', post.category);
          setText(doc, 'article p:nth-child(2)', 'Simulação · ' + post.status);
        }
      }
    });
  });
  view.className = 'primary';
  editor.append(...inputs, view);
  area.append(editor);
  if (article) area.append(el('p', 'Etapas disponíveis à diretoria: ' + editorial.join(' → ')));
}
let board = false,
  query = '',
  filter = '';
function commercial() {
  const results = el('div');
  const list = opportunities;
  const total = (s: string) => list.filter((o) => o.status === s).length;
  area.append(
    group(
      metric(list.length, 'Oportunidades'),
      metric(total('Novo'), 'Novas'),
      metric(total('Convertido'), 'Conversões'),
    ),
  );
  function draw() {
    results.replaceChildren();
    results.className = board ? 'board' : '';
    const matches = list.filter(
      (r) => (!filter || r.status === filter) && r.title.toLowerCase().includes(query.toLowerCase()),
    );
    if (!matches.length) {
      results.append(el('p', 'Sem oportunidades nesta seleção.'));
      return;
    }
    const columns = stages.map((s) => {
      const col = el('div');
      col.append(el('b', s));
      if (board) results.append(col);
      return col;
    });
    matches.forEach((r) => {
      const item = el('article'),
        history = el('details');
      history.append(el('summary', 'Histórico'), el('p', r.history.join(' → ')));
      item.append(
        el('h3', r.title),
        select('Status', stages, r.status, (v) => {
          r.status = v;
          r.history.push(v);
          status.textContent = r.title + ' · ' + v;
          render();
        }),
        select('Responsável', owners, r.owner, (v) => {
          r.owner = v;
          r.history.push(v);
          draw();
        }),
        history,
      );
      (board ? columns[stages.indexOf(r.status)] : results).append(item);
    });
  }
  area.append(
    group(
      field('Buscar empresa', query, (v) => {
        query = v;
        draw();
      }),
      select('Etapa', ['Todas', ...stages], filter || 'Todas', (v) => {
        filter = v === 'Todas' ? '' : v;
        draw();
      }),
      button(board ? 'Lista' : 'Kanban', () => {
        board = !board;
        render();
      }),
    ),
    results,
  );
  draw();
}
function navigate(name: string) {
  moduleName = name;
  active = 0;
  status.textContent = '';
  render();
}
function render() {
  show(moduleName);
  if (moduleName in collections) return content(moduleName as keyof typeof collections);
  if (moduleName === 'Comercial') return commercial();
  if (moduleName === 'Visão geral') {
    area.append(
      group(
        metric(services.length, 'Serviços'),
        metric(posts.filter((p) => p.status === 'Publicado').length, 'Artigos publicados'),
        metric(opportunities.length, 'Oportunidades fictícias'),
      ),
    );
    area.append(
      el('h3', 'Atalhos de ' + role),
      group(...access[role].slice(1, 5).map((n) => button(n, () => navigate(n)))),
    );
  } else if (moduleName === 'Usuários e permissões') {
    Object.entries(access).forEach(([name, items], i) =>
      area.append(
        group(
          el(
            'b',
            ['Clara Monteiro', 'Lia Pontal', 'Mar Bessa', 'Caio Neri', 'Ivo Freixo'][i] + ' · ' + name,
          ),
          el('p', items.join(', ')),
        ),
      ),
    );
  } else if (moduleName === 'Documentação técnica') {
    area.append(
      el(
        'p',
        'Páginas estáticas geradas pelo Astro. O painel carrega cópias de dados fictícios na memória da aba. A prévia abre uma página local em um quadro e substitui apenas o texto.',
      ),
      el(
        'p',
        'Use Artigos para criar um rascunho. A revisão altera o estado editorial. Diretoria simula a publicação. Recarregar limpa tudo. Não há API de escrita ou envio de contatos.',
      ),
    );
  } else {
    area.append(
      el('p', 'Exercício de configuração. Nenhum dado é retido e nenhuma integração é ativada.'),
    );
    Object.entries(settings[moduleName as keyof typeof settings]).forEach(([key, options]) =>
      area.append(
        select(key, options, preferences.get(key) || options[0], (v) => {
          preferences.set(key, v);
          status.textContent = 'Preferência simulada nesta página.';
        }),
      ),
    );
  }
}
function changeRole() {
  role = profile.value as Role;
  menu.replaceChildren(...access[role].map((n) => button(n, () => navigate(n))));
  navigate('Visão geral');
}
Object.keys(access).forEach((r) => profile.add(new Option(r, r)));
profile.onchange = changeRole;
changeRole();
