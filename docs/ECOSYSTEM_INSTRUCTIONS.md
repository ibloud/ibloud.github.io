# Shared ecosystem instructions

Scope: shared contribution principles for Loptr Lab and ibloud projects. Recorded
16 November 2026 under owner direction; reviewed through existing portfolio PR #59.
This file lives in the existing ecosystem documentation home. It is not a new
product, canon authority, governance body, integration or release permission.

## Read and establish authority

Read the current task, this document, the owning repository's root and applicable
nested `AGENTS.md`, its source/configuration and relevant open issues/PRs before
acting. A link does not automatically load or inherit instructions; neither MCP
nor GitHub is claimed to enforce them. Use a local portfolio checkout or explicitly
retrieve the exact shared source linked by the repository. If unavailable, name
that limitation and stop only the dependent work; never invent its contents.

Direct owner instructions govern the authorized task. Keep project-specific canon,
security, privacy, licensing, tests and release authority in the owning repository.
Do not invent precedence between conflicting records: name both exact sources,
preserve current behavior and request only the decision needed for dependent work.
No shared summary silently changes an existing policy, license or release hold.

## Mission and creative family

Read [MISSION.md](../MISSION.md) for people-over-profit, accessibility-first work,
participation, compensation, attribution and safe-exit terms. Funding sustains the
work; it does not buy membership, canon authority, access or employment.

Owner-approved foundation: **The Diary of Death’s Daughter manga**—the matriarch,
her story and mythology—is Loptr Lab's creative foundation. Projects form a
creative family while retaining their personalities. Gods of Mayhem expresses
that family and retains its established human team/community role. This records
lineage, not a promotion of proposed fiction or rules into another project's canon.
Shared lineage does not establish shared mechanics, authentication, infrastructure,
dependencies or a combined runtime. See the existing
[ecosystem architecture and repository map](ECOSYSTEM_ARCHITECTURE.md).

Studio art direction favors expressive stylized fantasy, readable silhouettes,
deliberate value hierarchy, culturally specific character detail, controlled color
and purposeful motion. Riot's art education is an external principles reference,
not studio branding or a requirement that all projects look alike. Preserve local
palettes, approved symbols, artwork and stylesheet ownership. Rebirth's anatomical
left eye is crimson red and anatomical right eye gold. Preserve the
[scoped artwork and halo instructions](../ecosystem/projects/deaths-daughter/AGENTS.md);
these instructions do not authorize generating or repainting art.

### Visual identity and art review gate — owner direction, 21 December 2026

Before commissioning, generating, recoloring, cropping, animating, or replacing art, read the owning project's current brand guidance and inspect its approved source artwork and the actual surface. Name what the scene is for, what must stay recognizable, and which existing asset can do the job. If the guideline or canonical asset cannot be verified, or the treatment would change a defining trait, ask one focused question. For layout-only work use a clearly labeled placeholder, not a new interpretation presented as final art. Keep reference boards private unless their publication is separately authorized.

**Creative focus: the study of space and its effect on our relationship with life and death.** Use this as the first question for a scene, image, game, or gathering: what does the space let people notice, feel, or choose? An empty chair, a threshold, or the distance between two pieces can carry meaning without relying on decorative symbols.

