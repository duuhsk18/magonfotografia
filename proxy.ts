import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  checkToken,
  createSessionValue,
  verifySessionValue,
} from "@/lib/admin-auth";

export const config = {
  matcher: ["/painel/:path*", "/api/admin/:path*"],
};

const notFound = () =>
  new NextResponse("Not found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Secret-link entry: /painel/k/<token>
  const entry = pathname.match(/^\/painel\/k\/(.+)$/);
  if (entry) {
    const token = decodeURIComponent(entry[1]);
    if (!checkToken(token)) return notFound();

    const res = NextResponse.redirect(new URL("/painel", req.url));
    res.cookies.set(ADMIN_COOKIE, await createSessionValue(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });
    res.headers.set("x-robots-tag", "noindex, nofollow");
    return res;
  }

  const authed = await verifySessionValue(req.cookies.get(ADMIN_COOKIE)?.value);
  if (!authed) {
    if (pathname.startsWith("/api/admin")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    // Stealth: don't reveal the panel exists.
    return notFound();
  }

  const res = NextResponse.next();
  res.headers.set("x-robots-tag", "noindex, nofollow");
  return res;
}
