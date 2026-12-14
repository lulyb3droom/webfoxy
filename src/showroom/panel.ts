// Every panel owns its state for the lifetime of this document.
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
export function group(...children: HTMLElement[]) {
  const wrapper = el('div');
  wrapper.className = 'group';
  wrapper.append(...children);
  return wrapper;
}
export function button(label: string, run: () => void) {
  const node = el('button', label);
  node.type = 'button';
  node.onclick = run;
  return node;
}
export function select(label: string, values: string[], value: string, change: (v: string) => void) {
  const wrap = el('label', label),
    field = el('select');
  for (const option of values) field.add(new Option(option, option));
  field.value = value;
  field.onchange = () => change(field.value);
  wrap.append(field);
  return wrap;
}
export function field(label: string, value: string, change: (v: string) => void, multi = false) {
  const wrap = el('label', label),
    input = multi ? el('textarea') : el('input');
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.value = value;
  input.maxLength = multi ? 2400 : 120;
  input.oninput = () => change(input.value.trim());
  wrap.append(input);
  return wrap;
}
export function preview(path: string, apply: (doc: Document) => void) {
  const dialog = document.querySelector('dialog')!;
  const frame = dialog.querySelector('iframe')!;
  frame.onload = () => {
    const doc = frame.contentDocument!;
    apply(doc);
    doc.querySelectorAll('a,button,input,textarea,select').forEach((n) => n.setAttribute('inert', ''));
  };
  frame.src = path;
  dialog.showModal();
  dialog.onclose = () => {
    frame.onload = null;
    frame.removeAttribute('src');
  };
}
export function setText(doc: Document, selector: string, value: string) {
  const node = doc.querySelector(selector);
  if (node) node.textContent = value;
}
export function panel() {
  const area = document.querySelector<HTMLElement>('#workspace')!;
  const menu = document.querySelector<HTMLElement>('#tools')!;
  const status = document.querySelector<HTMLElement>('#status')!;
  const reset = document.querySelector<HTMLButtonElement>('#reset')!;
  reset.onclick = () => location.reload();
  const show = (name: string) => {
    area.replaceChildren(el('h2', name));
    for (const b of menu.querySelectorAll('button'))
      b.setAttribute('aria-pressed', String(b.textContent === name));
  };
  return { area, menu, status, show };
}
export function metric(value: number, title: string) {
  const item = group(el('strong', String(value)), el('span', title));
  item.className = 'metric';
  return item;
}
