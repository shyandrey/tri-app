# CAL-04F — stable baseline and consolidated candidate · 2026-11-28

**GO for Git publication review, not publication authorization.** Local candidate qualified; no final immutable package qualification claimed. Physical-device and Preview loading QA remain pending. No candidate commit, push, PR, merge, deployment or infrastructure writes.

## Candidate and preservation

Base: `3f1da3fb3cb2ccf748bd3fcf4e93a8fcf7ea5409`. Working candidate: `/private/tmp/300w-cal-data01`. Durable independent clone: `~/300W-Candidates/cal04f-consolidated`; local evidence: `~/300W-Candidates/cal04f-evidence`. Exact publication files are copied and hash-compared; no shared Git object store. Original PNGs remain private under `~/300W-Recovery/artwork/2027/cal03d-owner-delivery`, not in Git. The original candidate and prior recovery packages are retained. Same-computer copies are not an independent off-device backup.

All CAL-DATA-01 calendar changes and CAL-03D/E artwork/acceptance work retained. No version, results, athlete identities, ranking formula, Standings, UI geometry or deployment profile changes in this correction.

## Root cause and correction

`test-cal04b-pto-urls.mjs` constructed historical expectations from dirty diff + moving HEAD. After merge, a clean checkout loaded the already guarded resolver and then incorrectly required legacy2027 inference. Historical comparison also filtered only the current side, comparing87 historical rows with a baseline containing25 future editions.

Replaced with an independent JSON projection from pre-CAL SHA **b97aad29e0468b6ea4a98449ebb7d97e9de12239** (authoritative GitHub fetch, separate checkout). Generator rejects wrong SHA/dirty reference; no candidate runtime modules produce expected values.87 normalized +87 presentation rows, IDs/year/URL/direct resolver results; module hashes and reference provenance included. A second export matches byte-for-byte. Both historical sides and resolver loop are restricted to2024–2026. Fixture SHA256 is pinned in the test. Separate synthetic legacy-slug case cannot authorize unverified2027 URL inference. Existing explicit-review positive/negative and all25 Card/Detail SSR checks preserved.

See [reference and reproduction procedure](../../scripts/fixtures/calendar/README.md), [historical fixture](../../scripts/fixtures/calendar/historical-pto-2024-2026.json), [synthetic case](../../scripts/fixtures/calendar/synthetic-legacy-slug.json). Historical mappings are preserved, not newly verified against live PTO pages.

Additional testability corrections: CAL-03D historical artwork checks pin pre-artwork SHA3f1da3f instead of moving HEAD; CAL-02 browser harness explicitly selects `season2027-preview` rather than testing2027 Home against the default2026 profile. No runtime changes for either correction.

## Git-state independence

`test-cal04f-baseline.mjs` creates an independent no-remote disposable repository and transfers exact candidate source excluding ignored PNGs/outputs. Actual corrected PTO suite: **8/8 PASS, exit0** in each dirty, staged and clean committed state. Only that disposable repository receives a TEST ONLY commit. Candidate index/HEAD not staged or committed. Initial nested Node runner inherited `NODE_TEST_CONTEXT` and returned no report; fixed child context and explicit TAP output, then re-ran only this affected regression. No assertions skipped.

## Consolidated invariants

- Calendar25 =16 IRONMAN +8 T100 +1 Roth. ToursJune6; Mont-TremblantJune20; documented official duplicate-table discrepancy retained. ChattanoogaAugust28–29 event range, no inferred gender days. Stable canonical IDs/history retained.
-1170 unique athlete profiles;4633 unique results,4633/4633 linked. Protected source trees match base; complete rankings with/without empty2027 editions agree. Roth2024–2027, Tier A1.10 and athlete links tested; official Standings IM/T100 only.
-2027 inferred Stats PTO URLs zero;87 historical normalized/presentation URL entries exactly match independent pre-CAL fixture.
-25/25 artwork,21 new +4 reuse,63 new WebPs; all three Kona alternatives preserved. Historical artwork bytes and mappings unchanged. Owner composition acceptance and Pennsylvania clock/bib exception retained; illustrative only. Texas511976B provisional loading exception retained.
- Production profile2026; explicit Preview profile2027; Calendar/Home consistency and mismatched release/artifact profile rejection tested. No automatic season switch.

