import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code')
  const requestedPath = request.nextUrl.searchParams.get('next') ?? '/staff'
  const destination = new URL(requestedPath, request.nextUrl.origin)
  const safeDestination =
    destination.origin === request.nextUrl.origin
      ? destination
      : new URL('/staff', request.nextUrl.origin)

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      return NextResponse.redirect(safeDestination)
    }
  }

  return NextResponse.redirect(
    new URL('/staff/login?reason=callback', request.nextUrl.origin),
  )
}
