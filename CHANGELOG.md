# Changelog

What changed in each version of `@sharadox/web-library`, newest first.

## 0.15.0

loopback-request: isLoopbackRequest, whether a request came from this machine by the connection's remote address (what next start records in x-forwarded-for), never the Host header. vercel-deployment: vercelDeployment, the one way to read which deployment this is (the target from VERCEL_TARGET_ENV, else VERCEL_ENV; the branch from VERCEL_GIT_COMMIT_REF), so a local test server given a build's target and branch renders the addresses its prerendered pages carry, with no Vercel marker set. Documentation from its JSDoc: documentation.json, llms.txt and a short README, written by documentation-generate; a shorter agent guide.

## 0.14.0

contentSecurityPolicy takes vercelToolbar (default false, the policy unchanged): for preview deployments, Vercel's documented toolbar sources, and style elements by 'unsafe-inline' instead of the nonce.

## 0.13.0

A strict Content-Security-Policy builder with per-response nonces (security/content-security-policy) and the security headers for sites that hold secrets (security/security-header).

## 0.12.1

isSoftNavigation reads the clock only once a soft navigation began, so pages using it prerender with Cache Components (no Date.now() during the server render).

## 0.12.0

newTab and leavesSite take the site's own domains: links to them and their subdomains stay in the same tab.

## 0.11.1

Workflows from git-hub-action-library v0.2.2: npm Trusted Publishing only

## 0.11.0

`graphics/web-gl-support`: `supportsWebGl()` (moved from globe-web-library), so every WebGL scene can fall back to a still picture instead of failing to start.

## 0.10.0

`identifier/uuid-version-7`: `uuidVersion7()`, a new UUID version 7 (time first, so identifiers sort by when they were made).

## 0.9.0

- Shared helpers: separated, twoDigits, clientAddress (0.9.0) (#35)

## 0.8.1

- Workflows from the shared source (#29)
- Workflows from the shared source (#30)
- Latest Sharadox libraries: type-script-configuration-web-library ^0.2.1 (#33)

## 0.8.0

- New tab: links that leave the site (0.8.0) (#27)

## 0.7.0

- One shared separator: · (0.7.0) (#23)

## 0.6.1

- isOnScreen; the soft-navigation mark can be cleared (0.6.1) (#21)

## 0.6.0

- Security policy; shared actions 0.1.6 (third-party actions pinned) (#17)
- Soft navigation signal (0.6.0) (#19)

## 0.5.1

- American English; engines follows the Node.js LTS (#15)

## 0.5.0

- Development branch flow through Sharadox/git-hub-action-library (#11)
- General utilities only (0.5.0) (#13)

## 0.4.1

- Author contact is contact@sharadox.com (0.4.1) (#9)

## 0.4.0

- Fixed default style, cookie consent and active section (0.4.0) (#7)

## 0.3.0

- Marquee hook: an endless strip you can also drag (0.3.0) (#5)

## 0.2.0

- Start @sharadox/web-library from the Sharadox library template
- First building blocks, taken from the Sharadox and Eduardo's sites (#1)
- Styles, remembered language, tilt and count-up (0.2.0) (#3)

## 0.1.0

- Initial commit
