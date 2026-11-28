# Showcase final-crop-first acceptance checklist — DRAFT

Use with the [technical specification](../../ds02-showcase-technical-templates.md). Passing mechanical checks is not owner visual approval. No integration or deployment authorization is implied.

## Mechanical checks (automatable; proposed harness, not implemented here)

- [ ] Explicit surface, race/series ID, season, orientation/composition revision and approved viewport set.
- [ ] Absolute source and optimized paths exist; no unresolved `~`, relative-only handoff or guessed filenames.
- [ ] Decode actual files; validate format, encoded dimensions, aspect ratio, byte count and SHA-256 against delivery manifest. Do not substitute density-corrected browser naturalWidth for encoded pixels.
- [ ] Preserve original bytes and previous revisions; no unnoticed encoder resize/crop or stretching.
- [ ] For fixed zero-inset container, compare final ratio within rounding tolerance (proposed≤0.5%); for adaptive Home/inset profiles, validate each approved viewport crop instead of requiring one ratio everywhere.
- [ ] Compute cover/contain and focal-position source rectangles, rounded clip and expanded overlay exclusions. Owner-supplied critical bounding boxes lie inside every approved visible region outside UI; fail unresolved boxes rather than auto-detect/guess identity or anatomy.
- [ ] Render 320×700,375×812,390×844,440×956,667×375,844×390,956×440,1200×1600; both themes, agreed DPR and real/synthetic inset profiles. Include longest localized title/tags/date/location and larger text settings.
- [ ] Back/open buttons retain actual positions and targets. Portrait≥1024 behavior and landscape gutters tested separately.
- [ ] Capture cold-cache and warm-cache network events; selected source only, adjacent decode availability, no duplicate full-body downloads. Report 304/cache revalidation separately.
- [ ] Measure initial, neighboring and active-window payload versus agreed per-surface budget; record justified exceptions, browser/network/DPR.
- [ ] No image-induced layout shift or distortion; no embedded images/new heavy JS dependencies; preserve existing loading strategy and inspect build warnings.
- [ ] Check orientation changes, interrupted/rapid drags, short return, vertical scroll, links, indicators, picker and Bottom Navigation.

## Owner visual checks (cannot be certified by file metadata)

- [ ] Review athlete anatomy and bicycle wheels in final crops. Complete visibility is recommended, not an unconditional rejection rule; record owner-approved partial cropping instead of silently treating it as a defect. A schematic marker does not establish approval.
- [ ] Review logos/lettering and document owner-accepted decorative-branding cropping; no conflict with Back or open controls. UI text readability remains mandatory.
- [ ] Review landmark/geography visibility and reference consistency; record accepted partial cropping without treating illustrations as factual evidence.
- [ ] Equipment, posture, race discipline, non-drafting spacing where applicable, transitions and time-of-day lighting look plausible.
- [ ] Home text stays readable over gradients; review subject overlap with overlays/rounded corners and record owner-approved composition exceptions.
- [ ] Optimized WebP retains acceptable texture, lettering, skin/equipment detail and gradients at intended DPR.
- [ ] No unexpected crop, blank adjacent frame or unacceptable softness on orientation/series change.
- [ ] Physical iPhone Safari and Telegram Mini App review recorded, including device/insets and result. Emulation is not equivalent.

## Approval and STOP rules

- [ ] Owner approves FINAL rendered crop previews and exact source/optimized hashes, not just master composition.
- [ ] Delivery form complete; rights/reference provenance recorded; generated artwork identified as illustrative.
- [ ] If ratio/crop/identity/reference/artwork differs, STOP and report; no silent artistic cropping, regeneration, substitution or UI changes.
- [ ] Integration, Preview and Production authorized separately. Preserve rollback originals and archive; raw evidence not uploaded without authorization.


## CAL-03E — owner composition acceptance · 2026-11-28

Owner reviewed the CAL-03D gallery and **accepts current rendered compositions for all25 races for Preview preparation**:21 new illustrations +4 reuse mappings. No regeneration/redesign required. Preserve all three Kona alternatives (`kona-bike-lava`, `kona-swim-start`, `kona-finish-alii`). This supersedes earlier pending-composition statements; historical observations and approval snapshots are retained, not erased.

Accepted visual exceptions: partial athlete/equipment/wheel/landmark/architecture cropping; subject overlap with existing gradients; portrait/landscape/wide differences; generated decorative branding. Pennsylvania retains its illustrative clock and bib: neither is actual race-result evidence. Texas's511,976-byte largest WebP is an **accepted provisional performance exception**, subject to Preview loading checks. Generated scenes remain illustrative, not documentary evidence.

Still **PENDING**, not PASS: physical iPhone Safari and Telegram Mini App; DPR2–3 visual quality; increased text size; real-device landscape; Preview image loading/performance; remaining Kona alternatives on-device. Text readability, controls, image integrity, distortion and loading requirements are unchanged.

GO for the next consolidated candidate preparation from the artwork-acceptance perspective. No publication/deployment authorization; immutable package qualification remains blocked separately by CAL-04F.

[Collection acceptance record](../2027-artwork-acceptance.json). Do not tick pending device/performance checks on the strength of this composition decision.
