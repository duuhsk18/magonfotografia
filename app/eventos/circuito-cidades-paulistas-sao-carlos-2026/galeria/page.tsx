import type { Metadata } from 'next'
import { circuitoCidadesPaulistasEvent } from '@/lib/gallery-event'
import { GalleryPageClient } from '@/components/gallery/gallery-page-client'

export const metadata: Metadata = {
  title: 'Fotos do Circuito Cidades Paulistas São Carlos 2026 | Magon Fotografia',
  description:
    'Encontre suas fotos do Circuito Cidades Paulistas São Carlos 2026 pela numeração do atleta. Galeria oficial Magon Fotografia.',
  alternates: {
    canonical: 'https://www.magonfotografia.com.br/eventos/circuito-cidades-paulistas-sao-carlos-2026/galeria',
  },
  openGraph: {
    title: 'Suas fotos do Circuito Cidades Paulistas já estão no ar',
    description:
      'Encontre suas fotos pela numeração do atleta. Galeria oficial Magon Fotografia — São Carlos 2026.',
    url: 'https://www.magonfotografia.com.br/eventos/circuito-cidades-paulistas-sao-carlos-2026/galeria',
    siteName: 'Magon Fotografia',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: 'https://www.magonfotografia.com.br/og/circuito-cidades-paulistas-2026.jpg?v=2',
        width: 1200,
        height: 630,
        alt: 'Fotos do Circuito Cidades Paulistas São Carlos 2026',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suas fotos do Circuito Cidades Paulistas já estão no ar',
    description:
      'Encontre suas fotos pela numeração do atleta. Galeria oficial Magon Fotografia — São Carlos 2026.',
    images: ['https://www.magonfotografia.com.br/og/circuito-cidades-paulistas-2026.jpg?v=2'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function GaleriaPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <GalleryPageClient event={circuitoCidadesPaulistasEvent} />
    </main>
  )
}
