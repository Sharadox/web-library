import type { SecurityHeader, SecurityHeaderOptions } from "@sharadox/web-library/security/security-header/type";

/**
 * The browser features denied to every page unless allowed: sensors, devices, capture, payments, reading the
 * clipboard, tracking. Only names browsers know, so none logs an "unrecognized feature" error.
 */
export const DENIED_FEATURES = [
  "accelerometer",
  "autoplay",
  "browsing-topics",
  "camera",
  "clipboard-read",
  "display-capture",
  "encrypted-media",
  "gamepad",
  "geolocation",
  "gyroscope",
  "hid",
  "idle-detection",
  "local-fonts",
  "magnetometer",
  "microphone",
  "midi",
  "payment",
  "screen-wake-lock",
  "serial",
  "usb",
  "xr-spatial-tracking",
] as const;

/**
 * The headers every response of a site that holds secrets carries (the Content-Security-Policy, which needs a nonce
 * per page, is set apart): no referrer sent anywhere, no type sniffing, never framed, a browsing context of its own
 * (no other window keeps a handle on it), and every powerful browser feature denied, except those `allowed`, which
 * only the site itself may use. For Next.js's `headers()`: later entries for the same header replace earlier ones.
 *
 * @example
 * headers: async () => [{ source: "/:path*", headers: securityHeaders({ allowed: ["publickey-credentials-get"] }) }]
 */
export function securityHeaders({ allowed = [] }: SecurityHeaderOptions = {}): SecurityHeader[] {
  const denied = DENIED_FEATURES.filter((feature) => !allowed.includes(feature));
  const permissions = [...denied.map((feature) => `${feature}=()`), ...allowed.map((feature) => `${feature}=(self)`)];
  return [
    { key: "Referrer-Policy", value: "no-referrer" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    { key: "Permissions-Policy", value: permissions.join(", ") },
  ];
}
