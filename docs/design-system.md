# Sistema visual institucional

A fonte dos tokens é o início de src/styles/global.css. Base.astro aplica esse CSS à página inicial, ao catálogo, à política e aos termos. Cada demonstração importa sua própria folha.

| Uso | Token | Claro |
| --- | --- | --- |
| Papel e superfície secundária | --bg, --bg-2 | #F7F0E6, #EFE5D7 |
| Acento, ação e luz | --accent, --accent-dark, --accent-light | #F4510B, #C83B08, #FFAA60 |
| Texto, faixa e texto auxiliar | --text, --charcoal, --muted | #191817, #252321, #55514C |
| Contorno e branco | --border, --white | #DDD4C8, #FFFFFF |
| Links em papel | --accent-text | #AF3406 |

Reserve o laranja vivo para elementos gráficos. Para texto branco nas ações, use a variante escura. Em modo escuro, mantenha o papel carvão e os links claros. A preferência manual no rodapé usa wf-tema. Na primeira visita vale a preferência do sistema.

Playfair Display variável em peso 500 dá forma aos títulos. O itálico é um arquivo de fonte próprio. Inter variável atende leitura, navegação, botões e títulos dos cartões. As fontes são locais. As assinaturas são as originais em public/images/logo.svg e public/favicon.svg.

## Componentes

- Base.astro fornece cabeçalho, navegação por âncoras, controle de tema, rodapé, consentimento e metadados. O link Conteúdo leva às perguntas frequentes. Modelos no rodapé abre a galeria diretamente.
- HeroArt.astro separa arte decorativa e texto. O conteúdo editável fica em src/content/site.json. No editor, os indicadores usam o separador ·.
- Os quatro cartões usam ícones Lucide, setas e links de contato. O segundo recebe destaque. A faixa carvão é um único link para /modelos/.
- O agendamento está na metodologia, no contato e no rodapé. ContactFields.astro e WhatsApp.astro mantêm o fluxo de consentimento e revisão pelo cliente.
- Em telas pequenas a grade se reorganiza, o menu usa botão com aria-expanded e fecha por Escape. Manter foco visível, links descritivos e suporte a prefers-reduced-motion. A conformidade deve ser reavaliada depois de mudanças de texto ou cor.
