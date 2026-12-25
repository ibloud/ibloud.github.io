# The Diary of Death's Daughter — Rose Realm
## Environment, terrain and manga production handoff
**Version:** 2026-12-25 • Owner-approved visual concept development • Not a finalized map or a new chapter.
**Creative authority:** Dominique Devereaux / I. B. Loud. Original lore and visual reference boards approved by the owner for this development record on 25 December 2026; geometric, implementation and publication decisions remain separate.

### Canon lock
An ancient rose once grew from the side of a mountain and has become part of the mountain on that particular face. A cliff on this face holds the gate into the bud, representing the fragility of life at the precipice of death. This is Death's Daughter's realm; the sword guards it. Keep the geological rose and a distinct fragile bud behind the gate. The existing Eden East Gate and Tree of Life are a strong visual continuity reference, **not** confirmed to be the same physical place. Do not change the five established chapters or the outcome of the guarded path.

[Existing manga and sword artwork](https://ibloud.github.io/ecosystem/projects/deaths-daughter/#manuscript) · [Approved character guidance](https://github.com/ibloud/ibloud.github.io/blob/main/ecosystem/projects/deaths-daughter/AGENTS.md)

### Approved development references and provenance (25 December 2026)
Use these exact repository copies as the source of truth for this handoff. Images are preserved byte-for-byte from the approved concept sheets; the editable SVG and matching PNG are two representations of one schematic. No original manga panel or previous artwork is overwritten. AI-assisted image output is a visual development reference, not a claim of finalized game geometry, canonical geography, or ownership/clearance of any third-party IP. Creative direction by Dominique Devereaux / I. B. Loud; the environment and manga imagery are original AI-assisted concept illustrations and the terrain schematic is original technical artwork. See the [portfolio rights matrix](../../../docs/IP_AND_RIGHTS_MATRIX.md) and repository licensing records; no new license or commercial rights determination is made here.

| Artifact | Purpose | Source size |
|---|---|---:|
| [Rose mountain environment sheet](../../../assets/rose-realm-mountain-environment-sheet.png) | Fused rose geology, cliff gate, bud, threshold and detail studies | 1536 × 1024 PNG |
| [Gravity Pit concept sheet](../../../assets/rose-realm-gravity-pit-concept-sheet.png) | Proposed optional urban court, cultural memory panels and original retaining structure studies | 1536 × 1024 PNG |
| [Terrain map](../../../assets/rose-realm-terrain-map.png) / [editable SVG](../../../assets/rose-realm-terrain-map.svg) | 160 × 240 m test-area schematic, H0–H3 elevation route, occlusion and backdrop | 1600 × 1100 PNG / SVG |
| [Eight-cell manga storyboard](../../../assets/rose-realm-manga-storyboard.png) | Candidate location study for Chapters IV–V, not an inserted chapter or final panel sequence | 1536 × 1024 PNG |

The author-held production archive and application projects remain private unless separately shared. This public repository copy does not reveal their access links, IDs, or unpublished records. Veiled Dominion and Paragon-Reborn remain linked implementation/reference authorities, not owners of these lore images. No binary asset duplication across repositories is required.

### What the old map supports
The existing Boards of War describes standard 8×8, duel 8×4 and a Cruciform 14×14 layout (148 active squares, central 8×8 arena). Earlier Fog drafts discuss a ridge/peak with lower deployment arms. This **is a structural match**, not proof the rose mountain or Gravity Pit already exists on that map. Historical owner-held board and fog design records remain private; compare public sources: [DUET experimental fog](https://duet.loptrlab.com/break/community-host-kit.html#fog) · [Canon and continuity](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/main/docs/CANON_AND_CONTINUITY.md).

Enough for a **terrain graybox**. No approved geographic coordinates, scale, final movement rules, playable gate conditions or four-player Fog rules yet. DUET's experimental elevation bands 0–3, high ground/terrain occlusion, visible / stale / unexplored states can inform a local prototype but do not silently become Veiled Dominion canon.

### Proposed graybox layout (dimensions only for testing)
Map mockup is 160 × 240 metres, north +Y, east +X, up +Z. Unreal uses centimetres (multiply metre coordinates by 100); verify Intangible coordinate axes and scale in the existing project before placement. This is an original concept template, not extracted legacy map geometry.
    
| Zone ID | Proposed center (m) | Elevation | Place / view |
|---|---:|---|---|
| RM-H0 | 40, 35, 0 | H0 | Gravity Pit (working name): open optional lower courtyard and cultural memory stop. View distant mountaintop only. |
| RM-H1 | 82, 78, 4 | H1 | Wide approach terrace and rest point, routes branch/rejoin. |
| RM-H2 | 45, 135, 8 | H2 | Switchback approach; solid tall basalt rib screens gate. |
| RM-H3 | 100, 190, 12 | H3 | Safe overlook and gate platform; gate, guard sword and cliff edge readable. |
| RM-BUD | 126, 205, 12 | H3 interior | Enclosed bud chamber beyond gate, occluded; do not show contents to a player until revealed by approved story rule. |
| RM-CLIFF | 128, 195, 30 | Background | Nontraversable rose-bearing face and rock petal crown; visual height, not an added gameplay elevation. |

H0 is optional. Prototype route H0→H1→H2→H3; alternative approach paths stay within the same discovery state. No jumping or unsafe shortcut required. Build ramps/switchbacks, safe ledges, handrails or clear edge buffers where appropriate; lengths, grades and actual clearances require review. No new combat, access conditions, or live-player tracking. Place a large scale proxy as an agreed adult-height reference (1.75m) before adjusting terrain.

### Fog / exploration tests
- H0: only distant skyline, nearby courtyard; gate and chamber data are **unexplored**. A decorative haze must never disclose hidden markers.
- H1: route and visible terrace, no bud content. Leaving H0 marks known static terrain **stale** without live updates.
- H2: rock rib blocks line-of-sight around the turn, independently of cinematic fog; higher viewpoint can reveal more terrain only where LOS permits.
- H3: gate is visible; chamber remains occluded. Gate is a threshold, not permission to enter until story design is approved.
- Return: known locations may be static stale; hidden changing entities do not update until reobserved. Save knowledge per player, not shared by default.
- Use consistent access in 3D, optional 2D/top-down map, keyboard/touch, and text/VoiceOver representation. Include semantic labels, non-color status symbols, readout of elevation and route, and reduced-motion settings. Do not expose hidden coordinates, hidden entities or path hints via labels or ARIA. Physical iPad/VoiceOver evaluation is a later tester action. No live game implementation is claimed.

### Asset inventory and acceptance (original first)
| ID | Visual reference and geometry | Build |
|---|---|---|
| RM-A01 | Mountain silhouette, stratified charcoal basalt and mineral petal ribs | Landscape heightfield + original modular static meshes |
| RM-A02 | Fused root/vein stone relief | Decals/material details; preserve geological continuity |
| RM-A03 | Sheer cliff and ledge, rose face folds/overhang | Separate static meshes with correct collision; safe platform |
| RM-A04 | Pale arch columns, ironwork, concentric rig; match approved existing setting art | Original arch / columns / gate-half static meshes; test camera |
| RM-A05 | Existing suspended flaming sword guard | Reference-only shape and FX study; noncombat landmark, no weapon mechanics |
| RM-A06 | Enclosed bud chamber | Original layered petal volume mesh, hidden until authorized; no spoilers |
| RM-A07 | Terrace steps, retaining wall, ramp and rest props | Modular segments with accessible bypass and collision |
| RM-A08 | Atmospheric haze, ivory/gold light, restrained crimson mineral seams | Separate cosmetic effects from gameplay visibility; reduced motion alternate |
| GP-A01–05 | Original Gravity Pit low amphitheatre, mural-ready wall, archive/memory panels, retaining ribs, railings | Optional proposal, unique original symbols and cultural consultation; not placed in existing world yet |

**Approved reference artwork** (preserve originals): [Eden sword reference](https://ibloud.github.io/assets/eden-sword-reference.jpg), [Manga proof](https://ibloud.github.io/assets/deaths-daughter-manga-proof.jpg), [Rebirth character sheet](https://ibloud.github.io/assets/rebirth-character-sheet.jpg). Source eyes are obsolete; if depicting her face, anatomical left crimson/red, right gold. Do not use an old source color as new canon. Preserve dark skin, textured locs, wing silhouette, separate halo, robes, flame and serpent where present. Environment sheets 01 and 02 are owner-approved original AI-assisted development references, not cleared external asset files or exact 3D geometry.

### Intangible vs. Unreal source decisions
Intangible: operate in the existing project only after confirming its open scene; import sheets as visual references, block out low courtyard/terraces, cliff and gate with primitive proxy meshes; add a cutaway representation for production review and a separate unseen bud volume. Compose the manga cameras from the visual plan. Test composition with original canon references, not third-party franchise assets. No scene has been edited yet.

Unreal: create original grayscale 16-bit heightmap covering macro terrain, use [Landscape heightmap import](https://dev.epicgames.com/documentation/en-us/unreal-engine/importing-and-exporting-landscape-heightmaps-in-unreal-engine) for raised ground; static meshes for overhangs/gate aperture/bud and actual ramps/terraces; separate visual FX from player knowledge state. [World Partition Data Layers](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-data-layers-in-unreal-engine) are optional streaming/production layers, not fog authorization. Verify asset origin/terms, scale, collision, UV/material compatibility, engine version and performance; no UE project has been built or imported.

Paragon: [Epic's Agora & Monolith Environment pack](https://www.fab.com/listings/6f401fb5-88b5-41b4-bf1b-62321414e1f0) has 500+ set pieces, props and FX and a sample map. Potential reuse: generic stonework, arena structures, foliage, environmental effects. No specific cliff, rose or door mesh verified; inspect actual asset names/entitlements and UE5 compatibility before import. [Paragon-Reborn asset notes](https://github.com/ibloud/Paragon-Reborn/blob/main/docs/PARAGON_ASSET_NOTES.md) specify original/generic placeholders for next proof; [original-content rights](https://github.com/ibloud/Paragon-Reborn/blob/main/docs/ORIGINAL_CONTENT_RIGHTS.md), [Fab acquisition guidance](https://dev.epicgames.com/documentation/fab/purchasing-and-downloading-assets-in-fab). Optional third-party imports remain a later review gate. No Epic binaries in the public repo, no Paragon branding or reuse in Intangible/model prompts. No assets purchased/downloaded or licenses claimed.

### Eight manga cells: Rose Realm Location Study
Placement: development extension around Chapter IV “The Flaming Sword” and Chapter V “Journey of the Flame”; preserve all existing 16 images and screenplay. Gate may rhyme visually with Eden but geography is an open question. No new ending, crossing, dialogue or moral verdict authorized.

| Cell | Camera / action | Production note |
|---|---|---|
| RM01 | Macro: a fragile rose at a stone fissure. | Symbolic memory, not confirmed literal flashback. |
| RM02 | Pull out along roots that become mineral strata. | One continuous form; rose and mountain are physically one. |
| RM03 | Wide escarpment and fog, recessed gate. | Reveal only what viewpoint sees. |
| RM04 | Monumental low angle: rose-shaped rock face, tiny ledge and traveler. | Juxtapose monumental rock and vulnerable life. |
| RM05 | Over the shoulder of Rebirth facing threshold from a safe platform. | Her dark wings/locs/robes remain the original character. |
| RM06 | Insert: still suspended flaming sword and guard rings. | Existing landmark, no combat. |
| RM07 | Quiet profile / open palm, recognition. | Preserve character and eye color if visible, no implied entitlement. |
| RM08 | Panoramic gate, blade, protected bud and abyss; question remains. | No crossing and no resolved answer. |

Manga art direction: charcoal/ink crosshatching, parchment, subtly oxidized crimson mineral and warm brass. Strong negative space and clear panel gutters. Maintain the contrast between monumental landscape and the vulnerable bud. Use the existing 3:4 manga format for each page, not the asset boards' landscape format. The owner approved this storyboard as a development reference; individual final production cells are not locked art.

### Urban cultural research, not copied IP
The reference for resilience through concrete is [Tupac Shakur's 1999 poetry collection](https://www.simonandschuster.com/books/The-Rose-That-Grew-From-Concrete/Tupac-Shakur/9780671028442). [Kendrick Lamar and SZA's “luther” discussion](https://www.wbur.org/npr/nx-s1-5364619/with-luther-kendrick-lamar-stakes-his-claim-great-hip-hop-ballad-singer) also connects flowers and concrete. [Kendrick's “i” official video](https://www.youtube.com/watch?v=8aShfolR6w8) offers a separate community/dance reference. Wu-Tang's actual title is [“Gravel Pit”](https://music.apple.com/us/song/457508096); Gravity Pit is our proposed working title/creative interpretation, not a confirmed existing location. Links are research pointers; no protected recordings, lyrics, footage, logos or franchise designs imported.

Ground the Afro-futurist direction in research rather than a generic imaginary Africa: [Smithsonian Afrofuturism](https://nmaahc.si.edu/explore/exhibitions/afrofuturism), [Second Great Migration](https://nmaahc.si.edu/explore/stories/second-great-migration), [Smithsonian Blues Storytelling](https://folkways.si.edu/lesson/i-got-something-to-say/blues-lyrics-and-storytelling), [LOC Citizen DJ](https://citizen-dj.labs.loc.gov/about/), [LOC African American Song](https://www.loc.gov/collections/songs-of-america/articles-and-essays/musical-styles/ethnic/african-american-song/), [Zora Neale Hurston folklore archive](https://blogs.loc.gov/catbird/2014/02/listen-zora-neale-hurston-performs-folk-poetry-and-song-from-her-native-florida/). These evidence specific living traditions spanning forced displacement, migration, war-era movement, oral transmission, dance, and music; they do not establish a single suppressed mythology or shared origin of all ethnic forms. Engage cultural collaborators for specific motifs. Gravity Pit might become a gathering, archive, performance and oral-memory district with original mural panels, not a copy of Wakanda or a Wu-Tang music video.

**Next design approval:** Confirm the relationship (if any) between rose threshold and Eden East Gate, the working urban district name, and rough terrain adjacency. Then build the original graybox in Intangible and UE, validate camera lines plus visibility/accessibility before locking geometry or storyboard.
