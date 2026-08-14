"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { portfolioGroups } from "@/lib/portfolio-groups";

interface Photo {
  id: string;
  group: string;
  src: string;
  alt: string;
  title?: string;
  note?: string;
  createdAt: number;
}

type Status = { kind: "idle" | "ok" | "error"; text?: string };

export default function PainelPage() {
  const [group, setGroup] = useState(portfolioGroups[0].key);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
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
      setStatus({ kind: "idle" });
      try {
        const form = new FormData();
        form.append("group", group);
        if (title.trim()) form.append("title", title.trim());
        if (note.trim()) form.append("note", note.trim());
        for (const file of list) form.append("files", file);

        const res = await fetch("/api/admin/portfolio/upload", { method: "POST", body: form });
        const data = await res.json();
        if (!res.ok) {
          setStatus({ kind: "error", text: data?.error ?? "Falha no envio." });
        } else {
          const n = data.created?.length ?? 0;
          const skipped = data.skipped?.length ?? 0;
          setStatus({
            kind: "ok",
            text: `${n} foto${n === 1 ? "" : "s"} adicionada${n === 1 ? "" : "s"}${
              skipped ? ` · ${skipped} ignorada(s)` : ""
            }.`,
          });
          await loadPhotos(group);
        }
      } catch {
        setStatus({ kind: "error", text: "Erro de conexão." });
      } finally {
        setUploading(false);
        if (inputRef.current) inputRef.current.value = "";
      }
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

  return (
    <main className="min-h-screen bg-charcoal px-5 py-8 text-cream md:px-12">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="micro-label text-muted-foreground">Painel Magon</p>
          <h1 className="font-display text-4xl text-warm-white md:text-5xl">Portfólio</h1>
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
        Título e descrição valem para as próximas fotos que você subir. Aparecem como legenda no site.
        Deixe em branco se não quiser legenda.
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
          {uploading ? "Enviando…" : "Arraste fotos aqui"}
        </p>
        <p className="mt-3 max-w-md text-sm text-cream/60">
          ou clique para escolher. Vão para <strong className="text-cream">{activeGroup.title}</strong>.
          JPG, PNG ou WEBP · até 20MB cada.
        </p>
      </div>

      {status.kind !== "idle" && (
        <p
          className={`mb-8 text-sm ${
            status.kind === "ok" ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {status.text}
        </p>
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
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {photos.map((photo) => (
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
      )}
    </main>
  );
}
