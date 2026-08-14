'use client'

import { useCallback, useState } from 'react'
import { motion, AnimatePresence, Reorder } from 'framer-motion'

interface Photo {
  id: string
  src: string
  alt: string
  title?: string
}

interface ReorderModalProps {
  albumTitle: string
  photos: Photo[]
  isOpen: boolean
  onClose: () => void
  onSave: (orderedIds: string[]) => Promise<void>
}

export function ReorderModal({ albumTitle, photos, isOpen, onClose, onSave }: ReorderModalProps) {
  const [items, setItems] = useState(photos)
  const [saving, setSaving] = useState(false)

  const handleSave = useCallback(async () => {
    setSaving(true)
    try {
      await onSave(items.map((p) => p.id))
      onClose()
    } finally {
      setSaving(false)
    }
  }, [items, onSave, onClose])

  const handleCancel = useCallback(() => {
    setItems(photos)
    onClose()
  }, [photos, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCancel}
            className="fixed inset-0 z-40 bg-charcoal/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-charcoal-soft p-8 shadow-2xl"
          >
            <div className="mb-6">
              <h2 className="font-display text-2xl text-warm-white">Reordenar fotos</h2>
              <p className="mt-1 text-sm text-cream/60">{albumTitle}</p>
              <p className="mt-3 text-xs text-cream/50">
                Arraste as fotos para reorganizar a ordem de exibição no site.
              </p>
            </div>

            {/* Reorderable list */}
            <div className="mb-6 max-h-[60vh] overflow-y-auto rounded border border-border/40 bg-charcoal p-4">
              <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-2">
                {items.map((photo, index) => (
                  <Reorder.Item
                    key={photo.id}
                    value={photo}
                    className="cursor-move select-none"
                    whileHover={{ scale: 1.02 }}
                    whileDrag={{ scale: 1.05, opacity: 0.5 }}
                  >
                    <div className="flex items-center gap-3 rounded border border-border/60 bg-charcoal-soft p-3 transition hover:border-border">
                      <div className="flex-shrink-0 text-xs font-medium text-cream/60 w-6 text-right">
                        {index + 1}
                      </div>
                      <div className="h-12 w-16 flex-shrink-0 overflow-hidden rounded bg-charcoal">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm text-cream">{photo.alt}</p>
                      </div>
                      <div className="flex-shrink-0 text-cream/40">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M4 5a2 2 0 014 0v6a2 2 0 01-4 0V5zM12 5a2 2 0 014 0v6a2 2 0 01-4 0V5z" />
                        </svg>
                      </div>
                    </div>
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            </div>

            {/* Footer actions */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="focus-ring micro-label border border-border px-6 py-3 text-cream transition hover:border-cream disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="focus-ring micro-label border border-cream bg-cream px-6 py-3 text-charcoal transition hover:bg-cream/90 disabled:opacity-50"
              >
                {saving ? 'Salvando…' : 'Salvar ordem'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
