# CAL-03D — artwork integration · 2026-11-28

Current status: **CAL-03E owner composition acceptance recorded for25/25 races for Preview preparation**. Physical-device/loading QA remains pending; CAL-04F still blocks package qualification. The CAL-03D observations, REVIEW matrix and earlier pending statements below are historical and superseded only for composition acceptance by the appended decision. No publication or deployment.

## Input and provenance

ZIP `300W_Showcase_2027.zip`: CRC PASS; 21 unique PNGs, every original byte count/dimension/SHA256 agrees with its manifest. Durable private archive: `~/300W-Recovery/artwork/2027/cal03d-owner-delivery` (directories0700/files0600), exact ZIP and originals verified. This is same-machine storage, not an independent backup. Original artistic approval comes from the owner request; it does not approve rendered crops.

[Original manifest](../design/2027-artwork-delivery.json) and [complete optimized inventory](../design/2027-artwork-optimized.json) record original/variant dimensions, bytes and SHA256. All new scenes are AI-generated illustrations, not documentary photographs or evidence of real race results. Generated lettering, brands and times are not independently authenticated.

21 original PNGs: **54,572,220 B**. 63 WebP variants: **13,482,558 B** (640:1,743,688;1280:4,866,670;largest:6,872,200). These totals exclude four unchanged reuse sets. Originals retained byte-for-byte under `src/assets/showcase/2027/` and outside tmp in the private archive; only WebPs imported by runtime. Publication would add ~68 MB of source/output assets; exact scope review is still required.

Existing encoder reused: sharp0.35.4/WebP1.6.0, quality88/alphaQuality100/effort4, widths640/1280/1672, withoutEnlargement. Sources1670–1672×941–942 retain aspect ratio, so largest variants may be1670/1671 pixels wide. No stretching, artistic cropping, orientation-specific sources or component geometry changes.

## Exact mapping and crop review

All25 mapped;21 NEW GENERATED / ARTISTICALLY APPROVED +4 REUSE APPROVED;zero neutral fallbacks. Historical mappings and optimized bytes preserved. Chattanooga never inherits Nice; Roth has its own image. REVIEW below is separate from mechanical layout PASS and requires owner approval.

