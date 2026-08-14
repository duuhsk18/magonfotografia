import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, verifySessionValue } from '@/lib/admin-auth'
import { listPortfolioPhotos } from '@/lib/server/portfolio-store'

export const runtime = 'nodejs'

export async function GET(request: NextRequest) {
  if (!(await verifySessionValue(request.cookies.get(ADMIN_COOKIE)?.value))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const group = request.nextUrl.searchParams.get('group') ?? undefined
  const photos = await listPortfolioPhotos(group || undefined)

  return NextResponse.json(
    {
      photos: photos.map(({ id, group, src, alt, title, note, createdAt }) => ({
        id,
        group,
        src,
        alt,
        title,
        note,
        createdAt,
      })),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
