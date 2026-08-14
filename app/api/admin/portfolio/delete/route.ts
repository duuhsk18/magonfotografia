import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, verifySessionValue } from '@/lib/admin-auth'
import { removePortfolioPhoto } from '@/lib/server/portfolio-store'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  if (!(await verifySessionValue(request.cookies.get(ADMIN_COOKIE)?.value))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let id: string | undefined
  try {
    const body = await request.json()
    id = typeof body?.id === 'string' ? body.id : undefined
  } catch {
    return NextResponse.json({ error: 'Requisição inválida' }, { status: 400 })
  }

  if (!id) {
    return NextResponse.json({ error: 'id ausente' }, { status: 400 })
  }

  const removed = await removePortfolioPhoto(id)
  if (!removed) {
    return NextResponse.json({ error: 'Foto não encontrada' }, { status: 404 })
  }

  return NextResponse.json({ ok: true })
}
