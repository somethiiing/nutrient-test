import { NextResponse } from "next/server";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const allowedConnectUrls = [
  `${apiBaseUrl}`,
  "https://www.google-analytics.com",
  "https://www.googletagmanager.com",
  "https://cdn.cloud.pspdfkit.com",
];
const allowedScriptUrls = [
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
];

export function middleware() {
  const nonce = crypto.randomUUID();

  const response = NextResponse.next();

  const cspDirectives = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' ${allowedScriptUrls.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "worker-src 'self' blob:",
    `connect-src 'self' blob: ${allowedConnectUrls.join(" ")}`,
    "font-src 'self' https://fonts.gstatic.com",
    `img-src 'self' blob: data: ${apiBaseUrl}`,
    "trusted-types default",
    `script-src-elem 'self' 'nonce-${nonce}' https://cdn.cloud.pspdfkit.com`,
    `style-src-elem 'self' 'unsafe-inline' https://cdn.cloud.pspdfkit.com`,
  ].filter(Boolean);

  response.headers.set("Content-Security-Policy", cspDirectives.join("; "));
  response.headers.set("x-nonce", nonce);

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
