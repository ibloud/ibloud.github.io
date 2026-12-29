# AT Protocol: Ecosystem Interoperability Review

**Status:** Gap-filling architecture proposal for human comment and review.  
**Date:** 2026-09-29  
**Authority:** Supplements [the ecosystem map](ECOSYSTEM_ARCHITECTURE.md); destination repositories retain implementation and canon authority.

This note makes missing boundaries explicit in the existing ecosystem. It creates no implementation commitment, release requirement, hosting service, or claim that an integration is already working. PIXIE can steward an experience while a person retains a portable identity and public records outside PIXIE.

## Where this fits

| Existing ecosystem surface | Gap this proposal addresses | Proposed boundary |
|---|---|---|
| PIXIE publishing, device stewardship, and Creator OS | Distinguish commentary, private application state, and portable public records | Publishing remains commentary; stewardship may consume selected public records. Release 1 gains no AT dependency |
| Made Sick | Explain voluntary public discovery and resource attribution | Opt-in directory/resource references; confidential support and health information stay private |
| Germ Network | Explain the external messaging relationship | Germ is an independently operated encrypted messaging service with AT identity integration, not a Loptr-owned app or PDS |
| DUET / Veiled Dominion | Separate identity and published artifacts from game authority | Optional future public identity, achievements, attribution, or lore references; core gameplay remains independent |
| Loptr Lab / Urban Alien Adventures | Connect distributed discovery with ownership and provenance | Public artifact references may be portable; repository rights and canon processes remain authoritative |

A **Loptr-hosted PDS** is a distinct future feasibility proposal. Calling it a “Germ PDS” would imply ownership or partnership that has not been established. Any proposed Germ integration must respect its documented capabilities and receive separate review; we do not assume a messaging API, message export, or PIXIE access to private chats.

## Component responsibilities

| Component | Technical role | Proposed ecosystem use |
|---|---|---|
| Existing AT identity and PDS provider | Identity/account management and signed repository hosting | First candidate for a later, scoped portability test |
| AT OAuth | Application authentication and authorization | Explicit user authorization; review permissions before selecting any SDK or scope |
| Lexicon | Schema for records and APIs | Prefer a compatible existing schema; create a versioned custom schema only for a demonstrated gap |
| Tap | Repository backfill, verification, filtering, and live synchronization | Later bounded experiment using an explicit DID/collection allowlist |
| Loptr index | Application interpretation of selected records | Derived discovery view, not canonical user data or automatic PIXIE memory |
| Self-hosted PDS | Account/repository hosting with operational responsibilities | Later feasibility review, initially isolated test accounts |
| Relay | Forward repository events across the network | No present requirement to operate one; use existing infrastructure |
| AppView | Application-specific aggregation and presentation | Reconsider only when measured product requirements justify it |

Tap is a synchronization tool; building a derived index still creates application responsibilities. “No full AppView deployment” does not mean that indexing, moderation, deletion, or operating costs disappear. Public repository signatures establish protocol integrity, not truth, authorship rights, consent, or human qualification.

## Data placement before schema design

| Record candidate | Default placement | Review needed |
|---|---|---|
| Public creator metadata, artifact links, provenance references, resource listings | Candidate public portable record | Purpose, rights, compatible schema, and explicit publication choice |
| Public achievements or lore contributions | Candidate only | Voluntary publication; no private telemetry; destination canon approval |
| Participation and playtest evidence | Private by default | Publish only a separately chosen minimal public artifact; avoid exposing health/community affiliation |
| Consent receipts and human-review evidence | Access-controlled governance storage | Do not publish identity-linked consent trails merely for portability |
| Private conversations, therapy/health material, benefits/financial records, credentials, sensitive relationships | Private storage appropriate to the service | Excluded from public repositories and Tap ingestion |
| Device-local story state, reminders, recovery data, unpublished drafts | Local/private by default | Export and recovery remain local product concerns |

A PDS can also support service-private state; this proposal concerns **public synchronized repository records**, not a promise that everything stored by a PDS is public or that it provides private health storage.

