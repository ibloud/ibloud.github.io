# Deck portfolio evidence and boundaries

Reviewed 16 November 2026 under portfolio PR #63; Made-Sick resource work continues in PR #77. This extends the existing Death’s Daughter page, not a new store. Current main, both PR heads, root/shared/nested instructions, ecosystem architecture, portfolio design and the Paragon rights/original-character decision were read before selecting material.

| Entry | Source read / supplied | Verified artifact | Still unverified / withheld |
|---|---|---|---|
| First published deck | Owner supplied https://www.makeplayingcards.com/sell/marketplace/jupiter-lenormand.html and a private companion folder | Owner screenshots on 17 November confirm title, creator, 60 cards, specifications, visible product imagery and ordering controls; see dated evidence below | Direct source reads remain blocked. Currency code, matching companion title and included/separate LWB status remain unverified. Original image binary not available to publish. No purchase CTA; private folder not published. |
| Paragon Tarot | Paragon-Reborn main `3ddb52994be4450c11c54ec07d2288372587a375`: `docs/paragon-tarot-research.md`, `docs/paragon-tarot-LWB.pdf`, `docs/ORIGINAL_CONTENT_RIGHTS.md`, `docs/decisions/2026-10-08-original-tarot-direction.md` | Existing research proposes 78 cards; PDF is a two-page, 594×342 pt three-panel guide. Attribution on the artifact reads Tarot design: Loptr Lab and identifies Paragon characters as Epic IP. | No manufactured deck, acquisition entitlement or commercial clearance. Printed card faces and final legibility are not proven by a manuscript. Historical rights restrictions remain; original characters/placeholders are the next runtime direction. |
| PIXIE playing deck / vessel | Owner’s current distinction; existing `assets/pixie-companion-sigil.png` | Guidance symbol reused unchanged; owner supplied four twos and dark/light card-back artwork in chat on 17 November | Asset repository, full playing system/count, final files and manufactured status remain unverified. Displayed guidance symbol is distinct from the actual deck artwork. |
| Death’s Daughter oracle / spirit | Existing manga proof, oracle/Little Red Book direction and scoped AGENTS.md | Sequential development artwork and companion concept | No completed oracle, finalized print specification, manufactured edition or released Little Red Book. Eye-colour discrepancy remains labeled; no artwork recolouring. |

The Little Red Book is distinct from the historical Paragon LWB. Neither is treated as the matching Jupiter Lenormand companion. Owner-identified sources establish what to investigate, not their unread contents or legal clearance.

## Existing artifact rendering

`assets/paragon-lwb-research-spread.png` is a faithful raster rendering of page 1 of the existing historical PDF, produced for contextual research display, not newly generated artwork or a new deck face. Its displayed cover, repeated headings, paired UP/RV interpretation labels and source attribution demonstrate layout/system work. No PDF or Epic asset binaries are repackaged for manufacture, no purchase CTA is supplied, and the project’s original-content policy remains unchanged. The full page is shown proportionately rather than cropping out attribution. This record makes no independent rights-clearance finding.

The render uses `pdftoppm -f 1 -singlefile -scale-to 1200 -png`; the source PDF metadata identifies Loptr Lab as author and reports a September 18, 2026 creation date. Metadata is a file record, not independent authorship certification. The PDF remains in its existing owning repository.

## Cost continuity

PR #63’s November 16 review of PrintNinja’s November 2 examples remains unchanged: 500 Blue Core 54-card decks $1,343; 500 Black Core linen 54-card decks $1,839; 500 32-page comics $1,580, all USD excluding shipping/tax/duties. These are dated benchmarks, not our quote. Minimums remain 500 decks/250 comics. MakePlayingCards remains the standard single-deck/prototype alternative. No new provider-price verification or sales figures are claimed.

Keep historical art costs, future labour, manufacturing and fulfillment separate. No invented retail price, margin, demand or ROI. The first-deck price and LWB bundling must be read from the actual listing/companion before any buying route is added.

Source PDF SHA-256: `cd33dcd85f75f9ae5ff1941dc9e62e33847791505915e37cf1fe56fa9019eeb2`. Render SHA-256: `051cb030e954debb418da505092e8a488e40798ab025e7f665fc6353046e15bb`.

## Validation and remaining acceptance checks

