/**
 * RODEIO FEST 2026 — dados da cobertura (07.08 / noite de abertura).
 *
 * Fotos REAIS de Eduardo Magon na noite de 07/08 (Matheus & Kauan + Ícaro e Gilmar),
 * com marca d'água Magon. Blocos: show/palco, montaria/arena e público.
 * Ainda em processamento: VÍDEO da noite e a GALERIA COMPLETA em alta.
 *
 * Para adicionar mais fotos: solte os .webp em /public/images/rodeio/ e inclua na
 * lista correspondente abaixo. Nenhuma mudança de layout é necessária.
 */

export const rodeioEvent = {
  name: 'São Carlos Rodeio Fest 2026',
  nightLabel: 'Night 01 · Abertura',
  dateLabel: '07 de agosto de 2026',
  dateShort: '07.08',
  location: 'São Carlos — SP',
  festivalRange: '07 a 15 de agosto de 2026',
  acts: ['Matheus & Kauan', 'Ícaro e Gilmar'],
  credit: 'Cobertura fotográfica e audiovisual por Eduardo Magon',
}

export interface RodeioImage {
  src: string
  alt: string
}

export const rodeioHero: RodeioImage = {
  src: '/images/rodeio/rodeio-hero.webp',
  alt: 'Palco principal do São Carlos Rodeio Fest 2026 na noite de 07 de agosto',
}

/** Palco, artistas e show — noite de 07.08. */
export const rodeioShowImages: RodeioImage[] = [
  { src: '/images/rodeio/rodeio-palco-01.webp', alt: 'Palco principal iluminado — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-01.webp', alt: 'Cantor com chapéu segurando o microfone sob a luz azul do palco — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-02.webp', alt: 'Sanfoneiro em close durante o show — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-03.webp', alt: 'Cantora no palco durante a apresentação — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-04.webp', alt: 'Músico ao teclado com chapéu no palco — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-05.webp', alt: 'Cantor ao microfone sob luz vermelha — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-06.webp', alt: 'Cantor com chapéu durante o show — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-07.webp', alt: 'Cantor ao microfone no palco — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-08.webp', alt: 'Performance no palco durante o show — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-09.webp', alt: 'Cantor de boné ao microfone — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-10.webp', alt: 'Cantor durante o show sob luz azul — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-show-11.webp', alt: 'Banda completa no palco — Rodeio Fest 2026, 07.08' },
]

/** Montaria, cerimônia e arena — noite de 07.08. */
export const rodeioMontariaImages: RodeioImage[] = [
  { src: '/images/rodeio/rodeio-montaria-01.webp', alt: 'Peão montado a cavalo na arena — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-montaria-02.webp', alt: 'Montaria em cavalo bravo na arena — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-montaria-03.webp', alt: 'Salto do cavalo durante a montaria — Rodeio Fest 2026, 07.08' },
]

/** Público e plateia — noite de 07.08. */
export const rodeioPublicoImages: RodeioImage[] = [
  { src: '/images/rodeio/rodeio-publico-01.webp', alt: 'Mulher de chapéu de cowboy na plateia — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-02.webp', alt: 'Casal sorrindo durante o show — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-03.webp', alt: 'Retrato de mulher na plateia — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-04.webp', alt: 'Mulher de chapéu olhando para o palco — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-05.webp', alt: 'Mulher de chapéu de cowboy na noite do rodeio — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-06.webp', alt: 'Retrato no público durante o show — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-07.webp', alt: 'Casal na plateia acompanhando a noite — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-08.webp', alt: 'Casal jovem no público — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-09.webp', alt: 'Público acompanhando o show — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-10.webp', alt: 'Homem na plateia durante a apresentação — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-11.webp', alt: 'Público de chapéu na noite de abertura — Rodeio Fest 2026, 07.08' },
  { src: '/images/rodeio/rodeio-publico-12.webp', alt: 'Retrato de homem de chapéu no público — Rodeio Fest 2026, 07.08' },
]

