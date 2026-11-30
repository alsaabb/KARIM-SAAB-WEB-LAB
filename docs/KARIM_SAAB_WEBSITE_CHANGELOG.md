# KARIM SAAB — WEBSITE MASTER CHANGELOG / سجل الماستر

## 2026-11-30 — Wild boar English poster

- Added `dist/assets/stories/wild-boar-greece/poster-en.webp` (941x1672, 244,124 bytes, under the 250 KiB gate): same photo and layout as the approved Arabic poster with English on-image text, approved by the owner after preview.
- English story page, English cards and the English share page `og:image`/`twitter:image` use it (`poster_asset_en`); the Arabic page keeps `poster.webp`.
- Data fetch cache key bumped. Unit test now checks both posters and both share pages.

## 2026-11-18 — Shin-Osaka bilingual documentary V01 (OWNER-APPROVED, REVIEW ONLY)

- **Video:** `gNyXpyaZMs4` — https://www.youtube.com/watch?v=gNyXpyaZMs4. YouTube upload is not part of this release.
- **Owner-approved Arabic/English article sources:** exact bilingual text and titles supplied for «شحم الدراجة وطعم الانتصار في محطة أوساكا» and “Greased Hands & Pure Victory at Shin-Osaka Station”.
- **Public content route after release:** `#/ar/story/shin-osaka-greased-hands-victory` and `#/en/story/shin-osaka-greased-hands-victory`. Crawlable companion pages: `dist/share/{ar,en}/story-shin-osaka-greased-hands-victory.html`.
- **Approved media:** two independent AI-illustrative covers, not original location photographs. The AR and EN WebP files are separately hashed, 760×1350, and under 250KiB. Original full-resolution PNG files remain in private owner-selected archive folders, not in the public GitHub repository.
- **Data:** `dist/data/story-v3-shin-osaka-greased-hands-victory-v01.json`, `dist/data/story-publisher-v3-index.json`; generated through the existing unified V3 pipeline. No owner-private folder IDs are stored in public data.
- **Existing review PR:** #56 (unified V3 infrastructure + this specifically approved story). One-shot, owner-approved Drive ingestion passed SHA checks and `plan`, `prepare`, `check --fast`, `check` through run 44267182452; temporary import workflow retired before merging. The owner-approved original article text was not rewritten.
- **Archive:** separate prepublication backups (AR and EN) uploaded and verified in the two owner-selected Japan folders. They are NOT the final published-edition archive. Final release manifest must include actual PR, merge SHA, live page URLs, and final verification, then be archived as new versioned files without overwrite.
- **Release gate:** browser at 390px and 1440px in both languages, correct covers and article order, one site-wide toolbar with nine networks + copy options, CI on final review SHA, GitHub Pages build and public HTTP verification. Actual YouTube playback remains separate from iframe creation. Do not mark COMPLETE before the entire sequence passes.
- **Rollback:** revert the story release merge or follow the current production rollback procedure; preserve archived originals and earlier release records.


## 2026-11-15 — Mobile video poster and article-order regression fix (REVIEW ONLY)

- Deterministic CSS bundle regenerated from all approved sources by review-only action 43686694679; browser testing and final release remain gated by PR checks.

- Owner mobile screenshot identified repeat failure: forced portrait preview around horizontal YouTube art, oversized blurred bands, duplicate gold play elements, and article pushed below social links.
- Review branch: fix/video-portrait-poster-mobile-20261115.
- Mount Athos (zsYOR7WmvAQ): actual source thumbnail dimensions without crop or blurred bars, one integrated gold Watch Video CTA, full approved bilingual article immediately after preview on phone, direct YouTube link and share links after article, iframe 9:16 only after click.
- Wild boar (SVdg9IxoS4k): same natural-ratio fallback without blurred bars. Existing explicitly approved 9:16 owner poster remains priority. Full article directly follows player on phone.
- No changes to source article texts, hashtags, video IDs, existing header/footer, Google Drive original files or archives.
- Master video policy now requires visual checks at 390px and 1440px, one CTA, no large empty preview bands, natural image source ratio, article immediately below video, portrait owner poster and iframe after click. Enforced through Playwright review tests.
- No release before owner review approval. Streaming and indexing require independent checks.