Local checks completed 16 November 2026: `python3 tools/check_portfolio.py` passed for 31 HTML pages; `node --test tests/public-records.test.mjs` and the existing public-records browser suite passed. A local Chromium showcase check passed at 320, 390, 820 and 1440 CSS pixels in both themes, including scoped axe checks, loaded proportionate images, overflow, keyboard navigation, theme controls, 200% enlargement, reduced motion and no-JavaScript content. Made-Sick's existing suite passed 93 tests and its resource generator check passed; home/directory and expanded provider cards were checked at 390, 820 and 1440 pixels. These are simulated browser widths, not physical-device acceptance.

The existing `tools/test_story_pitch.cjs` fails at its first heading assertion: it expects “From Fan Fiction to Original Worlds”, while PR #63 already contains “The Diary of Death’s Daughter”. This pre-existing mismatch was confirmed against the original PR head; later assertions in that test did not run. No test expectation was weakened. Existing PrintNinja table and reference artwork were checked unchanged.

Source access was retried on 17 November 2026 after the environment restarted: MakePlayingCards and the private companion folder still receive proxy CONNECT 403. GitHub API and direct Vercel preview access are also blocked. Local screenshots/tests do not establish exact-head Vercel acceptance.

Before owner acceptance, open the Vercel deployment linked to each PR's final commit and repeat full-section mobile/tablet/desktop review, both themes, keyboard/focus, PIXIE and image loading. Confirm the deployment SHA matches the PR head; a branch alias alone is insufficient. Separately read the owner-supplied listing and companion to verify title, creator, count, availability, price currency, actual imagery and LWB inclusion/separation. Add a buying route only after those facts and the matching companion are established. Keep main unchanged pending owner review.

## Owner screenshot evidence — 17 November 2026

Three owner-supplied Safari screenshots show the MPC listing and marketplace category. They establish the displayed title **Jupiter Lenormand**, creator **I. B. Loud IVXX**, **60 cards**, **2.5 × 2.5 inches / 63.5 × 63.5 mm**, **S30 Standard Smooth**, **shrink-wrapped**, and design reference **161906061051**. The description calls this the creator’s first deck, based on Lenormand with Russian alternates to make a complete playing deck. The listing shows an add-to-cart control and quantity 1, with $18.85 for 1–5 decks; the category also shows $18.85. This is observed screenshot ordering availability, not a completed checkout or guarantee of future stock. No currency code appears in these captures: do not label the amount USD without further evidence. The no-minimum note excludes M30/M32 stock, which requires 1,000 decks.

Actual product imagery is visible in the screenshots (a square equestrian card with a nine-of-spades inset). No original product-image binary was supplied for the site, and the full browser screenshots include seller-management controls, so they are not republished as gallery art. Companion title, matching contents and LWB included/separate status remain unverified. The original instruction to omit a purchase button until both listing and companion are verified still applies. Public access-blocker copy has been removed; the page now presents established product facts and omits unverified price/bundling. The direct MPC URL remains recorded above.

The owner also supplied PIXIE’s four twos and dark/light card-back designs in chat. This establishes existing deck artwork, including skeletal hands/figures and a purple winged symbol; it corrects the earlier inference that only the guidance sigil exists. Original asset repository, complete count, print readiness and manufacturing remain unverified. The page now acknowledges the artwork and explicitly distinguishes the displayed guidance sigil from the deck’s own identity. No card artwork was generated, recoloured or substituted.

Validation for this text-only correction: portfolio structural/link check and diff whitespace check passed. Prior responsive screenshots predate this correction; a fresh exact-head Vercel visual review remains outstanding because direct preview access is blocked.

## Purchase-link instruction — 17 November 2026

The owner explicitly requested adding the live purchase link after providing listing screenshots. This supersedes the earlier requirement to withhold the CTA pending companion verification. The Jupiter panel now links directly to the exact owner-supplied MPC listing. No price currency or companion inclusion is asserted. No checkout was performed. Original card-back binaries are still not accessible through the chat attachment/workspace tools; the inline images are visually available but have no downloadable file identifier or local path. Requested originals as PNG/JPG/ZIP or a direct image URL; do not generate substitutes or use the PIXIE card backs as Jupiter artwork.

## PIXIE review clarification supplied by owner — 17 November 2026

