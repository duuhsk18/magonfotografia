import type { Metadata } from 'next'
import { RodeioCoverage } from '@/components/gallery/rodeio-coverage'

/**
 * Página de LINK PRIVADO — clone da cobertura pública (07.08) com a seção de
 * materiais exclusivos (grid borrado + desbloqueio via Pix). Não é linkada no
 * site e é marcada como noindex/nofollow: o acesso é feito pelo link
 * compartilhado manualmente (WhatsApp) com quem vai comprar.
 */
export const metadata: Metadata = {
  title: 'Rodeio Fest 2026 — Material exclusivo (07.08) | Magon Fotografia',
  description:
    'Acesso privado às fotos exclusivas em alta resolução e vídeos bônus da cobertura do São Carlos Rodeio Fest 2026 — noite de 07 de agosto.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
}

export default function RodeioFestExclusivasPage() {
  return <RodeioCoverage showExclusive />
}