- Review-only SEO materialization: review workflow #43684182336 passed. Source-derived Article structured data, both language previews, sitemap and automatic inventory were regenerated on the feature branch; validation on the new head is required before approval.

## 2026-11-15 — Mount Athos Greece bilingual Destinations review (NOT RELEASED)

- Owner-supplied Arabic and English text is preserved without editorial alteration in `dist/data/destination-mount-athos-greece.json`; neither text has been fact-checked against external evidence at publication level.
- Authorized YouTube ID: `zsYOR7WmvAQ`. Bilingual detail route: `destination/mount-athos-greece`, added as a card under `destinations`.
- 9:16 YouTube click-to-play viewer, distinct share-video/article links, original article text visible under the player on mobile, CSS scoped to the feature.
- Crawlable HTML share pages `dist/share/{ar,en}/destination-mount-athos-greece.html` with canonical/hreflang/OG and full approved text; sitemap URLs appended.
- Authorized Arabic Drive folder `1Zxc-TAlZmbSz2e1NDuKPecq6xT9vkfrU` contains document `1_Pcod-pBRSprQ_x6RRy8y1kViwqiuWn4ZhPMkPflHiY`.
- Authorized English Drive folder `1SZOf88DupvsGa0nS9Z-1w8CPh-MCdzYT` contains document `1C7lEW2bSW3ZEa2dLQKiQoiMNs9xhFlOYVxUh2GvPCIU`.
- Branch: `feature/destination-mount-athos-greece`. Not merged to `main`. No Google Pages publication and no copying into the Approved Content Sync folder before owner approval.
- Site and registry checks are review-branch checks and are not evidence of real-device YouTube playback or Google Search Console indexation.

## 2026-11-13 — Owner-selected Greece Wild Boar vertical poster (REVIEW, V1.1.1)

- **Source authorization:** owner stated poster had been uploaded, then provided the exact approved Greece wild-boar story folder URL. That folder contained one PNG poster and three already-approved Docs, no other image.
- **Original:** `file_000000000f2481f4bf36a757cba0373b.png`, 941×1672, SHA-256 `8013a6d7ed2ceb2408ce4e08f03888565f6d03c3eefcae72f3545d56ca70f6b5`; inspected as a **composited editorial poster**, not as independently verified incident footage.
- **Safe staging:** original PNG processed on isolated review branch; one-time optimizer removed the staging PNG after generating `dist/assets/stories/wild-boar-greece/poster.webp` (941×1672, 402,000 bytes). The PNG original in Google Drive remains untouched and its permissions are unchanged.
- **Site cover:** `dist/data/stories-road-v1.json` now points to the optimized WebP as owner poster. This same image powers the story's 9:16 mobile/desktop video cover and the Stories Road card; YouTube thumbnail remains fallback if the public asset fails.
- **Sharing/SEO:** both `dist/share/ar/story-wild-boar-greece.html` and `dist/share/en/story-wild-boar-greece.html` use the same published WebP for `og:image`, `twitter:image`, inline share image and VideoObject thumbnail.
- **Text and playback:** owner-approved Arabic/English articles and YouTube ID `SVdg9IxoS4k` unchanged. The editorial poster's existence is not proof that the boar was photographed in that scene.
- **Verification:** targeted unit checks and Chromium mobile/desktop source-fallback tests required. Publication is via user-authorized review PR after checks; latest GitHub Pages deployment and public HTTP asset must be verified separately.
- **Archiving:** no Drive archive upload or replacement authorized by this poster integration; keep V1.0 and original media.

## 2026-11-13 — Poster-first master V1.1 + Greek wild boar mobile cover (APPROVED AND RELEASED)