## QA (Node24.19.0)

| Check | Result |
|---|---|
| Corrected PTO suite |8/8 PASS; independent fixture and all existing protection cases |
| Consolidated targeted suites |168 unique tests qualified:167 initial PASS plus corrected state-runner1/1; its child URL tests24/24 across three states |
| Suites |cal04b-pto-urls,cal04f-baseline,cal02,cal03a,cal03b2,cal-data01,cal03d,image-delivery,manual-release,preview-pipeline,ui-patch01,telegram-deeplinks |
| Applicable local package guards |manual-release/preview-pipeline and CAL-03B2 profile mismatch cases PASS; immutable revision/dirty/environment/digest/authorization guards retained; no actual release:prepare bypass |
| Builds/typechecks |`npm run build -- --mode production` exit0; `npm run build -- --mode season2027-preview` exit0. Both include app + Worker TypeScript. Dist markers2026/2027 confirmed. Existing large-chunk warning retained |
| ESLint |`npm run lint` exit0; affected follow-up harness/generator lint exit0 |
| Results audit |exit0;0errors,0warnings; existing verified source anomalies retained |
| Athlete audit |exit0;1170 profiles,3 pre-existing localization consistency issues retained; not a zero-issues claim. Protected athlete/audit sources unchanged |
| Short browser |CAL-03C titles/navigation at320/375/390/440/1024 PASS; CAL-02 calendar/history/Telegram/Home390/1024 PASS; CAL-03B2 reuse/Roth/results/athlete links390/1024 PASS; no runtime errors. No400-frame recapture |
| Git/source checks |diff-check, protected data equality, source/manifest hashes, publication exclusions and durable transfer verification |

Initial CAL-02 browser failed only at2027 Home because default mode is intentionally2026; fixed explicit test mode and repeated the affected suite. Initial audits completed but sandbox denied Vite's HMR socket; re-executed read-only audits with local socket access, exit0. Evidence retains failed attempts; none are silently counted PASS.

## Asset scope and source access

21 original PNGs54,572,220B remain local/private and ignored under `src/assets/showcase/2027/`.63 new optimized WebPs13,482,558B are published; four old reuse sets are unchanged. No artwork regenerated. Source-integrity tests fail closed if originals are unavailable. In a fresh checkout:

```sh
export TRI_SHOWCASE_ORIGINALS="$HOME/300W-Recovery/artwork/2027/cal03d-owner-delivery/originals"
node --test scripts/test-cal03d.mjs scripts/test-image-delivery.mjs
```

The tiny `showcase-source.mjs` helper resolves external originals for tests/authorized regeneration; manifests retain canonical provenance paths. Normal builds import optimized assets only. `generate-image-variants.mjs --showcase-only` can use that explicit source directory; it was not rerun in CAL-04F. Approved manifests/mappings hashes remain unchanged.

Excluded: private PNG originals/ZIP, rendered review gallery/screenshots/Chrome profiles, test-only approvals/repositories/commits, logs/evidence, dependencies,dist,.generated,.wrangler,all recovery packages. `.gitignore` now explicitly excludes new original PNG folder. No deletions or asset re-encoding.

## Recovery verification

Read-only SHA256 comparison against stored backup inventories: all four packages PASS, including exact file sets,manifest digests,SHA/version/Worker. Production a0dc39d and7b642c5; Preview60344fc andc329af8.740/740/740/737 physical files respectively, including manifest (payload counts739/739/739/736). Legacy c329af8 manifest has no environment field; Preview identity checked via `tri-app-preview`. No package/config modification. This is stored-package integrity, not live rollback compatibility or Cloudflare-state verification.

## Proposed publication

Commit: `feat: consolidate verified 2027 calendar and approved showcase artwork`

