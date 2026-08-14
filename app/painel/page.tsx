"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { portfolioGroups } from "@/lib/portfolio-groups";
import { ReorderModal } from "@/components/admin/reorder-modal";

interface Photo {
  id: string;
  group: string;
  src: string;
  alt: string;
  title?: string;
  note?: string;
  createdAt: number;
}

interface UploadError {
  name: string;
  reason: string;
}
interface UploadResult {
  count: number;
  errors: UploadError[];
}

/**
 * Downscale + re-encode in the browser before upload:
 *  - keeps every request well under the published panel's ~4.5MB limit
 *  - produces web-optimized WEBP so the site stays fast
 * Returns null when the browser can't decode the file (e.g. HEIC) so the
 * caller falls back to the original and the server reports a clear reason.
 */
async function optimizeImage(file: File): Promise<File | null> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return null;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const maxDim = 2400;
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const w = Math.max(1, Math.round(bitmap.width * scale));
    const h = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return null;
    }
    ctx.drawImage(bitmap, 0, 0, w, h);
    bitmap.close();
    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.86),
    );
    if (!blob) return null;
    const base = file.name.replace(/\.[^.]+$/, "") || "foto";
    return new File([blob], `${base}.webp`, { type: "image/webp" });
  } catch {
    return null;
  }
}

