import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  // research.hypersymmetry.io (and research.localhost in dev) serves the
  // public research site. Its root shows /research; any other path goes back
  // to the main domain. No Supabase session work is needed there.
  const host = (request.headers.get('host') ?? '').toLowerCase()
  if (host.startsWith('research.')) {
    const { pathname } = request.nextUrl
    if (pathname === '/' || pathname === '/research') {
      const url = request.nextUrl.clone()
      url.pathname = '/research'
      return NextResponse.rewrite(url)
    }
    const mainHost = host.replace(/^research\./, '')
    return NextResponse.redirect(new URL(pathname + request.nextUrl.search, `${request.nextUrl.protocol}//${mainHost}`))
  }

  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname
  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/signup') || pathname.startsWith('/auth')
  const isPublicPage = pathname === '/' || pathname === '/research' || isAuthPage

  // A redirect response must carry over any auth cookies Supabase refreshed
  // during getUser(). Returning a bare NextResponse.redirect() drops the
  // rotated session cookies, which invalidates the refresh token and causes
  // an /app <-> /login redirect loop once the access token expires.
  const redirectTo = (path: string) => {
    const res = NextResponse.redirect(new URL(path, request.url))
    supabaseResponse.cookies.getAll().forEach((cookie) => res.cookies.set(cookie))
    return res
  }

  if (!user && !isPublicPage) {
    return redirectTo('/login')
  }

  if (user && isAuthPage) {
    return redirectTo('/app')
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
