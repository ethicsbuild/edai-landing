import { NextRequest, NextResponse } from "next/server";

// The Commission a Test page is private for now. Visitors need the password
// stored in the COMMISSION_PASSWORD environment variable (any user name works).
// If the variable is not set, the page stays locked for everyone.
export function middleware(req: NextRequest) {
  const password = process.env.COMMISSION_PASSWORD;
  const header = req.headers.get("authorization");

  if (password && header?.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const supplied = decoded.slice(decoded.indexOf(":") + 1);
      if (supplied === password) {
        const res = NextResponse.next();
        res.headers.set("X-Robots-Tag", "noindex, nofollow");
        return res;
      }
    } catch {
      // fall through to the challenge
    }
  }

  return new NextResponse("This page is private.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="E.D.A.I. private", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export const config = {
  matcher: ["/commission", "/commission/:path*"],
};
