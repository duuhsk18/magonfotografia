import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, verifySessionValue } from '@/lib/admin-auth'
import { PORTFOLIO_GROUP_KEYS } from '@/lib/portfolio-groups'
import { addPortfolioPhoto } from '@/lib/server/portfolio-store'

export const runtime = 'nodejs'

const MAX_BYTES = 20 * 1024 * 1024 // 20MB
const EXT_BY_TYPE: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

function slugify(name: string): string {
  return (
    name
      .replace(/\.[^.]+$/, '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-+|-+$/g, '')
      .toLowerCase()
      .slice(0, 60) || 'foto'
  )
}

export async function POST(request: NextRequest) {
  if (!(await verifySessionValue(request.cookies.get(ADMIN_COOKIE)?.value))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return NextResponse.json({ error: 'Envio inválido' }, { status: 400 })
  }

  const group = String(form.get('group') ?? '')
  if (!PORTFOLIO_GROUP_KEYS.includes(group)) {
    return NextResponse.json({ error: 'Categoria inválida' }, { status: 400 })
  }

  const title = String(form.get('title') ?? '').trim().slice(0, 120) || undefined
  const note = String(form.get('note') ?? '').trim().slice(0, 240) || undefined

  const files = form.getAll('files').filter((f): f is File => f instanceof File)
  if (files.length === 0) {
    return NextResponse.json({ error: 'Nenhuma foto enviada' }, { status: 400 })
  }

  const created: { id: string; src: string }[] = []
  const skipped: { name: string; reason: string }[] = []

  for (const file of files) {
    const ext = EXT_BY_TYPE[file.type]
    if (!ext) {
      skipped.push({ name: file.name, reason: 'formato não suportado (use JPG, PNG ou WEBP)' })
      continue
    }
    if (file.size > MAX_BYTES) {
      skipped.push({ name: file.name, reason: 'maior que 20MB' })
      continue
    }
    try {
      const buffer = Buffer.from(await file.arrayBuffer())
      const entry = await addPortfolioPhoto({
        group,
        buffer,
        contentType: file.type,
        ext,
        baseName: slugify(file.name),
        title,
        note,
      })
      created.push({ id: entry.id, src: entry.src })
    } catch (error) {
      console.error('portfolio upload error:', error)
      skipped.push({ name: file.name, reason: 'falha ao enviar ao armazenamento' })
    }
  }

  if (created.length === 0) {
    return NextResponse.json(
      { error: 'Nenhuma foto foi enviada.', skipped },
      { status: 422 },
    )
  }

  return NextResponse.json({ ok: true, created, skipped })
}