Self-hosting does not make public repository records confidential. Consent to use PIXIE or Made Sick does not authorize publication. Authentication does not imply permission to access Germ conversations.

Updates/deletions must propagate to Loptr-controlled indexes and caches under a documented policy. Withdrawal can stop our ingestion and remove our derived copies; it cannot guarantee erasure of independently retained public copies. Publication explanations and review evidence must state that limit.

## Review progression, not a build schedule

| Stage | Gap to resolve | Evidence needed before a separate implementation decision |
|---|---|---|
| 0 — Current documentation review | Shared boundaries and ownership | Human comments on this note, data classification, candidate record purpose, and unresolved risks |
| 1 — Existing-account feasibility | Minimal authorization and portable record | One chosen schema; sign-in/revocation; read/write/update/delete; accessible user-controlled publication; failure handling |
| 2 — Bounded Tap feasibility | Selected discovery without uncontrolled collection | Allowlist; backfill/live ordering; delete and account-status handling; retention; cost ceiling; outage/recovery; no automatic memory |
| 3 — Interoperability pilot | Independence from a single client | A second compatible consumer; departure/revocation; no proprietary dependence for reading the chosen public record |
| 4 — PDS feasibility | Identity hosting and operator exit | Migration, recovery, administrator handoff, costs, shutdown plan, and human governance review |
| 5 — Application infrastructure decision | Whether a dedicated AppView is justified | Actual query, scale, moderation, reliability, and staffing requirements |

No stage is passed by this document. The current action is Stage 0 only. No implementation issue or deployment is requested.

## Portability and operating evidence

Before proposing a hosted PDS for another person, document an exit test that preserves the DID and chosen records after moving between independently operated PDSes. Check records, referenced blobs, handle/domain resolution, authorization behavior, and the derived index. Test migration separately from backups and restoration; a repository export alone is not proof of a complete account migration or identity recovery.

Assign responsibility for signing/rotation keys, recovery access, DNS/domain renewal, security updates, backups, abuse reports, account lifecycle, and service shutdown. Record operating costs and administrator unavailability procedures. Use separate PDS/application domains if both are eventually operated.

Before public community discovery, define reporting, blocking, labeling where applicable, impersonation/harassment response, appeals, and accountable human decisions. External service moderation and Loptr index moderation are different responsibilities.

## Human governance gate: LOCKED

The existing gate remains locked until a **proper, qualified second human administrator has actually been added to the relevant repository**. A discussion participant, Discord DM, GitHub profile, AI-generated recommendation, unaccepted invitation, or comment on this draft does not satisfy that condition.

Qualification must be reviewed by the responsible human against the repository's applicable governance policy, with evidence of account continuity, relevant review contributions, acceptance of the role, appropriate repository access, and ability to challenge decisions and participate in handoff/recovery. A profile is supporting evidence, not sufficient proof of suitability.

Record qualification, accepted access, responsibilities, and the gate decision in the appropriate governance record without publishing private discussion evidence. This note neither grants access nor declares qualification. Meeting the second-admin condition is necessary; it does not automatically approve PDS operations or advance every stage.

## Questions for human comment

1. Which existing object needs portability, and what second application would use it?
2. Which existing Lexicon already covers it? What precise gap warrants a custom one?
3. Which data or inferred affiliations must never be published?
4. Is Tap justified for that use case, or would direct selected reads be sufficient?
5. What does withdrawal remove from our systems, and how will we explain retained public copies?
6. Which migration/recovery failure would prevent a PDS pilot from advancing?
7. Who owns moderation, costs, incident response, and operator handoff?
8. Is any dependency or ownership claim still ambiguous?

Comment on the documentation pull request with the section, proposed correction, reason, and supporting evidence. Comments inform a human decision; silence and automated checks are not approval.

## Sources and proposal boundaries

Technical references checked 2026-09-29:

