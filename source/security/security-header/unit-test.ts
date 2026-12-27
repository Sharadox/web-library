import { expect, test } from "vitest";
import { DENIED_FEATURES, securityHeaders } from "@sharadox/web-library/security/security-header";

const asObject = (headers: readonly { key: string; value: string }[]) =>
  Object.fromEntries(headers.map(({ key, value }) => [key, value]));

test("no referrer, no sniffing, no framing, its own browsing context, and every powerful feature denied", () => {
  const headers = asObject(securityHeaders());
  expect(headers).toMatchObject({
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Cross-Origin-Opener-Policy": "same-origin",
  });
  const policy = headers["Permissions-Policy"]!.split(", ");
  for (const feature of ["camera", "microphone", "geolocation", "payment", "usb", "clipboard-read"])
    expect(policy).toContain(`${feature}=()`);
  expect(policy).toHaveLength(DENIED_FEATURES.length);
});

test("features the site needs are allowed to the site itself, and only to it", () => {
  const policy = asObject(
    securityHeaders({ allowed: ["publickey-credentials-get", "publickey-credentials-create", "clipboard-write"] }),
  )["Permissions-Policy"]!.split(", ");
  expect(policy).toEqual(
    expect.arrayContaining([
      "publickey-credentials-get=(self)",
      "publickey-credentials-create=(self)",
      "clipboard-write=(self)",
      "camera=()",
    ]),
  );
  expect(policy).toHaveLength(DENIED_FEATURES.length + 3);
});

test("a feature can't be both denied and allowed", () => {
  const policy = asObject(securityHeaders({ allowed: ["camera"] }))["Permissions-Policy"]!.split(", ");
  expect(policy).toContain("camera=(self)");
  expect(policy).not.toContain("camera=()");
});
