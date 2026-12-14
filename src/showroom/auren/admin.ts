import { projects, categories, banner, office, images } from './content';
import { requests, stages } from './demo';
import { el, group, button, select, field, panel, preview, setText } from '../panel';
const { area, menu, show, status } = panel();
const root = '/modelos/auren/';
const src = (i: number) => root + i + '.webp';
function photo(i: number) {
  const img = el('img');
  img.src = src(i);
  img.alt = images[i];
  return img;
}
function art(i: number, change: (n: number) => void) {
  const box = el('div'),
    img = photo(i);
  box.append(
    img,
    select('Imagem', images, images[i], (v) => {
      const n = images.indexOf(v);
      img.src = src(n);
      img.alt = v;
      change(n);
    }),
  );
  return box;
}
function edit(project: (typeof projects)[number]) {
  show('Ficha do projeto');
  const editor = el('article');
  editor.className = 'editor';
  const gallery = group();
  function refresh() {
    gallery.replaceChildren(
      ...project.gallery.map((id, i) => {
        const item = art(id, (n) => (project.gallery[i] = n));
        item.prepend(el('b', i ? 'Referência ' + i : 'Capa'));
        if (i)
          item.append(
            button('Tornar capa', () => {
              project.gallery.unshift(...project.gallery.splice(i, 1));
              refresh();
            }),
          );
        if (project.gallery.length > 1)
          item.append(
            button('Remover', () => {
              project.gallery.splice(i, 1);
              refresh();
            }),
          );
        return item;
      }),
    );
    if (project.gallery.length < images.length)
      gallery.append(
        button('Adicionar imagem', () => {
          project.gallery.push(images.findIndex((_, i) => !project.gallery.includes(i)));
          refresh();
        }),
      );
  }
  refresh();
  const view = button('Visualizar prévia', () => {
    if (!project.title || !project.text) {
      status.textContent = 'Informe o nome e a descrição do projeto.';
      status.focus();
      return;
    }
    preview(root + 'projetos/' + (project.slug || 'casa-copa') + '/', (doc) => {
      setText(doc, 'h1', project.title);
      setText(doc, '[data-description]', project.text);
      setText(doc, '[data-category]', project.category + ' · Projeto conceitual');
      doc
        .querySelectorAll('.columns p')
        .forEach((p, i) => (p.textContent = [project.concept, project.challenge, project.solution][i]));
      doc.querySelector('.gallery')!.replaceChildren(
        ...project.gallery.map((id, i) => {
          const figure = el('figure');
          figure.append(
            photo(id),
            el('figcaption', i ? 'Referência de atmosfera e materiais' : 'Perspectiva conceitual'),
          );
          return figure;
        }),
      );
    });
  });
  view.className = 'primary';
  editor.append(
    field('Nome do projeto', project.title, (v) => (project.title = v)),
    select('Categoria', categories, project.category, (v) => (project.category = v)),
    field('Descrição', project.text, (v) => (project.text = v), true),
    field('Conceito', project.concept, (v) => (project.concept = v)),
    field('Desafio', project.challenge, (v) => (project.challenge = v)),
    field('Solução', project.solution, (v) => (project.solution = v)),
    el('h3', 'Galeria'),
    gallery,
    group(
      view,
      button('Voltar ao portfólio', () => navigate('Portfólio')),
    ),
  );
  area.append(editor);
  editor.querySelector('input')!.focus();
}
const tabs = {
  Portfólio: () => {
    area.append(
      group(
        button('Cadastrar projeto', () => {
          const project = {
            ...projects[0],
            slug: '',
            title: 'Novo projeto',
            text: '',
            concept: '',
            challenge: '',
            solution: '',
            gallery: [6, 7],
          };
          projects.unshift(project);
          edit(project);
        }),
      ),
    );
    for (const p of projects) {
      const tile = el('article');
      tile.append(
        photo(p.gallery[0]),
        el('small', p.category),
        el('h3', p.title),
        el('p', p.text),
        button('Editar projeto', () => edit(p)),
      );
      area.append(tile);
    }
  },
  Categorias: () => {
    function save(name: string, index: number) {
      if (!name || categories.includes(name)) {
        status.textContent = 'Informe um nome único.';
        return;
      }
      projects.filter((p) => p.category === categories[index]).forEach((p) => (p.category = name));
      categories[index] = name;
      navigate('Categorias');
    }
    [...categories, ''].forEach((label, i) => {
      let value = label;
      area.append(
        group(
          field(label ? 'Categoria' : 'Nova categoria', value, (v) => (value = v)),
          button(label ? 'Renomear' : 'Adicionar', () => save(value, i)),
        ),
      );
    });
  },
  Banner: () => {
    area.append(
      group(
        art(banner.image, (n) => (banner.image = n)),
        field('Frase de abertura', banner.title, (v) => (banner.title = v), true),
        button('Visualizar prévia', () =>
          preview(root, (doc) => {
            setText(doc, 'h1', banner.title);
            const img = doc.querySelector<HTMLImageElement>('.cover img')!;
            img.src = src(banner.image);
            img.alt = images[banner.image];
          }),
        ),
      ),
    );
  },
  Escritório: () => {
    area.append(
      field('Título', office.title, (v) => (office.title = v)),
      field('Apresentação', office.text, (v) => (office.text = v), true),
      group(
        button('Visualizar prévia', () =>
          preview(root + 'sobre/', (doc) => {
            setText(doc, 'h1', office.title);
            setText(doc, '.office p', office.text);
          }),
        ),
      ),
    );
  },
  Orçamentos: () => {
    for (const item of requests) {
      const card = el('article');
      card.append(
        el('small', item.service + ' · ' + item.size + ' m²'),
        el('h3', item.title),
        select('Situação', stages, item.status, (v) => {
          item.status = v;
          status.textContent = item.title + ' · ' + v + ' (simulação)';
        }),
      );
      area.append(card);
    }
  },
};
function navigate(key: keyof typeof tabs) {
  status.textContent = '';
  show(key);
  tabs[key]();
}
for (const key of Object.keys(tabs) as (keyof typeof tabs)[])
  menu.append(button(key, () => navigate(key)));
navigate('Portfólio');