| Race | editionId | Original asset | Classification | Final crop | Observation / required review |
|---|---|---|---|---|---|
| IRONMAN 70.3 Muscat Middle East Championship | `ironman-70-3-muscat-2027` | `src/assets/showcase/2027/ironman-70-3-muscat-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Long title overlays cyclist; wheels dark/partly hidden. Review landmark clearance. |
| IRONMAN New Zealand | `ironman-new-zealand-2027` | `src/assets/showcase/2027/ironman-new-zealand-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Swimmer covered by title/gradient; mountain summit cropped in wide view. |
| IRONMAN 70.3 Geelong | `ironman-70-3-geelong-2027` | `src/assets/showcase/2027/ironman-70-3-geelong-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Cyclist/wheels low under overlay; wide crop needs review. |
| IRONMAN 70.3 Oceanside | `ironman-70-3-oceanside-2027` | `src/assets/showcase/2027/ironman-70-3-oceanside-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Runner legs hidden by gradient/wide crop. |
| IRONMAN 70.3 Valencia | `ironman-70-3-valencia-2027` | `src/assets/showcase/2027/ironman-70-3-valencia-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Runner head and legs clipped in wide view; generated branding needs review. |
| IRONMAN Texas North American Championship | `ironman-texas-2027` | `src/assets/showcase/2027/ironman-texas-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Foreground swimmer dark under overlay; largest variant 511,976 B. |
| IRONMAN Lanzarote | `ironman-lanzarote-2027` | `src/assets/showcase/2027/ironman-lanzarote-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Volcano summit/wheels clipped in wide view; cyclist under gradient. |
| IRONMAN 70.3 Pennsylvania | `ironman-70-3-pennsylvania-2027` | `src/assets/showcase/2027/ironman-70-3-pennsylvania-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Generated clock 3:56:27 and bib 1245 may imply a real result. Branding also requires review. |
| IRONMAN 70.3 Tours Métropole | `ironman-70-3-tours-metropole-2027` | `src/assets/showcase/2027/ironman-70-3-tours-metropole-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Bicycle wheels under gradient/cropped; banners partly hidden. |
| IRONMAN 70.3 Mont-Tremblant | `ironman-70-3-mont-tremblant-2027` | `src/assets/showcase/2027/ironman-70-3-mont-tremblant-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Swimmer under overlay; mountain top and buoy branding cropped. |
| IRONMAN Frankfurt European Championship | `ironman-frankfurt-2027` | `src/assets/showcase/2027/ironman-frankfurt-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Runner head/legs clipped in wide view; generated apparel branding requires review. |
| IRONMAN 70.3 Jönköping | `ironman-70-3-jonkoping-2027` | `src/assets/showcase/2027/ironman-70-3-jonkoping-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Transition bicycle geometry/equipment partly cut at source and wide crop; review lettering. |
| IRONMAN Lake Placid | `ironman-lake-placid-2027` | `src/assets/showcase/2027/ironman-lake-placid-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Bicycle wheels/legs clipped or hidden in wide view. |
| IRONMAN 70.3 Leipzig | `ironman-70-3-leipzig-2027` | `src/assets/showcase/2027/ironman-70-3-leipzig-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Arch branding cropped; runner legs hidden. |
| IRONMAN 70.3 World Championship, Chattanooga | `ironman-70-3-world-championship-2027` | `src/assets/showcase/2027/ironman-70-3-world-championship-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Chattanooga-specific scene, not Nice. Bicycle wheels and banner lettering under overlay. |
| IRONMAN World Championship, Kona | `ironman-world-championship-2027` | `src/assets/showcase/kona/kona-bike-lava.png` | REUSE APPROVED | REVIEW | Approved reuse; cyclist/wheels under dark overlay. Only first of three unchanged Kona alternatives captured. |
| Gold Coast T100 | `t100-gold-coast-2027` | `src/assets/showcase/2027/t100-gold-coast-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Runner head/legs clipped in wide view; generated T100 branding requires review. |
| Singapore T100 | `t100-singapore-2027` | `src/assets/showcase/2027/t100-singapore-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Cyclists and wheels low under overlay; skyline top cropped. |
| French Riviera T100 | `t100-french-riviera-2027` | `src/assets/showcase/french-riviera/french-riviera-run.png` | REUSE APPROVED | REVIEW | Approved reuse; runner under overlay, arch/landmarks clipped wide. |
| San Francisco T100 | `t100-san-francisco-2027` | `src/assets/showcase/2027/t100-san-francisco-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Swimmer head/arm under overlay; buoy lettering clipped; generated branding review. |
| Vancouver T100 | `t100-vancouver-2027` | `src/assets/showcase/2027/t100-vancouver-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Runners under title/gradient; generated apparel branding review. |
| Marbella T100 | `t100-spain-2027` | `src/assets/showcase/2027/t100-spain-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Runner head/legs clipped wide; generated banner lettering review. |
| Saudi Arabia T100 | `t100-saudi-arabia-2027` | `src/assets/showcase/saudi-arabia/saudi-arabia-seaview.png` | REUSE APPROVED | REVIEW | Approved reuse; skyline top clipped wide. Artwork does not verify an unspecified host city. |
| Qatar T100 World Championship Final | `t100-qatar-2027` | `src/assets/showcase/qatar/qatar-lusail-sunset.png` | REUSE APPROVED | REVIEW | Approved reuse; full long title fits. Skyline upper details clipped wide. |
| DATEV Challenge Roth | `challenge-roth-2027` | `src/assets/showcase/2027/challenge-roth-2027.png` | NEW GENERATED / ARTISTICALLY APPROVED | REVIEW | Own Roth artwork. Cyclist/bicycle and road lettering hidden by gradient/wide crop; crowd branding review. |

## Rendered gallery and checks

Local gallery: `/private/tmp/300w-cal03d-gallery-final/index.html`; open with `open /private/tmp/300w-cal03d-gallery-final/index.html`. Actual UI crops and original images are linked for all25. Evidence remains outside Git. Matrix320×700,375×812,390×844,440×956,667×375,844×390,956×440,1200×1600; dark/light OS preferences, current single controlled dark app theme;400 captures. Date is fixture-controlled per edition so every event can be displayed without changing season logic. API calls are stubbed locally; this is artwork/navigation qualification, not API smoke.