/** Fotos exclusivas (pagas) — preview borrado no site, originais no Google Drive. */
export const rodeioExclusiveImages: RodeioImage[] = [
  { src: '/images/rodeio/rodeio-show-03.webp', alt: 'Foto exclusiva — Rodeio Fest 2026' },
  { src: '/images/rodeio/rodeio-montaria-02.webp', alt: 'Foto exclusiva — Rodeio Fest 2026' },
  { src: '/images/rodeio/rodeio-publico-04.webp', alt: 'Foto exclusiva — Rodeio Fest 2026' },
  { src: '/images/rodeio/rodeio-show-06.webp', alt: 'Foto exclusiva — Rodeio Fest 2026' },
  { src: '/images/rodeio/rodeio-publico-07.webp', alt: 'Foto exclusiva — Rodeio Fest 2026' },
  { src: '/images/rodeio/rodeio-montaria-03.webp', alt: 'Foto exclusiva — Rodeio Fest 2026' },
]

export const RODEIO_PIX = {
  chave: 'contato@magonfotografia.com.br',
  tipo: 'E-mail',
  nome: 'Eduardo H Magon',
  valor: 'R$ 200,00',
  descricao: 'Todas as fotos do dia 07 + vídeos bônus',
}

export const WHATSAPP_EXCLUSIVAS =
  'https://wa.me/5516999942889?text=Ol%C3%A1!%20Fiz%20o%20Pix%20para%20as%20fotos%20exclusivas%20do%20Rodeio%20Fest%20(07.08).%20Segue%20comprovante%3A'

/** Pasta pública (Google Drive) com a seleção liberada para a imprensa da região — noite de 07.08. */
export const DRIVE_IMPRENSA =
  'https://drive.google.com/drive/folders/1XrSvTBgmQtaOUVI_EnmQTxqmA8b9hpUE?usp=sharing'

/** Ainda em processamento — entra aqui em breve. */
export const rodeioComingSoon = [
  { key: 'video', label: 'Vídeo da noite', note: 'O corte da cobertura — em produção' },
  { key: 'galeria', label: 'Galeria completa', note: 'Seleção final em alta — em breve' },
]

export const WHATSAPP_PARTICIPANTE =
  'https://wa.me/5516999942889?text=Ol%C3%A1!%20Quero%20saber%20sobre%20as%20fotos%20do%20Rodeio%20Fest%20S%C3%A3o%20Carlos%202026%20(07.08)'
export const WHATSAPP_IMPRENSA =
  'https://wa.me/5516999942889?text=Ol%C3%A1!%20Sou%20da%20imprensa%20e%20quero%20falar%20sobre%20a%20cobertura%20do%20Rodeio%20Fest%20(07.08)'

/* ============================================================================
 * NOITE 02 — 08.08 · Leonardo e Natanzinho (mesma página da cobertura)
 * ==========================================================================*/

export const rodeioDia08 = {
  nightLabel: 'Night 02 · 08.08',
  dateLabel: '08 de agosto de 2026',
  dateShort: '08.08',
  acts: ['Leonardo', 'Natanzinho'],
}

/** Foto de destaque (paisagem) — noite de 08.08. */
export const rodeioDia08Feature: RodeioImage = {
  src: '/images/rodeio-08/rodeio08-feature.webp',
  alt: 'Natanzinho de frente para o público lotado — Rodeio Fest 2026, 08.08',
}

/** Artistas no palco — Leonardo e Natanzinho, noite de 08.08. */
export const rodeioDia08ArtistaImages: RodeioImage[] = [
  { src: '/images/rodeio-08/rodeio08-artista-01.webp', alt: 'Leonardo cantando no palco — Rodeio Fest 2026, 08.08' },
  { src: '/images/rodeio-08/rodeio08-artista-02.webp', alt: 'Leonardo ao microfone durante o show — Rodeio Fest 2026, 08.08' },
  { src: '/images/rodeio-08/rodeio08-artista-03.webp', alt: 'Natanzinho de chapéu com os braços erguidos no palco — Rodeio Fest 2026, 08.08' },
  { src: '/images/rodeio-08/rodeio08-artista-04.webp', alt: 'Natanzinho de chapéu ao microfone — Rodeio Fest 2026, 08.08' },
  { src: '/images/rodeio-08/rodeio08-artista-05.webp', alt: 'Natanzinho cantando de perfil — Rodeio Fest 2026, 08.08' },
  { src: '/images/rodeio-08/rodeio08-artista-06.webp', alt: 'Leonardo no palco com as bailarinas — Rodeio Fest 2026, 08.08' },
  { src: '/images/rodeio-08/rodeio08-artista-07.webp', alt: 'Natanzinho erguendo o chapéu para o público — Rodeio Fest 2026, 08.08' },
  { src: '/images/rodeio-08/rodeio08-artista-08.webp', alt: 'Leonardo no palco com projeção colorida — Rodeio Fest 2026, 08.08' },
]