- [AT Protocol self-hosting](https://atproto.com/guides/self-hosting): PDS, Tap, Relay, AppView, and separate deployment domains.
- [The AT stack](https://atproto.com/guides/the-at-stack): account responsibilities, synchronization, Tap filtering, and migration.
- [AT authentication](https://atproto.com/guides/auth): OAuth guidance.
- [Germ's usage documentation](https://www.germnetwork.com/using-germ-dm): external encrypted messaging and AT identity integration.

The ecosystem placement, data exclusions, staged evidence, and governance conditions above are **Loptr review proposals and existing user constraints**, not requirements imposed by AT Protocol or Germ.

**AI assistance:** This draft was structured and edited with AI assistance from Dominique's instructions and the cited technical references. Qualified human review is pending.


## 26 December 2026 — incremental in-house infrastructure and media portability

Owner direction: grow toward durable, replaceable in-house infrastructure at the lowest practical entry cost so people can continue playing, learning and publishing without a mandatory purchase, wallet, new identity or dependence on one gatekeeper. This is a **proposed update to the staged migration roadmap**; the governance gate above remains LOCKED, no production account migration or new host is authorized, and existing services remain unchanged.

| Layer | Start with what already works | Independence milestone / promotion gate |
|---|---|---|
| Public web and discovery | Existing canonical GitHub Pages/project sites, RSS, ATmosphere/Bluesky discovery | Retain versioned source, portable HTML/text and RSS; a second reader can use the same content without the original social platform. Never replace the authoritative source with a feed. |
| Identity and public player records | Existing users' PDSes and optional OAuth; guest/local play remains available | With a studio-controlled disposable test account and explicit permission: minimal sanitized record write/readback, export (CAR and referenced blobs/preferences), revoke/delete and recover; verify second independent client. Test DID/handle preservation, rotation-key security, backup and restored account and linked records independently before any real migration. |
| Media and distribution | Existing authorized material on project sites; one optional low-cost PeerTube channel after instance policy/rights/access review; ATproto discovery is separate | PeerTube uses ActivityPub rather than AT Protocol. Retain original rights-cleared source files, metadata, captions/transcripts and checksums in separately controlled storage. Verify user-level export/re-import and watch links; do not assume channel subscriptions/comments migrate between third-party hosts. A branded managed instance or self-hosted PeerTube becomes an option only if actual workload, audience and budget support it. [Server-level migration](https://docs.joinpeertube.org/maintain/migration) assumes control of both hosts, database, storage and DNS. |
| Game authority and live state | Local deterministic browser play; existing authorised Railway test service remains a distinct memory demo | [DUET architecture](https://github.com/Loptr-Lab/duet-solo-hackathon/blob/main/docs/LONG_TERM_ARCHITECTURE.md) owns the runtime plan. Prove real two-client match, reconnect, persistence and recovery/restore; test portable container and operational-storage adapter before switching. Never put authoritative live moves or confidential telemetry on a public PDS. Keep one room authority through cutover; local/offline fallback must still work. |
| Operations / in-house capacity | Existing repositories, issue trackers, CI, documented exports, existing hosting and paid support only where approved | Qualify a second human administrator under the locked governance gate; record access, security/patch responsibility, backup keys held outside the service, restore/edit runbook, incident and shutdown/exit plan. Test handoff and recovery; document real workload and total cost. Separate media and game/identity services so an outage or resource spike cannot take all of them down. |

**Sequencing:** Q1 baseline: local playtest, current host limitations and costs, four rights-cleared media candidates, caption/accessibility and link checks. Leave the PeerTube account as a conditional pilot; no uploads until instance rules permit the actual content. Under existing Stage 1–3 review, use isolated studio test fixtures to prove PDS records and interoperability without migrating a production identity. Later managed services should use explicit data export, documented APIs, backups, independent recovery and replacement contracts; only then evaluate self-hosted PDS or media. Do not add Tap, Relay, AppView, a new game backend, streaming or a common database simply to appear independent.

**Cost gate:** compare paid hosting, storage/transcode/bandwidth, DNS, security, backups, moderation, energy, maintenance/paid operator hours, accessibility and restore effort per completed task. Cost of an existing managed service is not zero just because an account is free. Preserve the zero-cost guest entry path. A suggested low-cost video benchmark is the [advertised managed PeerTube entry plan](https://fedihost.co/pricing), not a verified quotation or purchased service. Avoid private data collection, tracking or ad auctions as a default financing strategy; a later rights-cleared direct sponsorship is separately approved and disclosed.

Primary references checked 26 December 2026: [AT Protocol account migration](https://atproto.com/guides/account-migration), [account recovery](https://atproto.com/guides/account-recovery), [self-hosting](https://atproto.com/guides/self-hosting), [production hardening](https://atproto.com/guides/going-to-production), [PeerTube architecture](https://docs.joinpeertube.org/contribute/architecture), [PeerTube object storage](https://docs.joinpeertube.org/maintain/remote-storage). These establish technical responsibilities, not readiness, costs or deployment. Any true PDS identity/key rotation, DNS, production migration, paid or external account operation, or infrastructure change remains a separate explicitly authorized decision with tested rollback/recovery.


### Personal network is the home of private data

The ultimate target is a local-first personal data boundary: a person's own devices or personally controlled network (for example encrypted local storage and backups) are the default location for private source files, drafts, memories, personal documents, health/benefits information and recovery material. The studio's game or media network never becomes a compulsory central collection of participants' private information. The PDS is a distinct hosting and portability layer; public AT repositories are replicated by design, and a self-hosted PDS is not a guarantee of confidentiality. Where a future private protocol capability is proposed, independently verify encryption, authorization, revocation, backup/recovery and metadata exposure before enabling it.

Public assets and explicitly chosen sanitized records may leave the personal boundary; access-controlled collaboration copies require separately agreed purpose, minimum fields, expiry and removal procedures. No default mirroring of private folders or blanket sync, no direct public network exposure of private storage, no remote access without explicit authorization. Keep encrypted recovery copies separate from the primary device/network and test an actual offline restore, export/import and revocation on disposable fixtures before depending on them. Preserve a useful offline/local guest path when cloud services are unavailable. Review the lowest-cost alternative at each step with a documented operator and recovery handoff; no new hardware, cloud subscription, PDS migration or production change is approved by this direction.


### Home data center build path — lowest entry, then expand by evidence

This is a staged home-lab design, not a rack purchase, construction plan or public service commitment. Inventory and data protection come before hardware replacement; maintain accessible iPad-first operation and never repurpose a drive with an unverified sole copy.

| Stage | Build or test | Exit evidence |
|---|---|---|
| 0 · Inventory (no new spend) | List existing computers, storage capacity/health, available interfaces, router/switch, OS support, current source/archive locations and recurring hosted costs. Measure actual bytes, growth, internet upload/download, power, ventilation and physical access. Identify irreplaceable material and remove nothing. | Written asset/capacity and data-classification record, current cost baseline, target workload and recoverable source copies. |
| 1 · Personal archive (existing equipment first) | On a supported, encrypted computer or external disk, start with a small test folder; create separate personal/private, project workspace and approved-public export areas. Keep independent encrypted, offline backups and an additional protected copy offsite if practical; retain the encryption recovery material securely and separately. A disk mirror is not a backup. | Restore selected test files to a spare location, compare checksums, prove the iPad can read and save authorized files, confirm no private data is exposed publicly. |
| 2 · Local storage server/NAS | Reuse a suitable low-power machine if validated; a small dedicated NAS is a later option. Prefer wired Ethernet and authenticated local file sharing such as SMB, scoped users/folders, disk monitoring, updates, and a correctly sized UPS/graceful shutdown if needed. [Apple Files connects to a local file server](https://support.apple.com/en-euro/guide/ipad/ipad8139864c/ipados); [TrueNAS's hardware guide](https://www.truenas.com/docs/scale/25.10/gettingstarted/scalehardwareguide/index.html) documents a basic x86-64/8 GB RAM starting point plus SSD boot and appropriate data devices, not a promise that any existing computer is suitable. | Owner reads/writes a test file from iPad Files, checks large-file workflow and accessible recovery; simulate disk/availability failure using disposable data and confirm independent backup restore. No private LAN share reachable from the internet. |
| 3 · Separate compute/workstation | Choose supported hardware only for measured needs: local build/test, internal game server rehearsal, media preparation and optional GPU workstation later. Keep an isolated lab network and authorized user accounts, distinct from the private storage area. Version portable container configurations, dependencies and reproducible fixtures; secrets out of repos and backups shared with unauthorized people. [Docker Compose production guidance](https://docs.docker.com/compose/how-tos/production/) is a reference, not a chosen mandatory stack. | Rebuild one existing game or publishing workload from its reproducible source; play locally, test state restore, record CPU/RAM/storage and operator hours. A second authorized maintainer should be able to reconstruct a sanitized development service without access to private personal records. |
| 4 · Controlled integration | Keep public game/PDS/media endpoints on existing or approved managed hosts; export approved public assets from the local archive rather than mount it on a public server. If remote private access becomes necessary, evaluate independently reviewed authenticated encrypted access with least privilege; no direct SMB/admin port forwarding, no public home endpoint, guest LAN separated. [CISA home networking guidance](https://www.cisa.gov/sites/default/files/publications/HomeRouterSecurity2011.pdf) and [CISA backup guidance](https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf) inform the review. | Demonstrate offline guest path, offsite public delivery and recoverable local archive, test revocation and restoration, record operator handoff and both hosting/maintenance costs. |
| 5 · In-house promotion only when justified | After proven demand, compare managed vs self-hosted services including ISP terms/upload/CGNAT, power, cooling, device security, backups, uptime, moderation, failover and staff. Personal NAS stays isolated; services exposed to the public must run separately under a qualified operator and independently approved service boundary. Hosting at home is not necessary to own data. | One service at a time, rollback rehearsal, recovery target, signed responsibility, verified capacity/cost and governance approval. If any gate fails, keep the existing hosted service and the local master/recovery archive. |

No equipment is known to be fit until inventory. Use power cost = watts / 1000 × running hours × actual electricity tariff; compare one-time purchase/depreciation, replacement drives, backup media, UPS, bandwidth, paid maintenance and accessibility support against the current hosted bills. Do not buy a gaming PC, GPU, NAS, rack or a subscription just to start; a storage/archive role does not require a high-end graphics card. No real personal inventory, device identifiers, topology, address or credentials belong in this public document. Detailed asset and recovery inventory must remain privately controlled. No disk wipe, account migration, network configuration or procurement is authorized.

## 29 December 2026 — Teach portable, first-party house spots

**Stage 0 teaching template only.** A house spot is a small, clearly identified invitation to something useful from its own creator, not an ad auction or a participant directory entry. The canonical owned web page is the authoritative destination; the public AT record is a portable reference, not a new source of editorial, rights or policy authority. The audience may decline and still read, learn or play free as a guest. Use natural breaks; no forced autoplay, audience tracking, behavioral profiling, paid ranking, hidden sponsor, deceptive urgency or claim of conversions or policy effects. Ordinary connection data may still reach hosting/network providers. Respect local design, accessibility and character rules.

### One-page exercise: prepare a house spot for review

Copy this worksheet onto your own device. It is teaching and approval metadata, **not a new Lexicon, public JSON format or permission to publish**.

| Field | Fill in before review |
|---|---|
| Publisher | Public account DID (resolve the actual DID; never enter a password/key), public display name, owning project |
| Invitation | Short title; purpose and audience (broad context only, not a list or profile of people); one plain-language opt-in action |
| Destination | One verified canonical HTTPS URL owned by or explicitly authorized for the publisher |
| Attribution | Creator/owner, source and approved public credit text; distinguish inspiration from endorsement |
| Artwork (optional) | Approved media source; if uploaded later, real blob reference/CID and MIME/size; concise image alt text; remove sensitive embedded metadata. Keep the invitation usable without artwork. |
| Disclosure | “First-party house spot”; indicate fictional satire or AI-assisted artwork where applicable; no undisclosed commercial interest |
| Lifecycle | Publication/update date if already public; next review and intended removal/expiry date; record URI and actual CID after any separately authorized publication |
| Private approval | Who reviewed the exact destination, words, disclosure, media/rights, permitted record/collection and action? Keep the decision, dates and evidence in access-controlled storage; no broad or automatic publishing permission. |

**Example for practice, not a new live record:** `Publisher DID: [verify owning actor before approval]`; publisher: Loptr Lab; title: “Phuck says: don't buy the hype, break the build”; purpose: invite a curious adult audience to a free community play exercise; destination/only CTA: [Try DUET](https://duet.loptrlab.com/); original editorial context: [Phuck's Waldo-effect intermission](https://loptrlab.com/mayhem/press.html#the-waldo-effect), credited as Loptr Lab fictional satire, not an endorsement. Optional approved Phuck art: yellow cartoon presenter with red leather jacket and amber glasses; use alt text and native text action. Review on a specified date before any actual publication; date, actor DID and AT URI/CID remain blank until verified. The editorial source is a provenance reference, not a second promotional action. This example does not alter game rules or imply that DUET has an AT integration.

### How to make it portable, without publishing private data

1. Save the working worksheet, approvals, original rights-cleared media and backup on the creator's device or appropriate access-controlled storage. **Never** put private approval trails, contracts, private analytics, identity secrets, health/benefits/financial records or visitor profiles into public repositories. Distinguish device-local data from records synchronized publicly through a PDS.
2. Reuse an already-supported public `app.bsky.feed.post` for a short invitation, or `site.standard.document` for an actual web document's metadata (required site/title/publication date, optional path/description/update date; media only if supported). Map the worksheet into only legitimate existing fields and readable public text. Do not invent scheduling, private consent or targeting fields in records; keep review/remove dates and approvals private when the schema does not support them. Preserve useful native text and alt text in the reader even if a cover-image schema lacks a dedicated alt field; if the accessible/rights boundary cannot be maintained, publish text-only or stop.
3. Obtain explicit owner approval for the exact record and write before using any account. For this review start only with the existing Eurosky read-only candidate and [public interoperability test](PUBLIC_INTEROPERABILITY_TEST.md), resolving the DID to the current approved service and checking a known public record. No upload, record write, new PDS, SDK, custom schema, Tap deployment or new page is requested.
4. With a separately approved pilot, use only selected content from a reviewed DID/collection/record allowlist in our derived reader; verify a second independent reader can resolve the same DID, URI, CID and canonical destination. Never treat an arbitrary record, signature or content hash as proof that a claim is true, media rights were cleared, an actor endorsed it, or a person is qualified.
5. Plan provider exit: preserve portable DID/handle resolution and test export, referenced blob backup/recovery, restore and an approved migration independently. A signed repository export does not itself contain the original referenced blob bytes. On withdrawal remove the public reference where authorized, stop indexing/remove controlled cached copies and update the canonical destination or explicit archive status. Independent copies may survive, so deletion is not a promise of worldwide erasure.

### Acceptance exercise before any release

- Confirm the title, publisher DID, approved source/owner, disclosure, exact one destination, lifecycle fields, media rights and alt text; no private information or surprise cost.
- Verify the destination, keyboard and large-text/reflow at phone/tablet/desktop sizes, then obtain native iPad/Safari/VoiceOver feedback from an actual user. Check contrast and no motion or autoplay required to understand the invitation.
- Verify guest free access and deliberate CTA; no visitor credential request, advertising tracker or personal ranking. Read-only fixture and second independent reader should preserve provenance, handle stale/revised/removed data and expose no private fields.
- In a later isolated account with separate approvals, test scoped authorization and revocation, update/delete followed by index/cache refresh and backup/restore of records plus referenced blobs. No actual participant records or production identity migration in training. Record the outcome and the limitations; count a successful test separately from actual audience reach or earned revenue.

Primary references reviewed 29 December 2026: [AT Protocol repository specification](https://atproto.com/specs/repository) (public signed records and CAR exports), [media blob specification](https://atproto.com/specs/blob) (separate media and CID metadata), [Standard.site document Lexicon](https://standard.site/docs/lexicons/document), and the [existing read-only public test](PUBLIC_INTEROPERABILITY_TEST.md). Each provides a specific building block, not a guarantee of compliance or implementation. This worksheet does not advance the locked human governance gate or authorize any write, migration, new infrastructure, release or paid campaign.
