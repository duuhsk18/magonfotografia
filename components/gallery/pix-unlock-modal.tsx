'use client'

import { useState } from 'react'
import { RODEIO_PIX, WHATSAPP_EXCLUSIVAS } from '@/lib/rodeio-preview'

interface PixUnlockModalProps {
  open: boolean
  onClose: () => void
}

export function PixUnlockModal({ open, onClose }: PixUnlockModalProps) {
  const [copied, setCopied] = useState(false)

  if (!open) return null

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(RODEIO_PIX.chave)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // fallback: prompt
      window.prompt('Copie a chave Pix:', RODEIO_PIX.chave)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Desbloquear fotos exclusivas">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm" onClick={onClose} aria-hidden />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-charcoal-soft p-6 shadow-2xl md:p-8">
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-cream/60 transition-colors hover:text-cream"
          aria-label="Fechar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-6">
          <span className="micro-label mb-2 inline-block text-amber-400">Pacote exclusivo</span>
          <h3 className="font-display text-3xl text-warm-white md:text-4xl">
            Desbloquear
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-cream/70">
            {RODEIO_PIX.descricao}. Fotos em alta resolução sem marca d&apos;água + vídeos do evento.
          </p>
        </div>

        {/* Valor */}
        <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-cream/60">Valor</span>
            <span className="font-display text-3xl text-amber-400">{RODEIO_PIX.valor}</span>
          </div>
        </div>

        {/* Chave Pix */}
        <div className="mb-6 space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-cream/50">Chave Pix ({RODEIO_PIX.tipo})</p>
          <div className="flex items-center gap-2">
            <code className="flex-1 rounded-lg border border-border bg-charcoal px-4 py-3 font-mono text-lg text-cream">
              {RODEIO_PIX.chave}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-charcoal text-cream/80 transition-colors hover:border-amber-500/50 hover:text-amber-400"
              aria-label="Copiar chave Pix"
            >
              {copied ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5 text-green-400">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              )}
            </button>
          </div>
          <p className="text-xs text-cream/50">Nome: {RODEIO_PIX.nome}</p>
        </div>

        {/* Instruções */}
        <div className="mb-6 rounded-xl border border-border bg-charcoal/60 p-4">
          <p className="text-sm leading-relaxed text-cream/80">
            <strong className="text-cream">Como funciona:</strong> faça o Pix, envie o comprovante
            no WhatsApp e libero seu acesso em minutos.
          </p>
        </div>

        {/* WhatsApp CTA */}
        <a
          href={WHATSAPP_EXCLUSIVAS}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 px-6 py-4 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Enviar comprovante no WhatsApp
        </a>
      </div>
    </div>
  )
}
