import { NextResponse } from "next/server";

const CANONICAL_HOST = "zenkro.com.co";
const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;

export function proxy(request) {
  const host = (request.headers.get("host") || request.nextUrl.host)
    .split(":")[0]
    .toLowerCase();
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim()
    .toLowerCase();
  const protocol = forwardedProto || request.nextUrl.protocol.replace(":", "");

  if (host !== CANONICAL_HOST && host !== `www.${CANONICAL_HOST}`) {
    return NextResponse.next();
  }

  if (host === CANONICAL_HOST && protocol === "https") {
    return NextResponse.next();
  }

  const { pathname, search } = request.nextUrl;

  return NextResponse.redirect(
    `${CANONICAL_ORIGIN}${pathname}${search}`,
    301
  );
}

export const config = {
  matcher: "/(.*)",
};
