The small, general utilities every Sharadox library and application imports, so even one-liners are written once: type guards, class names, HTML escaping, joining labels, math helpers and exhaustiveness checks. No dependencies.

Topic code lives in its own libraries. This package used to hold it up to version 0.4. Each topic's new home:

| Topic                                                                   | Library                                      |
| ----------------------------------------------------------------------- | -------------------------------------------- |
| Languages, translations, locale redirects and links                     | `@sharadox/internationalization-web-library` |
| Page metadata, sitemap, robots, manifest, structured data, share images | `@sharadox/metadata-web-library`             |
| Styles (themes)                                                         | `@sharadox/style-web-library`                |
| Cookie consent                                                          | `@sharadox/consent-web-library`              |
| Reveal, scroll-lit words, in-view, count-up, marquee                    | `@sharadox/animation-web-library`            |
| Smooth scrolling, active section                                        | `@sharadox/scroll-web-library`               |
| Spotlight, tilt, custom cursor                                          | `@sharadox/pointer-web-library`              |
| Bot checks, rate limit, contact forms                                   | `@sharadox/form-web-library`                 |
| Time zones, opening hours, sunrise and sunset                           | `@sharadox/time-web-library`                 |
| Playwright helpers and shared test suites                               | `@sharadox/test-web-library`                 |
