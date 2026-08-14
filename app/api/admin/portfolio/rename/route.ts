import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, verifySessionValue } from '@/lib/admin-auth'
import { renameAlbum } from '@/lib/server/portfolio-store'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  if (!(await verifySessionValue(request.cookies.get(ADMIN_COOKIE)?.value))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const { oldTitle, newTitle } = body as { oldTitle?: string; newTitle?: string }

  if (!oldTitle || !newTitle) {
    return NextResponse.json({ error: 'oldTitle and newTitle required' }, { status: 400 })
  }

  const updated = await renameAlbum(oldTitle.trim(), newTitle.trim())
  if (!updated) {
    return NextResponse.json({ error: `Album "${oldTitle}" not found` }, { status: 404 })
  }

  return NextResponse.json({ ok: true, title: newTitle })
}
