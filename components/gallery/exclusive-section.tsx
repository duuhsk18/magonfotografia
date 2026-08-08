'use client'

import { useState } from 'react'
import { ExclusiveGrid } from '@/components/gallery/exclusive-grid'
import { PixUnlockModal } from '@/components/gallery/pix-unlock-modal'
import { rodeioExclusiveImages } from '@/lib/rodeio-preview'

export function ExclusiveSection() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <section className="border-t border-border bg-charcoal-soft px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="micro-label mb-3 inline-block text-amber-400">Material premium</span>
              <h2 className="font-display text-5xl leading-[0.9] text-warm-white md:text-7xl">Exclusivas</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Fotos em alta resolução sem marca d&apos;água + vídeos bônus. Pague via Pix e receba acesso imediato.
            </p>
          </div>

          <ExclusiveGrid images={rodeioExclusiveImages} onUnlock={() => setModalOpen(true)} />
        </div>
      </section>

      <PixUnlockModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