DPR1/zero safe-area insets only. No physical device, larger-text or DPR2/3 acceptance claimed. First deterministic Kona alternative reviewed; other two unchanged alternatives retain previous reuse approval, not new crop approval. All25 Race Detail clicks passed at390px. No runtime errors or measured text/button overflow; image decode and stable card-height checks passed. Initial Chrome capture attempts exposed screenshot/scroll artifacts for second same-date carousel cards; evidence retained and 48 affected captures re-run with `captureBeyondViewport:false` (exit0), visually checked and replaced in the final gallery. This was a screenshot-tool issue, not an app defect. Original logs retained under `/private/tmp/300w-cal03d-gallery` and correction evidence under `/private/tmp/300w-cal03d-gallery-scroll-correction`.

22 unique focused tests qualified: initial run21/22, new inventory test incorrectly assumed sorted filename order was width order; assertion fixed to sort widths, affected3/3 rerun PASS. Other19 checks already passed. Old artwork bytes/mappings and all non-showcase generated records preserved by regression checks. One `npm run build -- --mode season2027-preview` PASS (existing large-chunk warning). Targeted ESLint and final diff checks recorded in task report. The former Roth-neutral browser assertion now expects Roth artwork; CAL-DATA-01 no-diff assertion no longer excludes authorized showcase changes (historical artwork preservation remains covered by CAL-03D). No broad browser gate or historical-baseline repair.

## Performance and remaining decisions

Texas largest variant511,976 B exceeds the guideline0.50MB wide trigger slightly and0.40MB mobile3x budget; no recompression was silently applied. Network response logs record local browser requests/cache headers, not controlled cold-network transfer/LCP measurements; no network performance PASS claimed. Largest source resolution also limits higher-DPR wide sharpness. Some wide crops remove heads, wheels or landmarks; owner must accept an explicit exception or request scoped composition correction. Do not change global geometry or introduce separate orientation artwork without authorization.

Pennsylvania's visible generated race clock3:56:27/bib1245 requires particular review before publication. All generated branding/lettering needs owner assessment. No sporting fact is inferred from these illustrations.

CAL-DATA-01 master/runtime/calendar corrections preserved. No results, identities, rankings, Standings, version, season profile or previously qualified package changes. CAL-04F historical test-baseline blocker remains separate. Next: owner gallery review and scoped correction decision, then separate source/publication/package qualification and deployment authorization.

## Final local verification and file scope

Additional CAL-DATA-01 targeted regression5/5 PASS; targeted lint exit0, diff-check exit0. Existing CAL-DATA-01 source/master/audits remain byte-identical to the pre-task snapshot; only Board and test expectations were additionally updated. Its protected-sporting-data comparison remains intact. Combined unique focused tests27/27 qualified (22 image/Showcase +5 calendar); no new build after test-only changes.

CAL-03D changed/new files (101); this list excludes untouched pre-existing CAL-DATA-01 changes. Screenshot gallery, Chrome profile, logs and recovery archive are outside the candidate.

