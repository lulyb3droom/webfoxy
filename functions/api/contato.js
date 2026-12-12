// Cloudflare Pages Function: recebe o formulário e envia o e-mail via Resend.
// Os segredos ficam nas variáveis de ambiente do servidor (nunca no front-end):
//   RESEND_API_KEY  chave do Resend
//   CONTACT_TO      e-mail que recebe as mensagens
//   CONTACT_FROM    remetente verificado no Resend (ex.: "Webfoxy <contato@seudominio.com.br>")

const limite = (v, n) => String(v ?? '').trim().slice(0, n);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

export async function onRequestPost({ request, env }) {
  let d;
  try { d = await request.json(); } catch { return json({ erro: 'Requisição inválida' }, 400); }

  if (d.site) return json({ ok: true }); // campo-isca: robôs preenchem, pessoas não

  const dados = {
    nome: limite(d.nome, 120),
    empresa: limite(d.empresa, 120),
    segmento: limite(d.segmento, 60),
    whatsapp: limite(d.whatsapp, 30),
    email: limite(d.email, 160),
    mensagem: limite(d.mensagem, 3000),
  };
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email);
  if (!dados.nome || !dados.empresa || !dados.whatsapp || !dados.mensagem || !emailOk || d.consentimento !== 'on') {
    return json({ erro: 'Dados incompletos' }, 400);
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return json({ erro: 'Formulário ainda não configurado' }, 503);
  }

  const html = Object.entries(dados)
    .map(([k, v]) => `<p><strong>${k}:</strong> ${esc(v).replace(/\n/g, '<br>')}</p>`)
    .join('') + '<p><em>Consentimento LGPD: aceito no formulário.</em></p>';

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: dados.email,
      subject: `Novo contato pelo site: ${dados.empresa}`,
      html,
    }),
  });
  return r.ok ? json({ ok: true }) : json({ erro: 'Falha ao enviar' }, 502);
}