- **Observed:** owner screenshots of Arabic/English story showed a horizontal YouTube
  thumbnail centered inside the correct 9:16 portrait surface, leaving large black bars.
- **Non-destructive fix:** keep exact 9:16 video player and the entire original thumbnail
  uncropped; reuse the loaded thumbnail as a blurred background filling the side portrait
  surface. Preserve gold play button, accessible title, source link, full Arabic/English
  article, header/footer and floating KARIM AI button. Existing fallback remains when
  remote thumbnail is blocked.
- **Files:** `dist/wild-boar-story-v1.css`, `dist/wild-boar-story-v1.js`,
  `dist/index.html` (cache bust), browser regression test and site CI.
- **Owner's 2026-11-13 clarification:** the new, explicitly selected video poster will
  be placed in the SAME already-approved Google Drive story folder as the article/video;
  this owner's poster, not an auto-selected thumbnail, is the authoritative future cover.
- **Source precedence:** owner-selected Drive poster -> verified optimized public copy
  in `dist/assets/stories/wild-boar-greece/` -> YouTube still image -> neutral
  fallback. Do NOT use private Drive `view` URLs as public image sources.
- **Current status:** no newly designated poster has been selected yet. Existing
  generic-named PNG in the folder must NOT be silently assumed to be the new poster.
  `dist/data/stories-road-v1.json`: `poster_status=awaiting_owner_poster`,
  `poster_asset=null`. UI and SEO retain their existing fallback for now.
- **Previous approved pattern:** full 9:16 approved portrait cover with single
  "شاهد الفيديو" CTA, avoid second giant gold play button, mobile video above full
  article, desktop video/article columns when appropriate.
- **Master rule V1.1:** this poster-first approach applies to ALL future site URLs.
  Master and automated registry review now describe owner poster approval and safe,
  ongoing source-to-GitHub index synchronization on review branches.
- **Owner approval and release:** GitHub PR #35 merged into `main` at commit
  `588e572bb1195e7da9a07b36bf613d188abefd79`. Website validation
  Actions #43447296310, Pages deploy #43447296266 and Pages build #43447295838
  succeeded. This updates the player layout, master V1.1 and automatic review-branch
  registries; it DOES NOT publish the not-yet-designated owner poster.
- **Live-site limit:** third-party mobile browser/player playback not independently verified.
- **Google Drive archive:** not copied as V1.1 yet; request separate archive consent
  and destination, and preserve previous V1.0 Word copy and all original files.
- **Test requirements:** browser verifies horizontal thumbnail loads, blurred backdrop
  fills portrait frame, 9:16 aspect is preserved, both languages render, existing
  fallback and complete articles survive. Live YouTube playback remains independently
  unverified.

## 2026-11-13 — «مواجهة في الظلام… الخنزير البري في اليونان» (source-approved publishing request)

- **Author-approved sources:** the existing Arabic and English Google Docs in the
  Google Drive `🔴 03 - مغامراتي / 🟢 02 - حكايات من الطريق / 01 - مواجهة في الظلام - الخنزير البري في اليونان`
  project folder (source document names: "01 - مواجهة في الظلام — المقال العربي (معتمد)"
  and "02 - Encounter in the Dark — English Article (Approved)").
- **Video:** owner-document confirmed YouTube Shorts ID `SVdg9IxoS4k`,
  https://www.youtube.com/shorts/SVdg9IxoS4k — portrait 9:16.
- **Browser routes:** `#/ar/story/wild-boar-greece` and `#/en/story/wild-boar-greece`;
  story appears in both languages' `stories-road` index.
- **Article source in website:** `dist/data/stories-road-v1.json`, with the original full
  Arabic and English approved paragraphs and hashtags, not AI rewrites.
- **Public video UI:** YouTube embed activated only by click, direct YouTube fallback;
  YouTube thumbnail with an editorial fallback design where thumbnail servers are blocked.
- **Original owner poster:** remains untouched in the selected Drive folder. It is not
  embedded via an unverified public Drive URL and should not be described as a
  documentary photograph of the incident.