```text
docs/PROJECT_BOARD.md
docs/audits/cal03b-artwork-inventory.md
docs/audits/cal03d-artwork-integration.md
docs/design/2027-artwork-briefs/README.md
docs/design/2027-artwork-delivery.json
docs/design/2027-artwork-optimized.json
scripts/generate-image-variants.mjs
scripts/test-cal-data01.mjs
scripts/test-cal03a.mjs
scripts/test-cal03b2-browser.mjs
scripts/test-cal03b2.mjs
scripts/test-cal03d-browser.mjs
scripts/test-cal03d.mjs
scripts/test-image-delivery.mjs
src/assets/optimized/showcase/challenge-roth-2027-1280.webp
src/assets/optimized/showcase/challenge-roth-2027-1672.webp
src/assets/optimized/showcase/challenge-roth-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-geelong-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-geelong-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-geelong-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-jonkoping-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-jonkoping-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-jonkoping-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-leipzig-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-leipzig-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-leipzig-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-mont-tremblant-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-mont-tremblant-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-mont-tremblant-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-muscat-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-muscat-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-muscat-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-oceanside-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-oceanside-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-oceanside-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-pennsylvania-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-pennsylvania-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-pennsylvania-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-tours-metropole-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-tours-metropole-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-tours-metropole-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-valencia-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-valencia-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-valencia-2027-640.webp
src/assets/optimized/showcase/ironman-70-3-world-championship-2027-1280.webp
src/assets/optimized/showcase/ironman-70-3-world-championship-2027-1672.webp
src/assets/optimized/showcase/ironman-70-3-world-championship-2027-640.webp
src/assets/optimized/showcase/ironman-frankfurt-2027-1280.webp
src/assets/optimized/showcase/ironman-frankfurt-2027-1672.webp
src/assets/optimized/showcase/ironman-frankfurt-2027-640.webp
src/assets/optimized/showcase/ironman-lake-placid-2027-1280.webp
src/assets/optimized/showcase/ironman-lake-placid-2027-1672.webp
src/assets/optimized/showcase/ironman-lake-placid-2027-640.webp
src/assets/optimized/showcase/ironman-lanzarote-2027-1280.webp
src/assets/optimized/showcase/ironman-lanzarote-2027-1672.webp
src/assets/optimized/showcase/ironman-lanzarote-2027-640.webp
src/assets/optimized/showcase/ironman-new-zealand-2027-1280.webp
src/assets/optimized/showcase/ironman-new-zealand-2027-1672.webp
src/assets/optimized/showcase/ironman-new-zealand-2027-640.webp
src/assets/optimized/showcase/ironman-texas-2027-1280.webp
src/assets/optimized/showcase/ironman-texas-2027-1672.webp
src/assets/optimized/showcase/ironman-texas-2027-640.webp
src/assets/optimized/showcase/t100-gold-coast-2027-1280.webp
src/assets/optimized/showcase/t100-gold-coast-2027-1672.webp
src/assets/optimized/showcase/t100-gold-coast-2027-640.webp
src/assets/optimized/showcase/t100-san-francisco-2027-1280.webp
src/assets/optimized/showcase/t100-san-francisco-2027-1672.webp
src/assets/optimized/showcase/t100-san-francisco-2027-640.webp
src/assets/optimized/showcase/t100-singapore-2027-1280.webp
src/assets/optimized/showcase/t100-singapore-2027-1672.webp
src/assets/optimized/showcase/t100-singapore-2027-640.webp
src/assets/optimized/showcase/t100-spain-2027-1280.webp
src/assets/optimized/showcase/t100-spain-2027-1672.webp
src/assets/optimized/showcase/t100-spain-2027-640.webp
src/assets/optimized/showcase/t100-vancouver-2027-1280.webp
src/assets/optimized/showcase/t100-vancouver-2027-1672.webp
src/assets/optimized/showcase/t100-vancouver-2027-640.webp
src/assets/showcase/2027/challenge-roth-2027.png
src/assets/showcase/2027/ironman-70-3-geelong-2027.png
src/assets/showcase/2027/ironman-70-3-jonkoping-2027.png
src/assets/showcase/2027/ironman-70-3-leipzig-2027.png
src/assets/showcase/2027/ironman-70-3-mont-tremblant-2027.png
src/assets/showcase/2027/ironman-70-3-muscat-2027.png
src/assets/showcase/2027/ironman-70-3-oceanside-2027.png
src/assets/showcase/2027/ironman-70-3-pennsylvania-2027.png
src/assets/showcase/2027/ironman-70-3-tours-metropole-2027.png
src/assets/showcase/2027/ironman-70-3-valencia-2027.png
src/assets/showcase/2027/ironman-70-3-world-championship-2027.png
src/assets/showcase/2027/ironman-frankfurt-2027.png
src/assets/showcase/2027/ironman-lake-placid-2027.png
src/assets/showcase/2027/ironman-lanzarote-2027.png
src/assets/showcase/2027/ironman-new-zealand-2027.png
src/assets/showcase/2027/ironman-texas-2027.png
src/assets/showcase/2027/t100-gold-coast-2027.png
src/assets/showcase/2027/t100-san-francisco-2027.png
src/assets/showcase/2027/t100-singapore-2027.png
src/assets/showcase/2027/t100-spain-2027.png
src/assets/showcase/2027/t100-vancouver-2027.png
src/data/showcaseImages.ts
src/generated/image-variants.json
src/generated/showcaseImageVariants.ts
```

