# Ativos visuais

Arquivos em public/images/webfoxy. Cada elemento tem um PNG com canal alpha e um WebP para exibição. Os PNGs da raposa e da arquitetura são as saídas originais do gerador. Os demais PNGs são construídos individualmente por scripts/visual-assets.mjs com Sharp, curvas vetoriais e ruído determinístico. A página de referência não é distribuída no site.

| Pasta | Arquivos sem extensão | Dimensão do PNG |
| --- | --- | --- |
| hero | hero-fox | 1122 × 1402 |
| hero | hero-grid, hero-geometric-block, hero-sun, hero-arch, hero-sparkle, hero-orbit | 1800 × 1758 |
| hero | hero-wave-orange, hero-wave-peach, hero-wave-charcoal, hero-wave-cream | 1800 × 1758 |
| projects | projects-abstract | 1983 × 793 |
| textures | texture-paper, texture-grain | 256 × 256 |

A raposa original fica abaixo da recomendação de 1600 px. Em uma composição de 600 px ela ocupa 426 px de largura. A resolução original foi preservada sem ampliação artificial. As texturas são ladrilhos com opacidade baixa.

HeroArt.astro empilha bloco, grade, sol, pêssego e laranja traseiro, raposa, creme, laranja frontal, arco, carvão, linhas de construção e estrela. A mesma onda laranja é recortada em duas instâncias. A transparência permite que o fundo de papel atravesse os espaços vazios. As camadas usam uma prancheta comum de 600 × 586 unidades. A arte arquitetônica usa object-fit cover na faixa de projetos.

Execute `node scripts/visual-assets.mjs` na raiz após npm ci para reconstruir formas e WebPs. O script confere a presença do alpha e a existência de pixels transparentes e visíveis em cada formato. A revisão de halos e cortes é visual e deve incluir ambos os temas.

A raposa e a arquitetura foram geradas para a Webfoxy com OpenAI ImageGen a partir da referência enviada. Os elementos geométricos são próprios do projeto. Consulte brand/playfair-license.txt, brand/lucide-license.txt e public/modelos/licencas/inter.txt para as licenças dos arquivos de terceiros.