The owner identified https://codex.loptrlab.com as the site displaying the requested deck and pasted a report attributed to `Codex-visual-review.pdf`, an unpublished review dated 8 October 2026. This update relies on the supplied text and inline art, not independent reading of that PDF or the website. A direct site request on 17 November returned HTTP403. No repository mapping or downloadable image URL was recovered from that blocked request.

Under “PIXIE / Creative Experience Decks”, the supplied report distinguishes:

- **Playing Deck — Visual studies:** “Familiar cards. A guardian at the threshold.” Standard 52 cards plus two proposed ranked jokers (54); Bridge, Hearts, Spades and Bid Whist. Existing AI-generated concept art uses heart lanterns, club flowers, repaired diamonds and spade doorways. No complete 54-face set verified; final faces in development. Earlier Clubs art shows a paper book; intended final object is the sigilled digital codex. Preserve the existing image as a study; do not repaint it or claim the object was already corrected.
- **Reflection Deck — Design proposal:** “Observe. Understand. Choose.” Custom 54-card system with 22 archetypes and 32 journey cards: four eight-card chapters, Awakening, Listening, Repair and Choosing. Short titles, optional prompts and no reversals are proposals. Interpretation/decisions stay with the reader. Concept art exists; completed faces and approved card-by-card guide remain open. This is neither standard 78-card tarot nor automatically the Death’s Daughter oracle/Little Red Book.
- **Violet’s Revenge:** separate Gothic Forensics edition of 52 Cards of War, “Every card is a case file”, purple/luminol blue/black. **Float Cards:** separate card duel for Violet’s table in Sewers & Shadows. Neither owns the supplied PIXIE art.

The source report says no PIXIE-specific files beyond the review PDF were found in its scanned sources. That is a reported bounded search, not proof the original files were never committed. Actual image publication remains blocked on obtaining the original binary or accessible image URL. The existing Jupiter purchase CTA remains intact. Structural check passed after this copy correction; final-head Vercel and physical-device acceptance remain outstanding.

## Missing ecosystem route — 17 November 2026

Checked current `origin/main:ecosystem/index.html` and the deck review branch: the manually authored capability section listed Training, PIXIE Project Companion and Creator OS but contained no Codex entry. This is a source omission; public HTTP was not successfully inspected. Added the exact owner-supplied https://codex.loptrlab.com/ route to that section using existing card/link markup and the shared two-column grid for four entries. Description relies on owner-supplied review text; no repository mapping, sign-in integration, image retrieval or completed-product status is inferred. Main remains unchanged until owner review/merge.

The newly supplied inline Jupiter card-back reference shows a silver Jupiter glyph in a purple medallion against a star field. It must not be confused with PIXIE’s purple winged card backs. Its binary is not exposed in the workspace or by a downloadable attachment identifier, so no image substitution was made. Direct Google Drive/site access remains unresolved.


## Sites source recovery and existing-repository integration — 17 November 2026

The owner requested migration from Sites, then approved reuse of the existing
portfolio assignment rather than a new repository. Both Sites repositories were
retrieved directly through their native source access. Earlier retrieval failures
above remain dated results; source and artwork are now recovered, not lost.