## CAL-03E — owner composition acceptance · 2026-11-28

Owner reviewed the CAL-03D gallery and **accepts current rendered compositions for all25 races for Preview preparation**:21 new illustrations +4 reuse mappings. No regeneration/redesign required. Preserve all three Kona alternatives (`kona-bike-lava`, `kona-swim-start`, `kona-finish-alii`). This supersedes earlier pending-composition statements; historical observations and approval snapshots are retained, not erased.

Accepted visual exceptions: partial athlete/equipment/wheel/landmark/architecture cropping; subject overlap with existing gradients; portrait/landscape/wide differences; generated decorative branding. Pennsylvania retains its illustrative clock and bib: neither is actual race-result evidence. Texas's511,976-byte largest WebP is an **accepted provisional performance exception**, subject to Preview loading checks. Generated scenes remain illustrative, not documentary evidence.

Still **PENDING**, not PASS: physical iPhone Safari and Telegram Mini App; DPR2–3 visual quality; increased text size; real-device landscape; Preview image loading/performance; remaining Kona alternatives on-device. Text readability, controls, image integrity, distortion and loading requirements are unchanged.

GO for the next consolidated candidate preparation from the artwork-acceptance perspective. No publication/deployment authorization; immutable package qualification remains blocked separately by CAL-04F.

[Hash-bound acceptance record](../design/2027-artwork-acceptance.json) references the unchanged source/optimized manifests and mappings. Their original pending fields are historical delivery snapshots; this later record is authoritative for composition acceptance, not physical-device or performance results.

## CAL-04F — separate test-baseline blocker

Read-only evidence: `/private/tmp/300w-cal04f-evidence/cal04f-immutable-preview-qualification.md`, `pto-url-tests.log`; clean revision `3f1da3fb3cb2ccf748bd3fcf4e93a8fcf7ea5409`. Existing suite `scripts/test-cal04b-pto-urls.mjs`:5 PASS/2 FAIL, exit1. Not rerun or fixed in CAL-03E.

Exact causes: lines8–10 build the historical loader using `git diff --name-only` and moving `HEAD`. In a clean merged checkout there are no changed files: `oldUrls` is already the guarded current resolver. Line20 incorrectly requires `previouslyInferred.length > 0`, although the resolver correctly returns no inferred2027 URLs. Lines37–38 compare current pre2027 records against **all** baseline records, including the25 newly merged2027 editions; line39 likewise iterates unfiltered baseline editions. This is a test-baseline design defect, not evidence of corrupted historical records or a reason to re-enable URL inference.

Recommended minimal separate correction: use a reviewed immutable pre-CAL reference or committed provenance-bearing fixture for the87 historical URL entries; explicitly restrict both comparison sides and the historical resolver loop to2024–2026. Test legacy-slug inference with a separate synthetic fixture, retaining the current-runtime zero-inferred2027 assertions, reviewed explicit-URL cases and SSR link checks. Do not hardcode18 as a business rule or weaken assertions. Qualify on a clean committed revision after separately authorized correction/publication. No test/runtime fixes made here.

CAL-03E validation: documentation/JSON references and scope checks only; `git diff --check`. No build/browser/test suite repeated. CAL-DATA-01, image bytes, mappings, UI and sports data preserved.

## CAL-04F consolidation follow-up — 2026-11-28

The test-baseline blocker described above is corrected locally; see [consolidated qualification](cal04f-stable-baseline-and-consolidated-candidate.md). The original findings remain historical evidence. Publication excludes the21 original PNGs and local gallery: originals remain in the private archive, while63 WebPs and source/variant manifests remain in scope. Original source paths in manifests are logical provenance paths, not runtime imports. For source-integrity tests or future authorized regeneration, use `TRI_SHOWCASE_ORIGINALS="$HOME/300W-Recovery/artwork/2027/cal03d-owner-delivery/originals"`; no source checks are skipped. Normal builds require only committed WebPs. All owner exceptions/pending physical-device checks remain unchanged.