export default function PainelPage() {
  const [group, setGroup] = useState(portfolioGroups[0].key);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [reorderModalOpen, setReorderModalOpen] = useState(false);
  const [reorderAlbumTitle, setReorderAlbumTitle] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeGroup = portfolioGroups.find((g) => g.key === group)!;

  const loadPhotos = useCallback(async (key: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/portfolio/list?group=${encodeURIComponent(key)}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setPhotos(data.photos ?? []);
    } catch {
      setPhotos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPhotos(group);
  }, [group, loadPhotos]);

  const upload = useCallback(
    async (files: FileList | File[]) => {
      const list = Array.from(files);
      if (list.length === 0) return;
      setUploading(true);
      setResult(null);
      setProgress({ done: 0, total: list.length });

      let count = 0;
      const errors: UploadError[] = [];

      // One request per file: a bad/large photo never aborts the whole batch,
      // and each request stays small (the published panel caps a request at ~4MB).
      for (const file of list) {
        try {
          const prepared = (await optimizeImage(file)) ?? file;

          const form = new FormData();
          form.append("group", group);
          if (title.trim()) form.append("title", title.trim());
          if (note.trim()) form.append("note", note.trim());
          form.append("files", prepared);

          const res = await fetch("/api/admin/portfolio/upload", { method: "POST", body: form });

          if (res.status === 413) {
            errors.push({ name: file.name, reason: "muito grande para o painel publicado (máx ~4MB). Reduza a foto ou use o painel local." });
          } else {
            let data: { created?: unknown[]; skipped?: { reason?: string }[]; error?: string } | null = null;
            try {
              data = await res.json();
            } catch {
              /* server returned non-JSON (e.g. a proxy error page) */
            }
            if (res.ok && data?.created?.length) {
              count += data.created.length;
            } else if (data?.skipped?.length) {
              errors.push({ name: file.name, reason: data.skipped[0]?.reason ?? "ignorada" });
            } else {
              errors.push({ name: file.name, reason: data?.error ?? `falhou (HTTP ${res.status})` });
            }
          }
        } catch {
          errors.push({ name: file.name, reason: "erro de conexão (arquivo grande? conexão caiu?)" });
        }
        setProgress((p) => (p ? { done: p.done + 1, total: p.total } : p));
      }

      setResult({ count, errors });
      await loadPhotos(group);
      setUploading(false);
      setProgress(null);
      if (inputRef.current) inputRef.current.value = "";
    },
    [group, title, note, loadPhotos],
  );

  const remove = useCallback(
    async (id: string) => {
      if (!confirm("Remover esta foto do portfólio?")) return;
      setPhotos((prev) => prev.filter((p) => p.id !== id));
      try {
        await fetch("/api/admin/portfolio/delete", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ id }),
        });
      } catch {
        loadPhotos(group);
      }
    },
    [group, loadPhotos],
  );

  const logout = useCallback(async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/";
  }, []);

  const handleOpenReorderModal = useCallback((albumTitle: string) => {
    setReorderAlbumTitle(albumTitle);
    setReorderModalOpen(true);
  }, []);

  const handleReorderSave = useCallback(
    async (orderedIds: string[]) => {
      if (!reorderAlbumTitle) return;
      try {
        const res = await fetch("/api/admin/portfolio/reorder", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ title: reorderAlbumTitle, orderedIds }),
        });
        if (!res.ok) {
          const data = await res.json();
          console.error("Reorder failed:", data.error);
          alert(`Erro: ${data.error ?? "falha ao salvar ordem"}`);
        } else {
          // Reload photos to reflect new order
          await loadPhotos(group);
        }
      } catch (error) {
        console.error("Reorder error:", error);
        alert("Erro ao salvar a ordem");
      }
    },
    [reorderAlbumTitle, group, loadPhotos],
  );

  return (
    <main className="min-h-screen bg-charcoal px-5 py-8 text-cream md:px-12">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="micro-label text-muted-foreground">Painel Magon</p>
          <h1 className="font-display text-4xl text-warm-white md:text-5xl">Portfólio</h1>
          <p className="mt-2 max-w-md text-xs text-cream/50">
            Tudo que você sobe entra no site na hora — não precisa salvar.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/portfolio"
            target="_blank"
            rel="noreferrer"
            className="focus-ring micro-label border border-border px-4 py-3 text-cream transition hover:border-cream"
          >
            Ver site ↗
          </a>
          <button
            type="button"
            onClick={logout}
            className="focus-ring micro-label border border-border px-4 py-3 text-cream transition hover:border-cream"
          >
            Sair
          </button>
        </div>
      </header>

      {/* Category selector */}
      <p className="micro-label mb-3 text-muted-foreground">Categoria</p>
      <div className="mb-8 flex flex-wrap gap-2">
        {portfolioGroups.map((g) => (
          <button
            key={g.key}
            type="button"
            onClick={() => setGroup(g.key)}
            className={`focus-ring border px-4 py-3 text-sm transition ${
              group === g.key
                ? "border-cream bg-cream text-charcoal"
                : "border-border text-cream hover:border-cream"
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      {/* Album title + description (optional) */}
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="micro-label text-muted-foreground">Título do álbum (opcional)</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex.: Rave Subsolo — jan/2026"
            maxLength={120}
            className="focus-ring mt-2 w-full border border-border bg-charcoal-soft px-4 py-3 text-cream placeholder:text-cream/30 focus:border-cream"
          />
        </label>
        <label className="block">
          <span className="micro-label text-muted-foreground">O que é (opcional)</span>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ex.: Cobertura da pista principal"
            maxLength={240}
            className="focus-ring mt-2 w-full border border-border bg-charcoal-soft px-4 py-3 text-cream placeholder:text-cream/30 focus:border-cream"
          />
        </label>
      </div>
      <p className="mb-4 text-xs text-cream/45">
        Título e descrição valem para as próximas fotos que você subir. Fotos com o mesmo título
        viram uma <strong className="text-cream/70">Cobertura</strong> com página e link próprios (em /coberturas),
        além de entrarem no carrossel da categoria. Deixe o título em branco pra só adicionar ao portfólio.
      </p>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files?.length) upload(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`focus-ring mb-4 flex min-h-[38vh] cursor-pointer flex-col items-center justify-center border-2 border-dashed p-8 text-center transition ${
          dragging ? "border-cream bg-charcoal-soft" : "border-border hover:border-cream/60"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          onChange={(e) => e.target.files && upload(e.target.files)}
        />
        <p className="font-display text-3xl text-warm-white md:text-4xl">
          {uploading
            ? progress
              ? `Enviando ${progress.done}/${progress.total}…`
              : "Enviando…"
            : "Arraste fotos aqui"}
        </p>
        <p className="mt-3 max-w-md text-sm text-cream/60">
          ou clique para escolher. Vão para <strong className="text-cream">{activeGroup.title}</strong> e
          entram no site na hora. JPG, PNG ou WEBP <span className="text-cream/40">(iPhone: exporte como JPG)</span>.
        </p>
      </div>

      {result && (
        <div className="mb-8 space-y-3">
          {result.count > 0 && (
            <p className="text-sm text-emerald-400">
              ✓ {result.count} foto{result.count === 1 ? "" : "s"} no ar no site.{" "}
              <a
                href="/portfolio"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-emerald-300"
              >
                Ver no site ↗
              </a>
            </p>
          )}
          {result.errors.length > 0 && (
            <div className="border border-red-500/30 bg-red-500/5 p-4">
              <p className="text-sm font-medium text-red-400">
                {result.errors.length} foto{result.errors.length === 1 ? " não subiu" : "s não subiram"} — motivo:
              </p>
              <ul className="mt-2 space-y-1 text-xs text-red-300/90">
                {result.errors.map((e, i) => (
                  <li key={`${e.name}-${i}`}>
                    <span className="text-cream/70">{e.name}</span> — {e.reason}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Current photos */}
      <div className="mb-4 mt-4 flex items-center justify-between">
        <p className="micro-label text-muted-foreground">
          Fotos adicionadas nesta categoria {loading ? "" : `· ${photos.length}`}
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-cream/50">Carregando…</p>
      ) : photos.length === 0 ? (
        <p className="max-w-md text-sm text-cream/50">
          Nenhuma foto adicionada por aqui ainda. As fotos originais do site continuam aparecendo
          normalmente — o que você subir aqui entra <strong className="text-cream">na frente</strong> delas
          no carrossel.
        </p>
      ) : (
        (() => {
          // Group photos by album title for reorder buttons
          const albumGroups = new Map<string, Photo[]>();
          const standalone: Photo[] = [];
          for (const photo of photos) {
            if (photo.title) {
              const bucket = albumGroups.get(photo.title) ?? [];
              bucket.push(photo);
              albumGroups.set(photo.title, bucket);
            } else {
              standalone.push(photo);
            }
          }
          const sections: { albumTitle: string | null; items: Photo[] }[] = [];
          for (const [albumTitle, items] of albumGroups) {
            sections.push({ albumTitle, items });
          }
          if (standalone.length > 0) {
            sections.push({ albumTitle: null, items: standalone });
          }

          return (
            <div className="space-y-8">
              {sections.map((section) => (
                <div key={section.albumTitle ?? "__standalone"}>
                  {section.albumTitle && (
                    <div className="mb-3 flex items-center gap-3">
                      <p className="text-sm font-medium text-cream">{section.albumTitle}</p>
                      <span className="text-xs text-cream/50">{section.items.length} fotos</span>
                      {section.items.length >= 2 && (
                        <button
                          type="button"
                          onClick={() => handleOpenReorderModal(section.albumTitle!)}
                          className="focus-ring micro-label border border-border px-3 py-1.5 text-cream/80 transition hover:border-cream hover:text-cream"
                        >
                          ↕ Reordenar
                        </button>
                      )}
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {section.items.map((photo) => (
                      <div key={photo.id} className="group relative aspect-[3/4] overflow-hidden bg-charcoal-soft">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
                        {photo.title ? (
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent p-2">
                            <p className="truncate text-xs font-medium text-cream" title={photo.title}>
                              {photo.title}
                            </p>
                            {photo.note ? (
                              <p className="truncate text-[10px] text-cream/60" title={photo.note}>
                                {photo.note}
                              </p>
                            ) : null}
                          </div>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => remove(photo.id)}
                          className="focus-ring absolute right-2 top-2 flex h-8 w-8 items-center justify-center bg-charcoal/80 text-sm text-cream opacity-0 transition group-hover:opacity-100 hover:bg-red-500 hover:text-white"
                          aria-label="Remover foto"
                          title="Remover do portfólio"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        })()
      )}

      {/* Reorder Modal */}
      {reorderAlbumTitle && (
        <ReorderModal
          albumTitle={reorderAlbumTitle}
          photos={photos.filter((p) => p.title === reorderAlbumTitle)}
          isOpen={reorderModalOpen}
          onClose={() => {
            setReorderModalOpen(false);
            setReorderAlbumTitle(null);
          }}
          onSave={handleReorderSave}
        />
      )}
    </main>
  );
}
