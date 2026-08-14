import 'server-only'
import { getR2Text, putR2Json, uploadToR2, deleteFromR2 } from '@/lib/server/r2'

/**
 * Admin-managed portfolio photos, indexed by a single manifest.json in R2.
 * No database required — the manifest is the source of truth, photo files live
 * in the public R2 bucket and are served directly on the site.
 */

const MANIFEST_KEY = 'portfolio/manifest.json'

export interface StoredPhoto {
  id: string
  group: string
  key: string // R2 object key (for deletion)
  src: string // public URL rendered on the site
  alt: string
  title?: string // album title shown as a caption on the site
  note?: string // "o que é" — short description
  focalPoint?: string // CSS object-position value (e.g. "center 30%", "50% 20%")
  order?: number // manual sort position within an album (lowest first); undefined = end of album
  createdAt: number
}

async function readManifest(): Promise<StoredPhoto[]> {
  const text = await getR2Text(MANIFEST_KEY)
  if (!text) return []
  try {
    const parsed = JSON.parse(text)
    return Array.isArray(parsed?.photos) ? (parsed.photos as StoredPhoto[]) : []
  } catch {
    return []
  }
}

async function writeManifest(photos: StoredPhoto[]): Promise<void> {
  await putR2Json(MANIFEST_KEY, { photos, updatedAt: Date.now() })
}

/** List photos, newest first. Optionally filtered by group. Safe: never throws. */
export async function listPortfolioPhotos(group?: string): Promise<StoredPhoto[]> {
  try {
    const all = await readManifest()
    const filtered = group ? all.filter((p) => p.group === group) : all
    return filtered.sort((a, b) => b.createdAt - a.createdAt)
  } catch {
    return []
  }
}

/** Upload one image buffer and register it in the manifest. Returns the stored entry. */
export async function addPortfolioPhoto(input: {
  group: string
  buffer: Buffer
  contentType: string
  ext: string
  baseName: string
  title?: string
  note?: string
}): Promise<StoredPhoto> {
  const id = crypto.randomUUID()
  const key = `portfolio/${input.group}/${Date.now()}-${id.slice(0, 8)}-${input.baseName}.${input.ext}`
  const src = await uploadToR2(key, input.buffer, input.contentType, true)

  const title = input.title?.trim() || undefined
  const note = input.note?.trim() || undefined
  const altBase = title || input.baseName.replace(/[-_]+/g, ' ')

  const entry: StoredPhoto = {
    id,
    group: input.group,
    key,
    src: typeof src === 'string' ? src : key,
    alt: `${altBase} — Magon Fotografia`,
    ...(title ? { title } : {}),
    ...(note ? { note } : {}),
    createdAt: Date.now(),
  }

  const all = await readManifest()
  all.push(entry)
  await writeManifest(all)
  return entry
}

export interface Album {
  slug: string
  title: string
  note?: string
  group: string
  cover: string
  count: number
  createdAt: number
  photos: StoredPhoto[]
}

export function albumSlug(title: string): string {
  return (
    title
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-+|-+$/g, '')
      .toLowerCase() || 'album'
  )
}

/**
 * Group admin-uploaded photos into albums ("coberturas") by their title.
 * Photos without a title are not coberturas. Newest album first. Never throws.
 * Photos within each album are sorted by manual order field (if set), with fallback to createdAt desc.
 */
export async function listAlbums(): Promise<Album[]> {
  try {
    const all = await readManifest()
    const byTitle = new Map<string, StoredPhoto[]>()
    for (const photo of all) {
      if (!photo.title) continue
      const bucket = byTitle.get(photo.title) ?? []
      bucket.push(photo)
      byTitle.set(photo.title, bucket)
    }

    const albums: Album[] = []
    for (const [title, photos] of byTitle) {
      const sorted = [...photos].sort((a, b) => {
        // Sort by order (ascending), with fallback to createdAt (descending)
        const aOrder = a.order ?? Infinity
        const bOrder = b.order ?? Infinity
        if (aOrder !== bOrder) return aOrder - bOrder
        return b.createdAt - a.createdAt
      })
      albums.push({
        slug: albumSlug(title),
        title,
        note: sorted.find((p) => p.note)?.note,
        group: sorted[0].group,
        cover: sorted[0].src,
        count: sorted.length,
        createdAt: Math.max(...photos.map((p) => p.createdAt)),
        photos: sorted,
      })
    }
    return albums.sort((a, b) => b.createdAt - a.createdAt)
  } catch {
    return []
  }
}

export async function getAlbum(slug: string): Promise<Album | null> {
  const albums = await listAlbums()
  return albums.find((album) => album.slug === slug) ?? null
}

/** Remove a photo from the portfolio (manifest + R2 object). */
export async function removePortfolioPhoto(id: string): Promise<boolean> {
  const all = await readManifest()
  const target = all.find((p) => p.id === id)
  if (!target) return false

  await writeManifest(all.filter((p) => p.id !== id))

  // Best-effort file cleanup; the manifest removal already hides it from the site.
  try {
    await deleteFromR2(target.key)
  } catch {
    /* leave the orphaned object rather than failing the request */
  }
  return true
}

/** Rename an album (changes the title field on all photos that share the same title). */
export async function renameAlbum(oldTitle: string, newTitle: string): Promise<boolean> {
  const all = await readManifest()
  let found = false
  for (const photo of all) {
    if (photo.title === oldTitle) {
      photo.title = newTitle
      found = true
    }
  }
  if (!found) return false
  await writeManifest(all)
  return true
}

/** Reorder photos within an album by their ID sequence. Assigns order field based on position. */
export async function reorderAlbumPhotos(title: string, orderedIds: string[]): Promise<boolean> {
  const all = await readManifest()
  let found = false
  for (let i = 0; i < orderedIds.length; i++) {
    const id = orderedIds[i]
    const photo = all.find((p) => p.title === title && p.id === id)
    if (photo) {
      photo.order = i
      found = true
    }
  }
  if (!found) return false
  await writeManifest(all)
  return true
}