**Mortis is Death’s assistant. PIXIE assists Death’s daughter and is associated with Akasha through the element of space.** Preserve both PIXIE’s role and that elemental association; do not use Akasha as a replacement name or invent additional cosmology. Daddy’s Little Mortis is the original Afrogoth/Afropunk creative world built around that relationship. Make room for grief, remembrance, play, and what people choose to make after loss, year-round and on their own terms. The fictional Loptr Lab is a setting and a visual vocabulary, not who Mortis is and not a claim about the real organization. In development, it is how Death’s daughter reaches paternal wisdom while her parentage remains unresolved; access to that wisdom is not proof of biological kinship. Franchise comparisons are writers’ room shorthand, not shared canon or public brand language. Keep disputed family history and unapproved origin details out of public-facing copy. [Halloween’s pre-Christian and Christian strands](https://guides.loc.gov/halloween) may inform historical research, but they do not define the brand or its canon. The owner’s moodboard shows distinct visual roles: a skull etched with space-time geometry as the Mortis anchor mark; engraved metal suits and tattoo-like linework as Sealed Deck vocabulary; a celestial engraving or gold fissure as an artifact study; amber apparition against a rain-dark everyday setting as story light; and fabric samples, technical drawings, and worktables as lab evidence. These are references for roles and materials, not a checklist of motifs for every image. Keep the Sealed Deck suits, other skull studies, PIXIE’s guidance mark, and Rebirth’s halo distinct from the Mortis Sigil. A moodboard image depicting the Sigil identifies the mark but does not make its poster, text, or background the production logo asset.

- **Preserve character and culture.** Keep the approved white-haired Queen in the Mortis visual vocabulary. Do not equate her with Rebirth or overwrite Rebirth's separately documented traits. Preserve Black and Afrogoth/Afropunk specificity, complexion, hair texture, styling, and agency from approved references. Do not flatten those identities into generic occult imagery or replace them with model defaults.
- **Edit for the job.** Give the hero one subject and one readable focal point against its actual background. An approved Queen portrait, or an isolated Black Orchid graphic for the quieter Candlelight entry, can work as distinct treatments. Keep catalog grids, deck sets, dense annotation, and product mockups for deliberate secondary views; color correction is not a substitute for simplifying a crowded composition. Keep essential copy as live text.
- **Light with restraint.** Mortis can use charcoal or plum-black surfaces, ivory text, and restrained warm brass or gold. Use a gradient as localized light, not as a competing field; keep reading areas quieter. Preserve skin tones and the contrast of real text and controls. Do not impose the Mortis palette on sibling projects.
- **Move only the intended layer.** For the orchid treatment, use a transparent still flower with the verified Mortis mark on its own layer above it. Animate only the sigil's subtle breathing accent; keep the orchid, Queen, type, and layout still. Provide a still reduced-motion state and a visible pause control for continuous motion; no flashing or motion-only cues.
- **Review in context before release.** Label art as placeholder, reference, or candidate; keep original assets intact and record source, intentional edits, and AI assistance where applicable. Show the actual hero at narrow and wide widths, test contrast and motion states, and let the owner review it before updating production. Do not upload private inspiration, republish reference boards, or infer permissions from their presence in a brief.

## Continuity, source verification and scope

Start with current owning sources and unpublished work. Read substantive contents
of any page, file, video or source on which an answer depends; a title, search
snippet, link or dated status snapshot is insufficient. Label unretrieved material
as unretrieved, proposed work as proposed, and uncertainty precisely. Keep original
dates, authorship, identifiers and project boundaries attached to evidence.

Inspect open assignments and PRs before creating work. Reuse or extend overlapping
assignments; do not restart completed work or create parallel directories, engines,
guides or services. Identify the actual gap and smallest compatible change. Record
ideas as proposals; only an explicit scoped decision makes them assignments.

## Shared stylesheet and editorial type — owner direction, 23 December 2026

- Keep one authoritative main stylesheet for each project. Reuse its semantic tokens and components for prose articles, map and resource descriptions, indexes, and other editorial reading surfaces. Scope project/layout exceptions in that stylesheet; do not clone theme CSS, introduce per-page style sheets or paste replacement style blocks. A generated or published copy is not a second source of truth: update the maintained source, run the owning build/sync workflow, and verify that the generated copy matches.
- On editorial reading surfaces, use one relative type scale: ordinary text defaults to 1.25rem (20 CSS px at the conventional 16px root), with unitless 1.7 line height. Main reading titles scale responsively within 2–3rem (32–48 CSS px at that root), with normal or relaxed tracking and comfortable heading line height. Where an established project uses a different root scale, preserve that user preference and derive equivalent relative tokens rather than resetting the root. Supporting heading levels retain meaningful visual hierarchy; avoid making every heading the same size.
- Header/navigation, deliberate display heroes, game HUD/board text, and interactive controls are distinct design roles, not editorial paragraphs. Keep their accessible sizing, expression, brand, contrast, 48px targets where applicable, focus and behavior; do not globally change them just to achieve reading typography. Maintain each project's visual identity, approved imagery, intentional prose measure and left-aligned text. Use a wide shared shell for cards, maps and grids; do not force every section into a narrow prose column or leave unnecessary blank space.
- Respect browser zoom and user text-size preferences. Use rem/em-based sizes, unitless leading, flexible layouts, logical spacing and content-driven dimensions; avoid fixed heights, clipped text, or pixel ceilings that prevent enlargement. Test representative narrow phone (including 320 CSS px), tablet and desktop widths at 100% and 200% text sizing/zoom, including text flow, link targets, navigation, contrast and horizontal overflow. Report the exact viewport, size and test method. Preserve the established native-device/VoiceOver tester handoff; automated Chromium results are not physical iPad/Safari/VoiceOver acceptance.
- For native apps, use platform-standard Dynamic Type or a supported equivalent user-controlled text-size preference; preserve larger in-app sizes where already available (for example, Training's 21px/24px options), accessible labels, functional controls and reflow. Avoid fixed containers that clip increased text. Use [Apple Human Interface Guidelines: Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) and [App Store Connect Larger Text evaluation criteria](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/larger-text-evaluation-criteria). For web, consult the [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/): 1.4.4 Resize Text (200%), 1.4.10 Reflow (320 CSS px for vertical scrolling content, subject to the criterion's exceptions), 1.4.12 Text Spacing (user overrides without loss), and 1.4.3 Contrast (Minimum). The 20px editorial baseline is a house design standard, not a WCAG requirement or proof of compliance. Never use an image-only preview as the sole evidence of accessible text or controls.
- Verify the rendered pages actually load the one shared stylesheet from the correct public host, with its current version and computed reading typography. Where source and generated styles are distinct, verify both, including the release's current public revision and cache behavior. Test representative editorial, map/resource/index and unchanged interactive/header surfaces before reporting completion. Preserve local security, privacy, licensing, canon, approval, release and deployment checks; this typography direction does not authorize unrelated changes or bypass a project's governance.

## Audience-first Material 3 adaptation — owner direction, 25 December 2026

The owner approved the Story Lab's revised hierarchy and the visible, expiring NYE feature ([Story Lab PR #39](https://github.com/ibloud/ibloud-ivxx-story-lab/pull/39)) as a useful example of our design language. Material 3 is a reference for interaction and visual structure; it is not a universal skin, a new dependency, or a claim of certification. Consult [Material Web theming](https://github.com/material-components/material-web/blob/main/docs/theming/README.md), [color roles](https://github.com/material-components/material-web/blob/main/docs/theming/color.md), [typography](https://github.com/material-components/material-web/blob/main/docs/theming/typography.md) and [button hierarchy](https://github.com/material-components/material-web/blob/main/docs/components/button.md) before changing the affected UI.

- **Purpose before layout:** identify the intended audience, what they should understand, and their next action. Lead with the experience, not the implementation record. Give the primary action clear prominence, with distinctly labeled secondary routes; put supporting production detail and sources in their own appropriate sections or pages. Do not make users hunt for the requested experience.
- **Visual expression and restraint:** reuse approved artwork and typography, give each composition a focal point, use related spacing and balanced adaptive columns, and allow breathing room. When a button label does not fit, adjust the grid or spacing first, not the readable text size. Use text as well as color to distinguish modes and states. Avoid redundant links, crowded cards, oversized empty panels, unrelated imagery, and decorative motion that competes with reading.
- **Use semantic roles:** map the project's existing primary/on-primary, surface/on-surface, container, outline and focus roles into the existing stylesheet; reuse native semantic controls, prominent filled actions and quieter secondary actions as appropriate. Each sibling world retains its existing visual identity, brand type, artwork, approved symbols, and canonical CSS. Do not import Google's visual branding, a component library, additional typefaces or new hosting merely to implement these principles.
- **Time-sensitive content:** place a relevant invitation where the intended visitor will see it, with a clear date, time zone, action and honest source/partner status. Set an explicit cutoff; after it expires, remove the featured promotion from view and keep the historical case study at its established archive destination, rather than presenting an expired signup as current. Check before, at and after cutoff, revisiting and restoring an open page, and the actual live links. Do not create a new account, duplicate booking flow, or claim a partner relationship.
- **Review before release:** identify the approved source and local brand guidance; implement the smallest coherent correction in the existing repo. Verify actual interactions, navigation, contrast, content and responsive reading at 320px/phone/tablet/desktop and enlarged type; use the existing accessibility and tester gates. Report which tests were actually run and what remains unverified. Batch related changes and reuse review infrastructure; avoid unnecessary preview deployments. Obtain owner approval before changing theme, artwork, hosting, scope or production. Do not claim an assistant's interpretation of a reference is an owner decision.

## Accessibility, privacy and honest reporting

Keep keyboard access, screen-reader semantics, contrast, reflow, reduced motion,
consent and recovery behavior intact. State actual browser/device/input checks;
automated Chromium or emulation is not physical iPad/Safari/VoiceOver acceptance.

Minimise data. Keep credentials, private correspondence, sensitive participant
records, health information and unpublished work out of public contribution records.
Discovery, identity, authentication, consent, publication and enrollment are
separate actions. No inferred partnership, diagnosis, private access, credential
verification or rights clearance. Participant attribution and public visibility
require agreement; existing local privacy/security rules remain binding.

Report what was proposed, edited, committed, tested, pushed, merged, previewed,
deployed and observed separately, with exact source and check results. Passing CI,
a reachable page or a merged PR does not prove end-to-end behavior or human acceptance.
No merge, deployment, hosting/DNS change, release or hold removal follows from this
structure. The portfolio's GitHub Pages production/Vercel review arrangement applies
only to the portfolio unless another repository's own configuration establishes it.

## Use what we have first — owner correction, 24 November 2026

This is a mandatory decision gate within the existing order of operations, not a
new workflow or service. Before recommending or implementing automation, asset
generation, integrations, purchases or custom code:

1. Check the current application's documented native capabilities and existing
   settings, including rules, filters, import/export and accessibility features.
   When a native feature meets the need, recommend or use it first within the
   owner's authorization. Explain the shortest usable path, including any device
   or permission requirements.
2. Reuse approved assets, existing files, existing subscriptions/credits and
   established integrations, infrastructure and assignments before generating
   replacements or introducing dependencies. Preserve identity, provenance,
   quality and local authority.
3. Identify the specific gap left by native functionality or existing resources.
   Only then propose a custom automation, integration or new implementation.
   Explain why it is necessary, its maintenance burden, and whether the owner
   can complete the task directly.
4. Before incurring additional cost, obtain explicit approval for the amount
   and purpose. Do not spend credits, purchase tools, start paid services or
   silently duplicate work because a tool is available.

Record the native feature or existing resource checked, the remaining gap (if
any), and the selected action. An assistant-managed workaround is not the
default when the application already solves the problem. If native support
cannot be verified, state that uncertainty; do not assume it does not exist.
Do not claim that repository instructions automatically control another chat,
host, installed plugin or application.

## Required order of operations — owner correction, 16 November 2026

1. Read supplied briefs and affected substantive sources before deciding. Record
   exactly what was read and what remains unavailable; never claim an unread source
   was checked. Search relevant local work, review branches and prior assignments
   before asking the owner to resend existing information.
2. Identify overlapping work and the smallest correction. Extend the existing
   assignment; do not build a replacement and force it to fit.
3. Preserve explicit requirements, including ethnicity, cultural identity, anatomical
   details and approved artwork. Do not substitute defaults or infer missing approval.
   Ask one focused question when a consequential decision is missing or contradictory.
   Apply this standard to incomplete owner directions without making the owner repeat
   directions already supplied.
4. Follow existing code structure, dependencies and stylesheet ownership. Verify the
   requested behavior and supplied acceptance criteria before claiming completion.
   An unresolved requirement or inaccessible required source blocks dependent work.
5. Report evidence, assumptions, changes, tests and remaining gaps separately.
   A task contract is editable reported context, not proof that a source was read.

Legal and rights information is educational, not professional advice or a determination
of ownership, clearance, licensing, compliance or eligibility. Preserve source, date,
asset, use and jurisdiction limits. Refer unresolved professional determinations to an
appropriately qualified professional. Do not present AI assistance as independent review.


### VoiceOver and tester handoff — owner direction, 17 December 2026

Implement every user-facing feature for VoiceOver and other screen readers from the start. Use semantic controls with meaningful accessible names, roles and states; logical reading and focus order; keyboard operation; and announcements for important status and errors. Provide nonvisual access to information and actions essential to the feature. Treat accessibility defects in the implementation as code issues to fix, not as device-testing tasks.

Physical iPad, Safari, VoiceOver and Files/provider acceptance is tester work after merge. Missing physical-device access by itself is not a merge blocker. Record those checks as unverified until testers report results, and do not claim device acceptance in advance. Existing code-level, functional, security, privacy, rights, consent and release requirements remain in force.


## Programming and commercial intermissions — owner direction, 26 December 2026

The ecosystem is a creative universe, not a single undifferentiated audience. Preserve each project's established identity and make the intended audience and cultural context clear before play, viewing or gathering. Three programming strands share creator agency and human dignity, not the same rating or advertising.

- **Family programming:** Captain Kangaroo and Bob Keeshan's [responsible children's programming and advertising practice](https://www.museum.tv/tv-encyclopedia-9-1/keeshan-bob) set the editorial precedent; [Mister Rogers](https://blog.americanarchive.org/2019/07/17/1969-in-public-media-broadcasting-a-tumultuous-time/), [Sesame Street](https://sesameworkshop.org/about-us/press-room/joan-ganz-cooney-center-re-releases-landmark-study-leading-creation/) and Reading Rainbow also inform it. Warm, curious, developmentally appropriate educational and creative stories; accessible pacing, clear boundaries, no sexualized marketing, manipulative urgency, age-restricted products, behavioral advertising or targeted collection of children's data. Family-friendly does not mean eliminating difficult subjects: introduce them responsibly with contextual guidance and a suitable alternative.
- **Grown & sexy:** intentional adult-facing sophistication, relationships, music, night-life, cultural conversation and emotional complexity; tasteful, consent-first presentation, clear adult-content notices, no placement beside family programming or automatic recommendation across age-appropriate boundaries. "Grown & sexy" is an editorial voice, not automatic sexualized content, nor consent to explicit material or promotion of age-restricted products.
- **Niche:** genre- and community-specific programming (battle rap, alternative music, gaming, science, archival culture and creative craft). Respect the actual community's language, aesthetic, safety and expertise; do not reduce cultural identity to stereotypes. Niche is not an age rating: apply appropriate audience classification, content notices and access boundaries separately. Crossovers are deliberate and contextual, not algorithmic defaults.

**Useful intermissions rather than indiscriminate ads.** Occasional short, original, skippable station IDs, house spots or public-service recommendations can use humor and taste to draw attention to a useful resource, e.g. a library, archival collection, accessible controller or official artist destination. Real sponsorship and affiliate content must be authorized in writing, clearly disclosed, and never implied by a fictional spot or unpaid editorial recommendation. Label fictional sponsors as fictional and unpaid recommendations as unpaid/no affiliation. Preserve audience fit, editorial independence, credit, privacy, captions/transcript and accessible controls. No behavioral profiling, tracking by default, bought positive reviews, coercive call to action, unapproved assets or ad auction. Use approved brand assets and never interrupt required learning/gameplay for an advertisement.

**Distribution and handoff:** RSS is an opt-in way to discover updates, link to owned or authorized sources and distribute original content. Do not automatically republish feed items, embed third-party ads, sign up for services or open sponsorship inventory without scoped review. [PeerTube v9](https://www.joinpeertube.org/news/release-9.0) documents creator-controlled recommendation preferences and commercial-content/AI labels; those are evaluation criteria, not proof that another platform offers universal control. Maintain canonical source, credits, permitted use, audience classification, human review, accessibility and a handoff to other team members. Creative direction and underlying rights remain with their owners; operational responsibility may rotate under separately agreed terms.


## Artist attribution, educational demonstrations and likeness consent — owner direction, 27 December 2026

Apply this to Johnson, PIXIE, Ren’s rhythm-learning demonstrations, Play It Forward, Story Lab, Mayhem and every other ecosystem reference to an artist's creative work. It is a shared editorial and rights review requirement, not a retroactive license or a waiver of any owning project's existing hold.

- **Credit the source, not a presumed relationship.** Attribute Ren Gill (Ren) where his work or public teaching is referenced; identify the actual credited photographer, illustrator, musician, producer, filmmaker, publisher or other rights holder when known. Link the official item, creator/channel, title and source date; retain specific access/permission evidence and mark unknown ownership as unresolved. No claim of an artist's endorsement, personal instruction, partnership or private access.
- **Rights reserved by the appropriate holders.** Third-party images, likenesses, recordings, compositions, lyrics, videos, trademarks and other materials remain with their respective rightsholders. Do not claim Ren owns a photograph simply because he appears in it; preserve distinct creator credits. Use the original supplied reference unchanged where authorized for that purpose; prefer ordinary official links and original exercises. The presence of a reference is not a license.
- **Separate educational use from commerce.** Clearly identify independent noncommercial educational/demonstration or commentary use and the reason for any limited excerpt; evaluate applicable law, permissions and context item by item. Fair use is not automatic merely because a demonstration is educational or free. Do not fetch, mirror, extract, reconstruct or redistribute protected music or restricted training material; refer learners to the creator’s authorized public or membership resource. Obtain documented permission and other required clearances before any third-party imagery, sound, voice, adaptation or endorsement is used in a paid product, advertising, packaging, paid review materials or commercial distribution. See the [U.S. Copyright Office fair-use index](https://www.copyright.gov/fair-use/) and [IP and rights matrix](IP_AND_RIGHTS_MATRIX.md).
- **Consent is distinct from copyright.** A real person's image or performance does not by itself authorize impersonation, voice cloning, intimate synthetic depictions, fabricated endorsements, surveillance, harassment or AI training. Keep fictional portrayals clearly labeled and separate from real people. No unapproved source sharing or face/voice transformation. Preserve private evidence, report verified misuse through applicable platform/legal processes, and seek qualified review for individual cases. Do not republish abuse, make unsupported accusations or seek retaliation. Legitimate criticism, reporting, parody and other lawful uses are not prohibited by this notice.
- Before release, record the work, credit, specific use, link, rights holder (or unknown), evidence, review status and any sharing/monetization hold. Keep attribution and disclosures visible alongside applicable references and assets, not buried in generic terms. A rights record is neither legal clearance nor a claim of verified ownership; repeat review when the intended use changes.

This policy does not authorize changes to existing source material, media release, payment activation, legal notices, third-party outreach or production deployment.
