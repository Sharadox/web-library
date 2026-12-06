# Changelog

What changed in each version of `@sharadox/web-library`, newest first.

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
