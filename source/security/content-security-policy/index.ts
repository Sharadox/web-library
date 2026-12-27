import type { ContentSecurityPolicyOptions } from "@sharadox/web-library/security/content-security-policy/type";

/** A nonce as `createNonce` makes it: base64, nothing that could end a source or the header. */
const NONCE = /^[A-Za-z0-9+/_-]+={0,2}$/;
/** An origin and nothing else: https, a host, an optional port. */
const ORIGIN = /^https:\/\/[a-z0-9.-]+(?::\d{1,5})?$/;

/** The origins, checked: anything else could widen the policy or break out of its header. */
function origins(list: readonly string[] = []): string[] {
  for (const origin of list) if (!ORIGIN.test(origin)) throw new Error(`not an https origin: ${origin}`);
  return [...list];
}

/**
 * A strict Content-Security-Policy for a page that holds secrets: everything from the site
 * itself, scripts only with this response's nonce and what they load themselves (`'strict-dynamic'`), style elements
 * by nonce (style attributes stay allowed: they can't run code, and the pictures, fonts and reads that could leak
 * data through CSS are limited to the site), nothing framed and no framing, no plugins, no `<base>`, and every request
 * upgraded to https. Other origins are allowed only where given, each an exact `https://host`. Pure: the same options
 * give the same header.
 *
 * @example
 * const nonce = createNonce();
 * response.headers.set("Content-Security-Policy", contentSecurityPolicy({ nonce, connect: ["https://account.example.com"] }));
 */
export function contentSecurityPolicy({
  nonce,
  connect,
  image,
  form,
  development = false,
}: ContentSecurityPolicyOptions): string {
  if (!NONCE.test(nonce)) throw new Error("the nonce must be base64");
  const directives: [string, ...string[]][] = [
    ["default-src", "'self'"],
    ["script-src", "'self'", `'nonce-${nonce}'`, "'strict-dynamic'", ...(development ? ["'unsafe-eval'"] : [])],
    ["style-src", "'self'", `'nonce-${nonce}'`],
    ["style-src-attr", "'unsafe-inline'"],
    ["img-src", "'self'", "data:", "blob:", ...origins(image)],
    ["font-src", "'self'"],
    ["connect-src", "'self'", ...origins(connect)],
    ["manifest-src", "'self'"],
    ["worker-src", "'self'"],
    ["frame-src", "'none'"],
    ["frame-ancestors", "'none'"],
    ["object-src", "'none'"],
    ["base-uri", "'none'"],
    ["form-action", "'self'", ...origins(form)],
    ...(development ? [] : [["upgrade-insecure-requests"] as [string]]),
  ];
  return directives.map((directive) => directive.join(" ")).join("; ");
}

/**
 * A new nonce for one response: 128 random bits, base64.
 *
 * @example
 * createNonce(); // "q2Nf0x1sR7WmY9a8bC3dEw=="
 */
export function createNonce(): string {
  return btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
}
