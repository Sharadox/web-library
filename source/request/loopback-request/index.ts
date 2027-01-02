import type { HeaderReader } from "@sharadox/web-library/request/client-address";

/** 127.0.0.0/8, as IPv4 or mapped into IPv6, and IPv6's own `::1`. */
const LOOPBACK = /^(?:(?:::ffff:)?127(?:\.\d{1,3}){3}|::1)$/i;

/**
 * Whether a request came from this machine itself, by the connection's remote address: `next start` records it in
 * `x-forwarded-for` when the client sent none, and a request through any proxy carries more than one entry. Never the
 * Host header, which names whatever the client writes. A client on this machine could still write the header itself,
 * so a server whose routes depend on it listens on the loopback address alone (the shared Playwright configuration's
 * `next start -H 127.0.0.1`): no other machine reaches it at all.
 *
 * @example
 * if (!isLoopbackRequest(request.headers)) return new Response(null, { status: 404 });
 */
export function isLoopbackRequest(headers: HeaderReader): boolean {
  const entries = (headers.get("x-forwarded-for") ?? "").split(",");
  return entries.length === 1 && LOOPBACK.test(entries[0]!.trim());
}
