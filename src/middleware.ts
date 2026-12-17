import { NextResponse, type NextRequest } from "next/server";
import { analyticsOrigin } from "@/lib/analytics";

const SESSION_COOKIE = "gn_session";

const PROTECTED_PREFIXES = ["/dashboard", "/admin"];

/**
 * Middleware does an optimistic cookie-presence check for routing UX only.
 * Real verification happens server-side (firebase-admin) in the dashboard
 * and admin layouts — RLS and layout checks are the security boundary, not
 * this redirect.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const needsAuth = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  const hasSession = request.cookies.has(SESSION_COOKIE);

  // A fresh nonce per request/response. Next's own inline bootstrap scripts
  // (the RSC streaming payload, `self.__next_f.push(...)`) and the inline
  // JSON-LD blocks in `<JsonLd>` and the root layout carry this nonce instead
  // of relying on a blanket 'unsafe-inline'. It has to reach both the page
  // (via a request header, so server components can read it) and the
  // response (via the CSP header, so the browser knows which nonce to trust).
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);

  let response: NextResponse;

  if (needsAuth && !hasSession) {
    const login = new URL("/login", request.url);
    // Only ever a same-origin pathname — never a full URL (§12 open redirects).
    login.searchParams.set("next", pathname);
    response = NextResponse.redirect(login);
  } else {
    response = NextResponse.next({ request: { headers: requestHeaders } });
  }

  // Empty when analytics is off, so the header gains nothing then.
  const analytics = analyticsOrigin();

  const csp = [
    "default-src 'self'",
    // 'strict-dynamic' plus the nonce covers Next's own scripts and anything
    // they load at runtime (Firebase's own script insertion included); the
    // explicit hosts stay only as a fallback for browsers old enough not to
    // understand 'strict-dynamic'. No 'unsafe-inline', no 'unsafe-eval' —
    // production builds don't need eval, and every inline script in the app
    // now carries this nonce.
    // `next dev` is the one exception: React's dev build uses eval for its
    // debugging tools, and without it the page never hydrates (theme toggle,
    // menus and forms all dead on localhost). Never added to production.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://apis.google.com https://www.gstatic.com${analytics ? ` ${analytics}` : ""}`,
    // Left as 'unsafe-inline': Radix's positioning primitives (popovers,
    // dropdowns, dialogs) set inline `style` attributes at runtime, and
    // nonce-ing every one of those is not practical. Style injection is a
    // materially smaller blast radius than script injection.
    "style-src 'self' 'unsafe-inline'",
    // browser-image-compression runs the resize in a worker created from a
    // blob URL; without this the upload silently falls back to the main
    // thread (or fails outright, depending on the browser).
    "worker-src 'self' blob:",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' https://*.googleapis.com https://*.firebaseapp.com https://*.supabase.co wss://*.supabase.co${analytics ? ` ${analytics}` : ""}`,
    "frame-src https://*.firebaseapp.com https://accounts.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  response.headers.set("Content-Security-Policy", csp);
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains",
  );
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-Frame-Options", "DENY");

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|webp|ico)).*)"],
};
