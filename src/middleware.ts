import { NextRequest, NextResponse } from "next/server";

/**
 * l8r.wavlabs.dev serves the product site; wavlabs.dev serves the
 * company page. Requests to the l8r subdomain are rewritten into the
 * /l8r route tree, so l8r.wavlabs.dev/ renders the product landing
 * while paths like /privacy or /terms pass through unchanged.
 */
// rel8.wavlabs.dev pages live under /rel8. Media on the same hostname
// (/storage/...) never reaches this site: a Cloudflare Worker answers it.
function rel8(req: NextRequest, host: string) {
  const { pathname } = req.nextUrl;
  const url = req.nextUrl.clone();
  if (host.startsWith("rel8.")) {
    if (pathname === "/favicon.ico") {
      url.pathname = "/rel8-favicon.png";
      return NextResponse.rewrite(url);
    }
    if (pathname === "/rel8" || pathname.startsWith("/rel8/")) return NextResponse.next();
    url.pathname = pathname === "/" ? "/rel8" : `/rel8${pathname}`;
    return NextResponse.rewrite(url);
  }
  // On the company domain, /rel8/... moves to its own hostname.
  if ((host === "wavlabs.dev" || host === "www.wavlabs.dev") && (pathname === "/rel8" || pathname.startsWith("/rel8/"))) {
    return NextResponse.redirect(`https://rel8.wavlabs.dev${pathname.slice(5) || "/"}${req.nextUrl.search}`, 308);
  }
  return null;
}

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  const r = rel8(req, host);
  if (r) return r;
  if (!host.startsWith("l8r.")) return NextResponse.next();

  const { pathname } = req.nextUrl;

  // Root of the subdomain → the product landing.
  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/l8r";
    return NextResponse.rewrite(url);
  }

  // The subdomain gets the lantern favicon, not the Wav Labs mark.
  if (pathname === "/favicon.ico") {
    const url = req.nextUrl.clone();
    url.pathname = "/l8r-favicon.ico";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  // Skip static assets and API routes — but keep /favicon.ico so the
  // l8r host rewrite above can swap in the lantern mark.
  matcher: ["/((?!_next|api|.*\\..*).*)", "/favicon.ico"],
};
