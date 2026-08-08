import type { Metadata } from 'next'
import { RodeioCoverage } from '@/components/gallery/rodeio-coverage'

export const metadata: Metadata = {
  title: 'Rodeio Fest 2026 — Cobertura 07.08 | Magon Fotografia',
  description:
    'Cobertura fotográfica e audiovisual do São Carlos Rodeio Fest 2026 — noite de 07 de agosto, com Matheus & Kauan e Ícaro e Gilmar, por Eduardo Magon. Montaria, vídeo e galeria completa em breve.',
  keywords: [
    'Rodeio Fest São Carlos 2026',
    'São Carlos Rodeio Fest 07 de agosto',
    'fotos Matheus e Kauan São Carlos',
    'fotos Ícaro e Gilmar São Carlos',
    'cobertura fotográfica rodeio São Carlos',
    'fotógrafo de show São Carlos',
    'Magon Fotografia',
  ],
  openGraph: {
    title: 'Rodeio Fest 2026 — Cobertura da noite de 07.08',
    description:
      'Matheus & Kauan + Ícaro e Gilmar. Cobertura por Eduardo Magon. Montaria, vídeo e galeria completa em breve.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Magon Fotografia',
    url: 'https://www.magonfotografia.com.br/eventos/sao-carlos-rodeio-fest-2026',
    images: [
      {
        url: 'https://www.magonfotografia.com.br/og/rodeio-fest-2026.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Rodeio Fest 2026 — cobertura da noite de 07.08 por Magon Fotografia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rodeio Fest 2026 — Cobertura da noite de 07.08',
    description: 'Matheus & Kauan + Ícaro e Gilmar. Cobertura por Eduardo Magon.',
    images: ['https://www.magonfotografia.com.br/og/rodeio-fest-2026.jpg'],
  },
  alternates: {
    canonical: 'https://www.magonfotografia.com.br/eventos/sao-carlos-rodeio-fest-2026',
  },
  robots: { index: true, follow: true },
}

export default function RodeioFestPage() {
  return <RodeioCoverage />
}