- **Share/SEO:** bilingual static `dist/share/{ar,en}/story-wild-boar-greece.html` pages,
  structured metadata and sitemap. No existing share URL deleted.
- **Master inventory:** auto-generated Page Registry and Media Registry record the new route
  and `youtube:SVdg9IxoS4k` without leaking original Google Drive IDs.
- **Publishing consent and release:** owner explicitly requested public publication.
  GitHub PR #33 merged as commit `4c9da45dcef9722ee77dc85a9ea9c5baca25fad4`.
  Site validation passed (Actions 43433583023), and both GitHub Pages deployment
  and Pages build succeeded (Actions 43433583026 and 43433582054).
  Independent third-party browser streaming of the YouTube video remains unverified.
- **Drive archive:** this GitHub site publication is *not* a new archival upload.
  Owner's separate Google Drive archive selection is still required for any new ZIP/DOCX.
- **Rollback:** revert the story feature merge commit; do not delete approved originals.


## 2026-11-13 — Unified site-wide media protocol, V1.0 (APPROVED AND RELEASED)

- Starting point: public GitHub repository main at SHA 7a72f5e1f297230cc67d8c33a6a0219f4d42b336.
- Source reference: historical KARIM_SAAB_WEBSITE_MASTER_REFERENCE_2026-10-30.docx (not overwritten).
- Audit found 80 records in dist/content.js; dist/data/about-master-v2.json has 23 About entries.
- dist/sitemap.xml contains 418 URLs spanning AR and EN (sitemap presence is not live testing).
- New inventory generator scans the existing share pages, content library, About data,
  After Sixty and Happiness video modules, and local public site assets.
- New master documents the standardized image/video/article intake, independent
  authorization for publication and Drive archive, privacy rules, and resumption procedure.
- New test and review-only GitHub workflow keep registers reproducible.
- **Actual completed inventory:** 218 distinct routes; 424 share HTML files; 418 sitemap URLs;
  45 local public assets; 3 structured video IDs. No missing scanned local assets.
  The repository validation will now check registry freshness on subsequent PR/main runs.
- Verification: https://github.com/alsaabb/KARIM-SAAB-WEB-LAB/actions/runs/43405870494
- **Approved and merged:** GitHub PR #31, release commit `316ca69c395e9e9be9596a19194faf6cecac3ea1`.
- **GitHub Actions confirmed successful:** site validation run 43407360142; GitHub Pages deployment run 43407360255; Pages build run 43407360192.
- No changes to rendered site files or original media. Public URL browser reachability and real-video playback have not been independently confirmed by this audit.
- **Not archived separately in Google Drive:** optional master DOCX archival requires separate owner consent and choice of actual folder. No Drive file was uploaded or sharing permission changed by this release.

## Verified previous historical milestones

- 2026-10-30: original master reference recorded an earlier hosting URL and Drive-tree
  conventions, and cautioned that site/links needed independent verification.
- 2026-11-12: After Sixty V1.2 approved; archive ZIP uploaded and verified at
  https://drive.google.com/file/d/1zFzFYqxTAi7EXVztM93bF38PWYrcua5n/view
  in owner-selected folder 1k0I1UUm9v5ugrBwEkBdJmEudx8zkgq6R.
- After Sixty PR #14 was merged and the GitHub Pages deployment at SHA
  b6d3949f2596c9a54c87addbe264789b78986f07 passed its Actions deployment jobs.
  That is not proof of real-device YouTube playback.
- 2026-11-13: About V2 source master exists, with more recent canonical folder information;
  its metadata supersedes historical assumptions for the About editorial process, without
  moving or modifying any historical folder or Drive file.

## Template for every future owner-approved change

Date | page_id / route / language | requested content | source/rights confirmation |
GitHub PR and commit | preview/test results | explicit publish approval and deployment SHA |
real-site verification | archive consent / chosen folder / verified Drive file URL |
outstanding limitations / rollback.

Keep this file chronological. Do not mark a draft as published.
