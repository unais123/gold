# Yara Yahya Al Raythi — Corporate Website

Premium, editorial-industrial corporate website for **Yara Yahya Al Raythi**, a
Saudi-focused industrial business (contracting, equipment rental, manpower supply
and trading) based in Al Jubail.

Design language: editorial / project-document aesthetic (large typography,
numbered sections, thin rules, asymmetric grids, big imagery, subtle scroll
motion) built entirely around the **YAHYA red + black** brand identity.

## Stack
Static site — no build step. Plain HTML, one CSS design system, vanilla JS.

```
index.html                 Home (H-01…H-12)
about-us.html              About (A-01…A-09)
industrial-contracting.html
equipment-rental.html
manpower-supply.html
trading.html
clients.html
contact-us.html
css/styles.css             Full design-token system + components
js/data.js                 Nav, services, contact + EN/AR i18n dictionary
js/main.js                 Chrome (header/footer/menu), plates, motion, i18n, forms
assets/                    Logo lockups (SVG), favicon, self-hosted Outfit fonts
sitemap.xml, robots.txt    SEO
```

## Brand
- **Logo**: `assets/logo.svg` (dark wordmark), `assets/logo-light.svg` (light
  wordmark), `assets/logo-stacked-light.svg`, `assets/logo-mark.svg` (red flame
  mark / favicon). The red flame mark is the primary visual accent.
- **Palette**: near-black `#0b0b0c`, warm ivory `#f4f1ea`, YAHYA red `#e0131a`,
  plus concrete/graphite greys. Red is used sparingly (CTAs, markers, hovers).
- **Type**: Outfit (self-hosted) for display/body; system monospace for
  technical labels and section codes.

## Bilingual (EN / العربية)
The `EN | عربي` toggle switches `dir`/`lang` and translates chrome, section
labels, headings, CTAs and form labels via `js/data.js → i18n.ar`. The layout is
a real RTL mirror (CSS logical properties + arrow flipping), not a transposed
LTR layout. Add strings by extending the `ar` dictionary and tagging elements
with `data-i18n="key"`.

## Imagery
Photography is rendered through a self-contained, swappable art-direction system:
each `[data-plate="motif"]` slot draws a cinematic industrial SVG silhouette
(refinery, crane, workers, steel, pipeline, fleet, city, plant, yard, tower,
desert) with dusk lighting, grain and technical framing. Drop real client
photography in by replacing the plate markup — the layout is built to receive it.

## Client data policy
No client data is fabricated. Statistics beyond the verified **Established 2025**
and **Registration 7052172991**, plus equipment models, roles, client logos,
projects, awards and certifications, are shown as `[ Client data required ]`
placeholders to be populated from client-supplied, verified sources.

## Contact (verified)
Building No. 867, King Faisal East, Al Safat District, PO Box 35514, Al Jubail,
Saudi Arabia · +966 53 510 9198 · Saturday–Thursday.
