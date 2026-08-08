'use client'

import Image from 'next/image'
import type { RodeioImage } from '@/lib/rodeio-preview'

interface ExclusiveGridProps {
  images: RodeioImage[]
  onUnlock: () => void
}

export function ExclusiveGrid({ images, onUnlock }: ExclusiveGridProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={onUnlock}
            className="group relative aspect-[2/3] overflow-hidden rounded-xl border border-border bg-charcoal transition-transform hover:scale-[1.01] active:scale-[0.99]"
            aria-label={`Foto exclusiva ${i + 1} — clique para desbloquear`}
          >
            {/* Blurred preview */}
            <Image
              src={img.src}
              alt=""
              fill
              draggable={false}
              sizes="(max-width: 768px) 50vw, 33vw"
              className="pointer-events-none object-cover brightness-[0.5] blur-[14px] saturate-[0.7] transition-all duration-500 group-hover:blur-[10px] group-hover:brightness-[0.6]"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-charcoal/30" />

            {/* Lock icon */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-500/30 bg-charcoal/60 backdrop-blur-sm md:h-14 md:w-14">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  className="h-5 w-5 text-amber-400 md:h-6 md:w-6"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <span className="rounded-full bg-amber-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-400 backdrop-blur-sm">
                Exclusiva
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* CTA */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={onUnlock}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-8 py-4 text-base font-bold text-charcoal shadow-lg shadow-amber-500/20 transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 9.9-1" />
          </svg>
          Desbloquear todas
        </button>
      </div>
    </div>
  )
}