/** Público e plateia — noite de 08.08. */
export const rodeioDia08PublicoImages: RodeioImage[] = [
  { src: '/images/rodeio-08/rodeio08-publico-01.webp', alt: 'Plateia lotada durante o show — Rodeio Fest 2026, 08.08' },
  { src: '/images/rodeio-08/rodeio08-publico-02.webp', alt: 'Público na arena acompanhando a noite — Rodeio Fest 2026, 08.08' },
  { src: '/images/rodeio-08/rodeio08-publico-03.webp', alt: 'Chamas no palco e público em festa — Rodeio Fest 2026, 08.08' },
]

/* ============================================================================
 * NOITE 03 — 14.08 · Lucylla & Luciana, Zé Neto & Cristiano, Dennis DJ
 * ==========================================================================*/

export const rodeioDia14 = {
  nightLabel: 'Night 03 · 14.08',
  dateLabel: '14 de agosto de 2026',
  dateShort: '14.08',
  acts: ['Lucylla & Luciana', 'Zé Neto & Cristiano', 'Dennis DJ'],
}

/** Foto de destaque (paisagem) — noite de 14.08. */
export const rodeioDia14Feature: RodeioImage = {
  src: '/images/rodeio-14/rodeio14-feature.webp',
  alt: 'Dennis DJ no palco principal — Rodeio Fest 2026, 14.08',
}

/** Lucylla & Luciana — palco, noite de 14.08. */
export const rodeioDia14LucyllaImages: RodeioImage[] = [
  { src: '/images/rodeio-14/rodeio14-lucylla-01.webp', alt: 'Lucylla & Luciana no palco — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-lucylla-02.webp', alt: 'Lucylla & Luciana cantando — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-lucylla-03.webp', alt: 'Lucylla & Luciana durante o show — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-lucylla-04.webp', alt: 'Lucylla & Luciana ao microfone — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-lucylla-05.webp', alt: 'Lucylla & Luciana na performance — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-lucylla-06.webp', alt: 'Lucylla & Luciana no palco com a banda — Rodeio Fest 2026, 14.08' },
]

/** Zé Neto & Cristiano — palco, noite de 14.08. */
export const rodeioDia14ZeNetoImages: RodeioImage[] = [
  { src: '/images/rodeio-14/rodeio14-zeneto-01.webp', alt: 'Zé Neto & Cristiano no palco — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-zeneto-02.webp', alt: 'Zé Neto & Cristiano durante o show — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-zeneto-03.webp', alt: 'Zé Neto & Cristiano cantando — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-zeneto-04.webp', alt: 'Zé Neto & Cristiano ao microfone — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-zeneto-05.webp', alt: 'Zé Neto & Cristiano na arena — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-zeneto-06.webp', alt: 'Zé Neto & Cristiano com o público — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-zeneto-07.webp', alt: 'Zé Neto & Cristiano sob a luz do palco — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-zeneto-08.webp', alt: 'Zé Neto & Cristiano na performance — Rodeio Fest 2026, 14.08' },
]

/** Dennis DJ — palco, noite de 14.08. */
export const rodeioDia14DennisImages: RodeioImage[] = [
  { src: '/images/rodeio-14/rodeio14-dennis-01.webp', alt: 'Dennis DJ na mesa de som — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-dennis-02.webp', alt: 'Dennis DJ animando o público — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-dennis-03.webp', alt: 'Dennis DJ no palco — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-dennis-04.webp', alt: 'Dennis DJ durante a performance — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-dennis-05.webp', alt: 'Dennis DJ com efeitos de luz — Rodeio Fest 2026, 14.08' },
  { src: '/images/rodeio-14/rodeio14-dennis-06.webp', alt: 'Dennis DJ de frente para a plateia — Rodeio Fest 2026, 14.08' },
]
