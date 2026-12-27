import { expect, test } from "vitest";
import { contentSecurityPolicy, createNonce } from "@sharadox/web-library/security/content-security-policy";

/** The policy's directives, by name, each with its sources. */
const directives = (policy: string) =>
  Object.fromEntries(
    policy.split(";").map((directive) => {
      const [name, ...sources] = directive.trim().split(/\s+/);
      return [name!, sources];
    }),
  );

test("a strict policy: only this site, scripts by nonce and what they load, nothing framed, no plugins, no base", () => {
  expect(directives(contentSecurityPolicy({ nonce: "abc" }))).toEqual({
    "default-src": ["'self'"],
    "script-src": ["'self'", "'nonce-abc'", "'strict-dynamic'"],
    "style-src": ["'self'", "'nonce-abc'"],
    "style-src-attr": ["'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:"],
    "font-src": ["'self'"],
    "connect-src": ["'self'"],
    "manifest-src": ["'self'"],
    "worker-src": ["'self'"],
    "frame-src": ["'none'"],
    "frame-ancestors": ["'none'"],
    "object-src": ["'none'"],
    "base-uri": ["'none'"],
    "form-action": ["'self'"],
    "upgrade-insecure-requests": [],
  });
});

test("other origins are allowed only where they are given: reading, pictures and forms", () => {
  const policy = directives(
    contentSecurityPolicy({
      nonce: "n",
      connect: ["https://account.example.com"],
      image: ["https://account.example.com"],
      form: ["https://account.example.com", "https://other.example.com"],
    }),
  );
  expect(policy["connect-src"]).toEqual(["'self'", "https://account.example.com"]);
  expect(policy["img-src"]).toEqual(["'self'", "data:", "blob:", "https://account.example.com"]);
  expect(policy["form-action"]).toEqual(["'self'", "https://account.example.com", "https://other.example.com"]);
  expect(policy["script-src"]).toEqual(["'self'", "'nonce-n'", "'strict-dynamic'"]);
  expect(policy["default-src"]).toEqual(["'self'"]);
});

test("the development server alone may evaluate code (React's debugging needs it) and stays on http", () => {
  const policy = directives(contentSecurityPolicy({ nonce: "n", development: true }));
  expect(policy["script-src"]).toEqual(["'self'", "'nonce-n'", "'strict-dynamic'", "'unsafe-eval'"]);
  expect(policy).not.toHaveProperty("upgrade-insecure-requests");
});

test("refuses a nonce or an origin that could break out of the header", () => {
  expect(() => contentSecurityPolicy({ nonce: "a b" })).toThrow(/nonce/);
  expect(() => contentSecurityPolicy({ nonce: "a'b" })).toThrow(/nonce/);
  expect(() => contentSecurityPolicy({ nonce: "" })).toThrow(/nonce/);
  expect(() => contentSecurityPolicy({ nonce: "n", connect: ["https://a.example; script-src *"] })).toThrow(/origin/);
  expect(() => contentSecurityPolicy({ nonce: "n", image: ["*"] })).toThrow(/origin/);
  expect(() => contentSecurityPolicy({ nonce: "n", form: ["http://plain.example.com"] })).toThrow(/origin/);
  expect(() => contentSecurityPolicy({ nonce: "n", form: ["https://a.example.com/path"] })).toThrow(/origin/);
});

test("every nonce is new, unguessable (128 bits) and fit for the header", () => {
  const nonces = new Set(Array.from({ length: 100 }, () => createNonce()));
  expect(nonces.size).toBe(100);
  for (const nonce of nonces) {
    expect(nonce).toMatch(/^[A-Za-z0-9+/]{22}==$/);
    expect(() => contentSecurityPolicy({ nonce })).not.toThrow();
  }
});