- Codex: project `appgprj_6ac7ab828adc81918d22be93a94352af`, five commits through
  `c9a22dded828c67d187b3f83f5c86d270cd922b2`, preserved on
  [archive/sites-codex-2026-11-17](https://github.com/ibloud/ibloud.github.io/tree/archive/sites-codex-2026-11-17).
- Deck Collection: project `appgprj_6ac832ffb5508191af78abbbe15d2e4f`, original
  history preserved on
  [archive/sites-deck-collection-2026-11-17](https://github.com/ibloud/ibloud.github.io/tree/archive/sites-deck-collection-2026-11-17).
  Its README records the owner's October 8 request for a separate website.

Each preserved branch contains the complete build script, curated source,
research notes, static 16-page output, original artwork and hosting identity.
These branches are source archives, not merged portfolio pages or deployment
branches. No separate repository or duplicate engine was created. Rebuild from
either branch with `python3 build-codex.py`, then `python3 validate-codex.py`.
Both builds reproduced tracked output and passed their 16-page validators.

The recovered sites share catalogue/source data and artwork. Differences include
the canonical domain, branding, footer and a small collection stylesheet addition.
Do not merge the domains or treat their separate identities as accidental.
Their catalogue and historical estimates are preserved, not adopted as current
product, canon, pricing or rights authority. The portfolio continues to use its
one authoritative stylesheet and current project-status distinctions.

Unchanged PNGs copied from Codex `dist/assets/` to portfolio `assets/`:

| Portfolio asset | SHA-256 |
|---|---|
| pixie-deck-suits.png | d765c2683543910cef60f5008e631d67e1691972b597b2516b5adfedc3e2b66f |
| pixie-deck-back.png | aceb54ef15f387b496c30fcda1fd8b4b6a7db17625d84bc4bda07a2221f302bb |
| pixie-deck-spades.png | a1b97e04d4edf0d9f435c8d31b67ca70ce4a081d04ffc3d908f4fc84bc7f1995 |

The showcase now displays the four playing-card studies and, inside its existing
details panel, the card-back study. Full-size links preserve legibility. No
repainting, generated replacement art, finished-deck claim or Death's Daughter
oracle substitution was introduced. The separate guidance launcher is unchanged.
Original generation model/version and full print-ready face set remain unverified.

Verification: 31-page portfolio structural/link check, 10 public-record tests and
whitespace check passed. Local Chromium at 390, 820 and 1440 CSS pixels loaded both
showcase images with descriptions and no document overflow. Physical Safari/iPad/
VoiceOver acceptance remains unverified. The deterministic evidence checker allowed
the supplied scoped review; it does not independently authenticate evidence.

This is GitHub source preservation and an owner-review portfolio update. Neither
Sites deployment, DNS record nor production Pages route was changed. Switching
`codex.loptrlab.com` and `decks.loptrlab.com` hosting remains a separate cutover;
GitHub Pages cannot serve two independent custom-domain sites from this one repo.


## Deck Workshop implementation and release breadcrumb — 22 November 2026

The standalone workspace was added to portfolio main through [PR #70](https://github.com/ibloud/ibloud.github.io/pull/70), merged as [ecb0f0eb096960a716108117c2e4c66d0df372db](https://github.com/ibloud/ibloud.github.io/commit/ecb0f0eb096960a716108117c2e4c66d0df372db).

- `deck-workshop/index.html`: two separate review lanes, Veiled Dominion and Violet's Revenge, with browser-local review notes and manual export.
- `deck-workshop/card-lab.html`: 52-card legacy reference catalogue and local card-handling sandbox (search, filters, deck assembly, shuffle, draw, hand and discard actions). It does not adjudicate game rules.
- `deck-workshop/docs/RECONCILIATION.md`: source reconciliation and explicit preservation boundary for the user-created archive branch.
- `deck-workshop/test-workshop.py` and `.github/workflows/deck-workshop.yml`: focused structural checks; both Deck Workshop checks passed on the PR source commit before merge.

The 52-card reference is a legacy Veiled Dominion / Sealed Deck artifact, not the current four-player Veiled Dominion rules engine. The Violet-themed visual edition is not Violet's Revenge card-game canon. Violet's separate card-game proposal remains incomplete and source-bounded. The two review lanes do not share rules, data, state or bots.

The merge triggered GitHub Pages production workflow run [45042031561](https://github.com/ibloud/ibloud.github.io/actions/runs/45042031561), which completed with conclusion `success` on 22 November 2026 for merge commit `ecb0f0eb096960a716108117c2e4c66d0df372db`. This verifies the Pages build/deployment workflow result, not direct HTTP availability or interactive behavior. Attempts to inspect both public routes from this environment were blocked, so live route behavior and visual acceptance remain unverified. Published routes intended by the build:
- https://ibloud.github.io/deck-workshop/
- https://ibloud.github.io/deck-workshop/card-lab.html

No change was made to `decks.loptrlab.com`, DNS, Railway, the retired bots, or the preserved archive branch. No physical iPad/Safari/VoiceOver acceptance is claimed.

### 12 December 2026 follow-up

[PR #99](https://github.com/ibloud/ibloud.github.io/pull/99) merged in [c643399](https://github.com/ibloud/ibloud.github.io/commit/c643399690dffe7533ad34d314daad472ff96fb2) with card integrity and navigation repairs. Both routes above returned HTTP 200 with the expected Deck Workshop and Card Lab page titles. HTTP retrieval alone cannot confirm keyboard behavior, card conservation, deployed revision or physical device acceptance. The existing workshop tests cover structure and card handling separately.