PR title: `CAL-04: Consolidate 2027 calendar, artwork and stable qualification`

Proposed PR description:

> Consolidates approved IRONMAN2027 dates/geography/designations and owner-accepted Showcase artwork for all25 events (21 new illustrations +4 reuse mappings). Adds63 WebP variants without publishing private PNG originals. Preserves historical sports data, Roth Tier A1.10, official IM/T100 Standings, version1.0.1, Production2026 default and explicit Preview2027 profile.
>
> Replaces dirty-HEAD PTO test expectations with independently generated pre-CAL historical fixtures; verifies dirty/staged/clean states. Targeted qualification, both profile builds and short browser smoke pass. Final immutable package requires the approved committed/merged SHA and separate package qualification.
>
> Remaining: physical iPhone Safari/Telegram,DPR2–3,larger text,landscape,Preview loading and remaining Kona alternatives. Texas511976B performance exception is provisional; generated Pennsylvania clock/bib/branding are illustrative. Owner-accepted crops do not authorize deployment. No Production season switch without separate Deployment Request and approval.

Next: owner Git publication authorization; fresh remote/base/conflict/scope checks, one scoped commit/PR through approved method, then qualification of the resulting immutable SHA. No merge or deployment authorization inferred here.

## Remaining limitations

Owner working T100/Roth dates/genders and source gaps remain as documented; no invented source verification. Off-device backup pending. Three existing athlete localization issues and existing chunk-size warning remain visible. Physical-device/loading acceptance remains pending. Stable-baseline blocker resolved locally, but final immutable package is NOT QUALIFIED by this dirty candidate exercise.

## Exact publication inventory

99 files: 21 modified +78 new. Full relative paths:

```text
.gitignore
data/calendar/2027-master.json
docs/PROJECT_BOARD.md
docs/audits/cal-data01-ironman-2027.md
docs/audits/cal02-2027-mapping.md
docs/audits/cal02c-dataset-readiness.md
docs/audits/cal03b-artwork-inventory.md
docs/audits/cal03d-artwork-integration.md
docs/audits/cal04a-release-candidate-qualification.md
docs/audits/cal04f-stable-baseline-and-consolidated-candidate.md
docs/design/2027-artwork-acceptance.json
docs/design/2027-artwork-briefs/README.md
docs/design/2027-artwork-delivery.json
docs/design/2027-artwork-optimized.json
docs/design/300w-showcase-artwork-guidelines-v1.0.md
docs/design/showcase-templates/validation-checklist.md
scripts/fixtures/calendar/README.md
scripts/fixtures/calendar/historical-pto-2024-2026.json
scripts/fixtures/calendar/synthetic-legacy-slug.json
scripts/generate-historical-pto-fixture.mjs
scripts/generate-image-variants.mjs
scripts/showcase-source.mjs
scripts/test-cal-data01.mjs
scripts/test-cal02-browser.mjs
scripts/test-cal03a.mjs
scripts/test-cal03b2-browser.mjs
scripts/test-cal03b2.mjs
scripts/test-cal03d-browser.mjs
scripts/test-cal03d.mjs
scripts/test-cal04b-pto-urls.mjs
scripts/test-cal04f-baseline.mjs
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
src/data/calendar2027.ts
src/data/showcaseImages.ts
src/generated/image-variants.json
src/generated/showcaseImageVariants.ts
```

## Final preservation checks

Durable clone Git fsck PASS; all99 publication files hash-equal, no shared object store, candidate index remains unstaged. Four stored recovery packages unchanged. Excluded originals verified through external `TRI_SHOWCASE_ORIGINALS` in the clean disposable committed checkout:5/5 image tests PASS, exit0, with no new PNGs in that repository. Approval-record manifest/mapping digests still match. Documentation references, secret/artifact scan and diff-check PASS.

Diff summary:21 tracked files,+984/−182 lines before this new report;78 new files,including63 WebPs (13,482,558B) and15 text/fixture/test/documentation files. Exact allowlist above includes this report; no deletions.
