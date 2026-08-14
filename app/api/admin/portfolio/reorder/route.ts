import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, verifySessionValue } from '@/lib/admin-auth'
import { reorderAlbumPhotos } from '@/lib/server/portfolio-store'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  if (!(await verifySessionValue(request.cookies.get(ADMIN_COOKIE)?.value))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: { title?: string; orderedIds?: string[] }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Requisição inválida' }, { status: 400 })
  }

  const { title, orderedIds } = body

  if (!title || !Array.isArray(orderedIds) || orderedIds.length === 0) {
    return NextResponse.json(
      { error: 'title e orderedIds (array não vazio) são obrigatórios' },
      { status: 400 },
    )
  }

  const updated = await reorderAlbumPhotos(title, orderedIds)
  if (!updated) {
    return NextResponse.json({ error: `Álbum "${title}" não encontrado` }, { status: 404 })
  }

  return NextResponse.json({ ok: true })
}
