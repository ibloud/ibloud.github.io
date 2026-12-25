# Portfolio design — review proposal, 28 October 2026

Scope: only ibloud/ibloud.github.io. External project repositories and live sites are unchanged.

## Material 3 adaptation

One authoritative stylesheet: `assets/portfolio-foundation.css`. Semantic M3 color pairs define surfaces, containers, primary actions, secondary accents, outlines and focus. Violet and teal retain the portfolio’s established direction. Typography uses system fonts and a role-based hierarchy. The general noneditorial body baseline remains 18px; reading surfaces follow the owner-approved editorial scale: 20px default body (1.25rem at the conventional root), unitless 1.7 leading, and responsive 32–48px reading titles (2–3rem), with normal or relaxed tracking. Preserve role-specific navigation, display heroes and game UI. See the [shared editorial stylesheet direction](ECOSYSTEM_INSTRUCTIONS.md#shared-stylesheet-and-editorial-type--owner-direction-23-december-2026). Rounded filled/tonal actions, selected navigation containers and adaptive grids establish hierarchy without dependencies.

The homepage emphasizes Dominique’s authorship, retaining the original text, with a proposed code-native D monogram, three entry paths and a source footer. The monogram is a review concept, not approved project branding. All 24 HTML pages share presentation and one theme script. Theme follows the operating system until selected; storage is device/origin-local and failure-safe. No analytics or account data collection were added.

References: https://m3.material.io/foundations/ ; https://m3.material.io/styles/color/the-color-system ; https://m3.material.io/styles/typography/type-scale-tokens

## Verification

Use existing shared tokens and the authoritative stylesheet for editorial prose, map/resource descriptions and indexes; retain intentional reading measure without constraining panels and grids. Verify mobile/tablet/desktop rendering at 100% and 200% text size/zoom, including 320 CSS px reflow, actual computed typography, no text clipping or horizontal overflow, current live stylesheet and generated copies where applicable. Keep physical-device and VoiceOver acceptance separate from automated results. The 20px default is the studio’s reading standard, not a WCAG mandate; follow the [shared web and native application accessibility references](ECOSYSTEM_INSTRUCTIONS.md#shared-stylesheet-and-editorial-type--owner-direction-23-december-2026), including 200% resizing, 320px reflow, user-controlled text spacing and contrast. Screenshots alone do not establish accessibility.

48px control targets, visible focus, skip links, semantic headings, reduced-motion and forced-colors support. Paired text/container roles provide theme contrast. Static contract checks cover 24 HTML pages and local targets/fragments. The existing checker rejected valid footer navigation; it now checks primary navigation independently.

Desktop browser checks: homepage light/dark rendering, shared research page, theme persistence across navigation and no horizontal overflow at 1363px. Physical iPad/Safari/VoiceOver checks remain pending; subsequent responsive browser checks are recorded below. This is a Material 3 adaptation, not an accessibility certification.

## Release boundary

Vercel preview for owner review only. Preserve production, GitHub Pages, domains, canonical URLs and content records. Do not merge until Dominique approves the result.

## Owner review corrections — 28 October 2026

Dim light surfaces three approximately five-point lightness steps: background #FAF7FC → #D5CEDB, with coordinated containers and readable role pairs. Remove the blanket -0.035em heading tracking; use normal spacing and 1.25 line height. Reduce interior-page display sizes. Center the full reading container on prose pages instead of leaving a narrow paragraph aligned inside an oversized panel. Let long research-question headings use their available width. Give provenance definitions semantic headings, research metadata separate wrapping chips, and section identifiers a shared label style. Remove card styling from table cells and repeated manual numbering from the collaboration list.

Correction verification: research, collaboration and provenance rendered in browser frames at 390, 768, 1024 and 1366 CSS px. All 12 views had no document-level horizontal overflow; research and collaboration reading columns had equal left/right margins (within 0.02px). Heading tracking computed as normal. Confirmed three separate research metadata items, three semantic provenance definition headings and no card-styled provenance table cells. Desktop light rendering confirmed #D5CEDB background. Twelve light text/surface color pairs passed 4.5:1 (minimum 4.53:1). Static 24-page checks, JS syntax and whitespace checks pass. Browser engine: Chromium; these frame checks do not establish iPad Safari or VoiceOver acceptance.

## Shared navigation continuity correction — 12 December 2026

Owner-provided iPad Safari screenshot identified an orphaned final navigation link in the shared shell at tablet width. Preserve the current dark/violet/teal Material 3 palette, typography, labels, and the distinct identity of standalone products. At widths up to 64rem, place each navigation item in two of six grid tracks; at widths up to 43rem, use two equal columns. This creates three links per tablet row and two per phone row, with incomplete five-link rows centered. Keep the existing 48px minimum target size and focus styling. A local light-theme check also found that Deck Workshop's dark workspace color rule leaked into its otherwise light shared header; restore the shared text-color roles for that header only, leaving the workspace palette untouched. Static portfolio checks and the browser suite guard the responsive columns, balanced rows, and header contrast. This correction is limited to pages in `ibloud/ibloud.github.io` using the shared foundation; it does not homogenize separately owned product experiences.

This is a review change only. GitHub Pages production remains unchanged until owner approval; local browser checks do not establish physical iPad/Safari/VoiceOver acceptance.

## Editorial redesign asset record — 6 November 2026

The homepage uses static preview renders from Polyfork, selected for a coherent low-poly, maker-oriented visual language. Polyfork states that its free low-poly assets are commercially usable and that the free mesh files are CC BY 4.0; this redesign uses the hosted preview renders and links back to the source pages. No paid assets were purchased and no downloaded executable asset modules are run.

| Asset | ID | Source | Use | Terms checked |
|---|---|---|---|---|
| Upright Piano | `upright-piano-c0b0ef` | https://polyfork.dev/asset/upright-piano-c0b0ef | Hero visual for music and making | Free asset; Polyfork commercial-use statement / CC BY 4.0 mesh note |
| Hammer | `hammer-fa3e51` | https://polyfork.dev/asset/hammer-fa3e51 | Building visual for Veiled Dominion | Free asset; Polyfork commercial-use statement / CC BY 4.0 mesh note |
| App Icon Family | `app-icon-family-d686c7` | https://polyfork.dev/asset/app-icon-family-d686c7 | Systems/tools visual for case study | Free asset; Polyfork commercial-use statement / CC BY 4.0 mesh note |

Local static renders are stored in `assets/polyfork-*.png`. Polyfork artwork supplements the established Dominique/Loptr Lab symbol alphabet and is not a new logo or project canon.

## Owner-approved audience-first Material 3 adaptation — 25 December 2026

Follow the [shared design direction](ECOSYSTEM_INSTRUCTIONS.md#audience-first-material-3-adaptation--owner-direction-25-december-2026). The Story Lab's owner-approved [featured NYE invitation](https://github.com/ibloud/ibloud-ivxx-story-lab/pull/39) is a pattern for visible purpose and a clearly differentiated next action, not a request to copy that site's skin. For the portfolio, keep its established palette, existing typography, approved art and single foundation stylesheet. Use semantic pairs and native controls; distinguish primary and secondary actions, preserve balanced responsive space and accessible story/project entry points. Keep research records distinct from audience-facing experiences. Offer time-limited features only with verified source, local date/time zone, explicit expiry and an accessible historical archive. Keep one canonical production host, avoid duplicate previews, and verify real links and interaction states before requesting owner release approval.
