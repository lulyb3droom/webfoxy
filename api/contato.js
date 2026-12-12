// Vercel Serverless Function: recebe o formulário e envia o e-mail via Resend.
// Equivalente ao functions/api/contato.js (Cloudflare), adaptado para a Vercel.
// Os segredos ficam nas variáveis de ambiente do painel da Vercel (nunca no código):
//   RESEND_API_KEY  chave do Resend
//   CONTACT_TO      e-mail que recebe as mensagens
//   CONTACT_FROM    remetente verificado no Resend (ex.: "Webfoxy <contato@seudominio.com.br>")

const limite = (v, n) => String(v ?? '').trim().slice(0, n);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

async function lerCorpo(req) {
  if (req.body && typeof req.body === 'object' && Object.keys(req.body).length > 0) return req.body;
  if (typeof req.body === 'string' && req.body) return JSON.parse(req.body);
  // Fallback (ex.: vercel dev sem parser): lê a stream da requisição.
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString('utf-8') || '{}');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido' });

  let d;
  try { d = await lerCorpo(req); } catch { return res.status(400).json({ erro: 'Requisição inválida' }); }

  if (d.site) return res.status(200).json({ ok: true }); // campo-isca: robôs preenchem, pessoas não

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
    return res.status(400).json({ erro: 'Dados incompletos' });
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    return res.status(503).json({ erro: 'Formulário ainda não configurado' });
  }

  const html = Object.entries(dados)
    .map(([k, v]) => `<p><strong>${k}:</strong> ${esc(v).replace(/\n/g, '<br>')}</p>`)
    .join('') + '<p><em>Consentimento LGPD: aceito no formulário.</em></p>';

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      reply_to: dados.email,
      subject: `Novo contato pelo site: ${dados.empresa}`,
      html,
    }),
  });
  return r.ok ? res.status(200).json({ ok: true }) : res.status(502).json({ erro: 'Falha ao enviar' });
}
