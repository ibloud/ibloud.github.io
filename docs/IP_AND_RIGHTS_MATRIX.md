# IP and Rights Matrix

## Purpose

This matrix helps collaborators distinguish original IP, transformative work, inspiration, licensed material, public-domain material, and unresolved rights. It is an operational record, not legal advice.

| Material | Working classification | Permitted public use | Required next action |
|---|---|---|---|
| *The Legend of Lady Violet*, Lady Violet, Sebastian, and documented original story expression | Claimed original work by Dominique Devereaux, subject to source verification and collaborator review | Describe and archive original materials under the chosen project license | Inventory source artifacts; document any co-author or commissioned contributions |
| *The RIM* and original Urban Alien Adventures materials | Claimed original work, subject to source verification | Describe the method and publish cleared original artifacts | Inventory sources, embedded media, contributors, and dates |
| *Battle the Beast* | Unofficial transformative fan work connected to *The Magicians* | Historical commentary, scholarship, and noncommercial prototype subject to applicable law and platform terms | Keep franchise material segregated; obtain legal review before commercial use |
| *Violet's Revenge* | Original project with separately identified third-party musical references | Use original code, lore, and cleared assets under repository licenses | Clear any proposed music, likeness, recording, or composition separately |
| *Veiled Dominion* | Original game system and narrative project; published licensing conflict remains unresolved | Inspect original work; no new commercial or redistribution clearance inferred from the conflicting notices | Maintain canon, asset attribution and contributor records; resolve [the disclosed conflict](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/main/docs/LICENSING_REVIEW.md) with qualified review |
| PIXIE commentary | Original commentary with possible quotations, criticism, and public-domain analysis | Publish cleared original commentary with citations and limited quotations | Verify individual images, quotations, and archival claims |
| *The Nines* | Structural inspiration only | Identify as inspiration in commentary and research | Do not imply affiliation, endorsement, or adaptation rights |
| Third-party songs and recordings | Copyrighted third-party works unless documented otherwise | Titles and critical discussion may be referenced; recordings, lyrics, synchronization, and adaptation require analysis and often permission | Maintain a rights register and seek appropriate professional clearance |
| Pamela Colman Smith-related materials | Mixed historical, copyright, trademark, contract, and public-domain questions depending on item and jurisdiction | Use only item-by-item after provenance and rights review | Obtain qualified legal and archival review; do not generalize status across the estate or catalog |

## Public/private boundary

Do not publish Social Security, housing, medical, benefits, banking, tax, credential, private correspondence, or unsigned contract records in public repositories. Preserve those records privately with access controls.

## Status vocabulary

- **Verified provenance** — supported by an identified primary artifact.
- **Authorial interpretation** — the creator's present explanation of earlier work.
- **Structural inspiration** — an influence, not a rights claim.
- **Transformative fan work** — contains or responds to third-party fictional material.
- **Original project canon** — approved through the destination repository's authority process.
- **Unresolved** — requires evidence, permission, or professional review.

## Proposed 2027 licensing decisions — for owner and counsel review

This is an owner-requested planning record dated 1 January 2027. It is **not a license grant, replacement of a published license, commercial clearance certificate, or ownership determination**. Existing grants, file exceptions, third-party terms and contributor agreements continue to apply. Do not infer rights from public source visibility, a GitHub fork, a funded project, an MCP tool or a private review.

