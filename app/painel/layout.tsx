import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Painel · Magon',
  robots: { index: false, follow: false, nocache: true },
}

export default function PainelLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