| Category / project | Current verified position | Proposed 2027 approach (not effective until scoped review) |
| --- | --- | --- |
| [Violet's Revenge](https://github.com/ibloud/violets-revenge/blob/main/LICENSE.md) | MIT software; original assets, lore, audio and characters have separate [CC BY-NC 4.0 terms](https://github.com/ibloud/violets-revenge/blob/main/LICENSE-ASSETS.md). | Preserve existing grants. Reuse eligible code with MIT copyright/license notice; distribute creative material only as permitted by its license, with attribution and change notice. Commercial adaptation of NC material requires a separate documented permission or applicable exception. Exclude material with unresolved provenance. |
| [Training](https://github.com/Loptr-Lab/training/blob/main/LICENSE.md) | MIT code/tests/config/examples; CC BY-NC-SA 4.0 original curriculum and creative content; marks reserved and third-party material separately governed. | Preserve the existing split. Teach reviewers how to make independent projects using eligible code and their own materials. Do not represent noncommercial/share-alike licensed curriculum as a commercial product license. |
| [Veiled Dominion](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/main/docs/LICENSING_REVIEW.md) | Public MIT/CC BY-NC-SA licensing map conflicts with earlier contributor guidance covering code and proprietary core narrative. | Prefer MIT for independently verified original engine code and public exercises, and CC BY-NC-SA for expressly released noncommercial creative content. Keep unreleased core IP, marks and separately licensed material outside any new grant. Confirm contributor authority and historical grants with counsel before reconciling actual license files or releasing derivatives. |
| [PIXIE Creator OS](https://github.com/ibloud/pixie-creator-os) | Public pre-alpha and documented contribution path; no general root license found in current source tree. The bundled Ink runtime has its own license. | Public inspection and testing are not blanket permission for commercial redistribution. Audit original modules and contributor ownership; consider a future explicitly listed MIT software scope, with original curriculum, media, brands and third-party components separately classified. No new grant is made by this record. |
| Original narrative, distinct characters, original films, audio, rigs, assets and physical product designs | A project-specific release, contributor/commission agreement or existing license may apply. Original authorship and clearance remain item-specific. | Keep unreleased IP private or expressly reserved. Offer optional learning/community adaptations only under an identified existing or later approved grant. Use separate written commercial-use or client-delivery agreements for assets, products and bespoke services. Do not retroactively remove freedoms under earlier effective grants. |
| Epic Games, Unreal Engine, legacy Paragon and Fab content | Third-party material governed by acquisition-specific terms; not Loptr Lab IP. See [original-content transition](https://github.com/ibloud/Paragon-Reborn/blob/main/docs/ORIGINAL_CONTENT_RIGHTS.md). | Keep Epic material separate from general studio licenses, including source packages, samples, generated-content inputs and branding, and out of independent production releases unless the precise permitted use is verified. Prefer original assets and neutral placeholders. No action purports to change Epic's terms. |

### Reusable studio model

A learner can inspect a public example, follow a permitted code license, use original work, and build an independently branded playable sample. Keep a materials ledger (file, version, creator, source, license, permitted uses, modifications, contributor authority, intended distribution and evidence). Check third-party copyright, trademarks, likeness, performance, audio composition/recording and platform terms independently. A repository with uncertain or absent licensing is a study reference, not a reusable commercial component; a GitHub fork alone does not authorize redistribution or derivatives beyond the applicable terms.

Payment for a service buys the agreed work or access, not an automatic share of a creator's separate future income. State custom-production scope, hours/rate or fixed price, credit, editable deliverables and exact ownership or usage rights in a written agreement. Never infer a copyright assignment, royalties, publicity rights, membership or endorsement. A patron or playtester receives no unstated rights in another person's IP. Retain applicable existing grants and do not use a later restriction to revoke them.

### Decision and implementation gates

1. Owner chooses intended prospective grants for verified original reusable code, learning material, creator portfolios, core narrative and client products; preserve separate third-party terms.
2. Build a private file-level chain-of-title and contributor inventory, including historical commits, dated grants and any commission/transfer/license agreement. Never publish private contracts or receipts.
3. Where authority, earlier license scope or release context conflicts, obtain scoped independent IP review before changing grant text. Review actual Epic/Fab acquisition records and distribution target, not generic marketplace descriptions.
4. Only after the specific decision and rights evidence are established, update the owning repositories' license map, notices, contributor guidance and asset attribution together. Test the link and packaging boundaries on a review branch; merge/release requires separate approval.

Primary guidance reviewed: [GitHub licensing and unlicensed public repositories](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository), [MIT license text](https://opensource.org/license/mit), [Creative Commons FAQ](https://creativecommons.org/faq/), [Creative Commons irrevocability and ownership](https://creativecommons.org/cc-license-your-work/), [Epic Content License Agreement](https://www.unrealengine.com/eula/content), [Fab EULA](https://www.fab.com/eula). This is an operational proposal, not legal advice.
