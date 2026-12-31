# 300W — Project Board

## CURRENT STATE

### CAL-08 — CLOSED / OWNER ACCEPTED

Documentation updated **2026-12-31 (Europe/Moscow)**; owner acceptance recorded **2026-12-30**. Owner explicitly accepted the Production Season Switch and reported checking Production on a **physical iPhone with no findings**. This closes CAL-08. Browser/app version and a separate Telegram session were not specified; do not infer separate Safari/Telegram test evidence. Technical observations below are from the December 30 release evidence, not fresh checks performed during this documentation task.

- **Production:** [300w.app](https://300w.app), version **1.1.0**, profile **production / primary season 2027**, notes «Добавлен сезон 2027». SHA `a51e1cb53173b811c6bd2b26373dff6bb6f6c58c`; deployment `c8e228d5-5ca2-4735-880a-cc8d6427ee81`; Worker version `b8af1289-8ded-466d-9d55-b7715ed54b92`, 100% traffic.
- **Preview:** accepted at the same SHA, version 1.1.0, profile preview2027 / 2027; deployment `5742f462-0866-4608-91f9-b0ca0113afad`, Worker version `72066881-4673-4a56-96e4-59954f7b8ffa`. Preserved during Production release.
- **Git vs deployment:** PR #35 regular merge produced the release SHA above, tree `d4a434a4072ecc712a3cf80a52210fd027243222`. Main/daily and the Production hotfix branch were not transitioned. Canonical documentation is accessed through GitHub `shyandrey/tri-app` at the identified `preview` documentation revision. Documentation-only commits may advance that branch beyond the deployed release SHA; use GitHub commit/PR metadata to establish publication identity. Documentation publication does not deploy the application or authorize further Git operations.

**Completed evidence:** fresh mandatory 18/18, canonical preflight, one Production upload and smoke PASS; live functional 71, Winter 24, gesture/history 14 and photo/artwork 5 checks PASS; 14 JS/CSS and 94 image hashes matched. Chrome viewport emulation and owner physical-iPhone acceptance are distinct evidence. 1170 athletes, 4676 results, Qatar 43 (20 women, 21 male finishers + 2 DNF), SOF W94.76/M93.72, final T100 TOP10 M/W, unchanged TRI Ranking and historical seasons 2024–2026 preserved; 25 events for 2027. Full-collection/source checks are distinguished from rendered UI coverage in the report.

**Permanent evidence/recovery:** `~/300W-Recovery/production/a51e1cb53173b811c6bd2b26373dff6bb6f6c58c/` contains `package/`, canonical `evidence/`, `closeout/REPORT.md`, `closeout/CHECKPOINT.md`, `closeout/RECOVERY.md`, screenshots and `history/`. Production manifest digest `d1c44ffc303209d1236d2b032c614d1bff28914055937fe7230ee8e89a1bb68f`; 812 package files verified. `PRESERVATION-MANIFEST.json` maps historical temporary paths to verified permanent copies. Evidence is local, not automatically available through GitHub/MCP.

Owner accepted the missing old local c9af package limitation conditional on retained rollback Worker `cbc16a12-fe4e-49db-9eff-15e783bbcd9e` availability and configuration compatibility; both checked before upload. Fresh D1 bookmark retained. No rollback/restore drill or D1 write; any recovery requires fresh checks and separate authorization. Original Keychain/Preview image-wait failures remain preserved; external image-wait defect corrected, exact historical timeout cause unproven. TECH-QA-01 historical failures remain FAIL, not waived or relabeled.

**Winter Edition:** automatic cutoff **12 January 2027, 00:00 Europe/Moscow**, exclusive (11 January 21:00 UTC), including application resume handling. Original appearance returns without deployment; no automatic enablement in subsequent years. This describes existing qualified behavior, not a new timer/service or a claim that the future cutoff has already occurred.

**Next action:** owner selects and authorizes the next task from the deferred backlog. [Deferred backlog](#cal-08-deferred-backlog) remains deferred; completing Season Switch does not start those tasks. No application, data, infrastructure, deployment or Git publication changes are authorized by this checkpoint. Earlier checkpoints below retain their original observation dates and superseded statuses.

### Historical CAL-08 Iteration 2 — pre-release checkpoint

Updated 2026-12-30. Owner accepted Preview2027 and Winter Edition and authorized a scoped local implementation/commit and qualification from `192321e742d73aa63794574de9b8b5cf9b100100`. Isolated checkout `/private/tmp/300w-cal08-production-candidate-20261230`, branch `task/cal08-production-season2027`. Production profile now selects 2027; profile name `production`, Preview profile, version 1.1.0 and approved release notes remain unchanged. This source change is **not deployed**. Related tests retain explicit 2026 historical scenarios and independently pinned 2027 expectations. The localization guard retains its original historical SHA256 through exactly three previously approved DATA-QA-01 provenance projections; no registry/data changes.

Mandatory gate18/18PASS; postcommit extended168/168PASS; Production browser14/14PASS; Winter71 and functional70 local checksPASS. Preview browser qualification remains in progress; final evidence records completion without a recursive documentation commit. Consolidated diagnostics added narrow Production2027 expectations to historical CAL-03A/B2/C browser contracts; B2/C PASS. Three non-gating photo-contract failures and the CAL-03A obsolete zero-artwork assertion reproduce on the unchanged approved baseline; all four retained as FAIL, no out-of-scope correction. Exact local commit, complete results and review bundle are recorded in `/private/tmp/300w-cal08-iteration2-evidence-20261230/REPORT.md`. Do not infer PASS from this checkpoint. Baseline guard failure and previous release failures remain evidence. Next action after qualification: independent candidate review and separate Git publication/deployment authorization.

Environment observations from CAL-08 Iteration 1, **2026-12-30 10:45 Moscow** (not a new deployment check): Production remains `c9af21c8b383454d4c39d96111bd74c82f11aab6`, version 1.0.1 / season 2026; Worker version `cbc16a12-fe4e-49db-9eff-15e783bbcd9e`. Preview serves accepted `192321e742d73aa63794574de9b8b5cf9b100100`, version 1.1.0 / preview2027. Production hotfix contents have been reconciled into Preview despite divergent Git ancestry. Main/daily checkout remain unchanged. Previous c9af local immutable package is unavailable in inspected recovery locations; retained Cloudflare Worker version is the identified rollback candidate, subject to fresh checks before any deployment. D1 recovery is separate from static/Worker rollback.

DATA-OPS-01/02, QA-ARCH-01, DEV-TOOLS-01, TECH-RELEASE (early artwork-original availability check), Dev Bridge qualification and infrastructure closeout remain deferred. Physical iPhone/Telegram QA remains separately pending; preserve owner Preview acceptance. No push, PR, merge, deployment, actual Season Switch, infrastructure or credential change is authorized by this local checkpoint. Earlier entries below are historical milestones with their original observations, not current environment state.

### Earlier current-state records (preserved history)

### UI-NY-01 — Iteration 2 · local QA PASS / visual review pending

Updated/evidence observed **2026-12-30**. Iteration 1 independent review **PASS** (owner report); its archive, manifest and evidence preserved. Existing isolated checkout `/private/tmp/300w-ui-ny01-20261229`, branch `task/ui-ny01-winter-edition`, unchanged HEAD/base `4ac84682eda94e68e56cdd11b0c03a5bde5c2d0e`. This is a local **uncommitted, unpublished, undeployed** revision, not a Preview release.

Iteration 2 reuses the Home garland on **Calendar, Athletes and More only**, at0.65 opacity, with shallow10px decorative top strip and no ornaments. It scrolls with the document;no header/content height changes. Safe-area insets clip the strip rather than move it onto text or controls. Home and snowflake rendered markup are byte-identical to reviewed Iteration1;existing CSS retained,SVG assets and lifetime code unchanged. Detail/rankings/Feedback pages retain snowflakes only. Expiry remains **2027-01-12 00:00 Europe/Moscow**,exclusive,with foreground/resume checks and no annual recurrence.

Qualification: **4/4 unit/initial-graph tests PASS**;Preview2027 build/App+Worker typechecks,targeted lint,diff-check PASS. **71 browser assertions +5 pointer/swipe/safe-area checks PASS**. Widths320/390/440/1024;all four main pages captured before/after/expired,with no intersections or geometry/scroll shifts. Search,filters,carousel,Back,bottom navigation,reduced motion and cutoff covered. Initial JS **297,814 /300,000 bytes** (+265vsIteration1;5initialJS requests unchanged). No new assets,dependencies or external requests. Physical iPhoneSafari/Telegram **NOT RUN / pending owner testing**;prior landscape evidence retained for unchanged Home.

Review URL **http://127.0.0.1:5188** (Preview2027). Updated review bundle,comparison gallery and Continuous Handoff: `/private/tmp/300w-ui-ny01-evidence/iteration2/REPORT.md`. Next: **owner visual acceptance and independent review**. No commit/push/PR/deploy,sports/routing/profile/version changes,DevBridge transition or SeasonSwitch authorized. Earlier broader Project Board entries retain their original observation dates;this local checkpoint is not publication.


Updated **2026-12-19 (Europe/Moscow)**. Local, uncommitted checkpoint; not GitHub publication or deployment. Git refs were observed December 19; environment identities below retain December 15 evidence, not fresh live checks.

### Environments and accepted source

- **Production2026 — OWNER ACCEPTED:** Worker `tri-app`, version 1.0.1, SHA `c9af21c8b383454d4c39d96111bd74c82f11aab6`; deployment `6ca733ef-b41a-491f-98e7-8641864e2469`, Worker version `cbc16a12-fe4e-49db-9eff-15e783bbcd9e`. Qatar 43 results, verified dates/SOF and final T100 TOP10 M/W accepted. Original canonical HTML-integrity smoke **FAIL retained**, subsequent separate verification **PASS**, initial root cause **undetermined**. Physical Safari/Telegram QA remains PENDING. Source evidence: `/private/tmp/300w-t100-production-release-20261215/OWNER-ACCEPTANCE.md` and `postdeploy-diagnosis/REPORT.md`.
- **Preview2027:** retained observed release `d0afedc5086dbc005becd7deed251e11e5f089b9`, version 1.1.0 / primary 2027. Fresh remote preview matches that SHA; remote main remains `23c5e52e8c0ccec1dea29cd94d6185568ec4543a`. Neither branch identifies a new deployment. Daily checkout unchanged.
- CAL-07E and Context Continuity completed. CAL-06 Design C selected, reviewed and merged through PR #31 (head `d171fe5538cdc189a672342641c769ba9c1c8b6d`, merge `d0afedc…`); recorded original local QA 20/20 plus browser/build/typecheck/lint. CI workflow NOT RUN. Owner reports Firefox/Safari carousel display/swipe correct; Telegram initially showed old interface, physical Telegram QA PENDING.

### DATA-QA-01-FIX-03 — release qualification corrections (local)

Updated/evidence observed **2026-12-27**. Isolated checkout `/private/tmp/300w-dataqa01-provenance-20261227`, branch `task/dataqa01-provenance`, starting commit `fa54f4c9d246f5587e149def3d58b26960fc15a4`. Owner authorized bounded loading/test-contract corrections and a local qualification commit; **push/PR require independent review**. Historical failures, packages and preceding commits are preserved.

Measured original initial JS closure: 308,738 raw bytes in both profiles (limit remains 300,000). More/Feedback now load only on explicit route navigation; Home/Calendar and sports boundaries remain intact. Browser contracts explicitly verify requested profile against `season.json`, retain the October 2026 three-upcoming-race scenario, and use the hash-pinned approved 2027 calendar inventory. Accepted Roth changes account for 25 historical season cards and 27 cards per older archive. Catalog display expectation is 1,170, not 1,167. No data, ranking, dependency or release-policy change.

Precommit qualification: 18/18 mandatory groups PASS, 78/78 targeted preservation/profile tests PASS, affected Preview Calendar and code-splitting browser checks PASS. Clean commit `bb442d5` qualified 18/18 mandatory and 14/14 Preview browser groups. Production code splitting PASS; Production Calendar exposed a test-only expectation defect (same-primary selection preserves absent optional season). Corrected profile-specific state expectation passed all four Production widths; original FAIL retained. Final scoped test/doc follow-up preserves runtime and the first local commit; rerun affected Preview Calendar and mandatory gate, reuse unchanged browser groups by identity. Final verification IN PROGRESS; exact results and final commit identity belong in `/private/tmp/300w-dataqa01-fix03-evidence/REPORT.md` and the external Continuous Handoff. Independent safe checks continue after individual failures; no failed/BLOCKED item becomes PASS. **DATA-OPS-01:** complete mandatory qualification before publication, batch independent diagnostics, and keep explicit profile contracts. Physical Safari/Telegram QA remains PENDING; DATA-OPS-01/02 and DEV-TOOLS-01 deferred, Dev Bridge PAUSED, CAL-08/Season Switch HOLD. Next: finish both-profile affected checks, all 18 mandatory and 14 Preview browser groups, freeze review archive; stop for independent review. No deployment or remote publication authorized.

### DATA-QA-01 — provenance normalization and historical test compatibility

Updated/evidence observed **2026-12-27**. Base `preview@af98ce4f573fb9600129e99e33e7fe1ba1e8be0f`; isolated branch `task/dataqa01-provenance`. PR32 is merged; earlier reviewed UI-QA checkpoints below are preserved history, not current publication status.

Exactly three registry object provenance values normalized to the existing `generated-reviewed` contract: Sara Sandrini / Сара Сандрини (20018, IT), Brooke Gillies / Брук Гиллис (20016, GB), Enzo Bourdon / Энцо Бурдон (20017, FR). **Previous value for each: `Owner approved DATA-05B, 2026-11-15`.** Recorded approval reference preserved: DATA-05B local integration,2026-11-15, [canonical Dubai evidence](audits/data05-dubai-t100-2026.md#data-05b--local-integration-2026-11-15), introduced in commit `90288ae` (full identity in operational evidence). That record explicitly identifies the approved Russian names/IDs/countries and reviewed identities. No new name approval, inference or identity change; metadata normalization only.

Targeted QA: structured audit and unchanged release-policy interpretation PASS; complete runtime profiles/results/standings/ranking hashes unchanged. Existing targeted tests27PASS/1FAIL: test-current-athletes Wave C historical countries expects3US rows but sees4; identical failure reproduced on unchanged af98ce4 baseline. This pre-existing failure is preserved in operational evidence. Owner subsequently authorized a narrow test correction: retain original reviewed IDs2491/3788/4461 and three US assertions, independently assert accepted Dubai ID4633 / t100-dubai-2026 / athlete10235 / US / DNF with exact available splits and no invented finish. Other Wave C cases/ranking assertions unchanged. Corrected targeted QA28/28PASS; structured audit/release-policy interpretation PASS and runtime equivalence retained. Full mandatory release qualification on the clean exact candidate commit is required before remote publication. The first attempt passed10groups and stopped at sports-loader stale totals1167/4592. Owner authorized only1170/4676 normalization, grounded in accepted Dubai/Qatar evidence, plus full canonical catalog/linked-result equality; resource initialization/retry/ranking assertions retained. Batch diagnosis now continues independent safe checks after individual failures, without additional corrections. Any mandatory failure blocks remote publication. **DATA-OPS-01 retrospective:** require complete mandatory qualification before publication and consolidate independent failures, distinguishing baseline/stale assertions, regressions and environmental blockers; never silently waive failures. Owner authorized this narrow correction, targeted QA, scoped commit/push/PR into preview; merge/deployment remain separate. Publication and actual QA outcomes are recorded in the PR and external Continuous Handoff to avoid self-referential commits. No audit/allowlist change or catalog regeneration. Profiles/names/IDs/countries,4676 results, standings and ranking must remain identical.

Previous exact-SHA Preview package `af98ce4…`, digest `43a308abc82cfb726a29866d8383dc6e63d03f922e09291424c40c436f98180a`, and athlete-audit FAIL evidence are retained unchanged; that package cannot serve another SHA. After independent review and separately authorized merge, prepare a new exact-SHA package and pass canonical gates before any deployment. Three legacy artwork checks remain BLOCKED/non-mandatory; physical iPhone Safari/Telegram QA PENDING. DATA-OPS-01/02 and DEV-TOOLS-01 deferred, DevBridge qualification PAUSED, Season Switch HOLD.

### UI-QA-01 + DATA-SYNC-01 / FIX-02 — LOCAL IMPLEMENTATION / REVIEW READY

Checkout `/private/tmp/300w-uiqa01-datasync01-20261219`; branch `task/uiqa01-season2027-final`; base/HEAD `d0afedc5086dbc005becd7deed251e11e5f089b9`, base tree `97a16b353196974e463def78c0fd38769c582f54`. Dirty candidate; scope/hashes, full diff, commands, logs and screenshots: `/private/tmp/300w-uiqa01-fix02-evidence/REPORT.md` and `manifest.json`. Previous blocked evidence retained separately.

- **FIX-01 PASS:** exact ordered 87 original Kona editions reconstructed from revision `954310b…`; original SHA256 expectation unchanged. Exact approved Preview 112-edition reference independently protects 25 new editions. Validated projections cover 60 designations, Spain 2025 venue and existing Dubai/Kona/Qatar approved fields. Positive clean-Preview and candidate controls plus intended mutation rejections passed. Historical standings-index hash also retained through exact approved CAL-06 season-extension projection.
- **FIX-02 PASS (local):** Calendar and detail display Qatar «11 – 12 декабря 2026» from unchanged verified professionalDates. Presentation helper retains event start/dateISO and explicit longer dateEndISO; Home/Calendar keep the event ongoing through December12 Moscow time. No sports data, IDs, historical hashes or ranking-clock changes. Independent FIX-01/data/UI review accepted; former Qatar screenshots superseded by nine FIX-02 captures.
- **DATA-SYNC-01 implemented:** all 4,676 result rows and both final T100 tables match accepted Production; 1,170 athletes and first 4,633 results preserved. Qatar 20 W finishers / 21 M finishers / 2 M DNF, dates W Dec11/M Dec12, SOF94.76/93.72. No live refetch, import/apply or athlete additions. Only Qatar historical edition changed. 25/25 2027 editions and 811 protected files unchanged; TRI formula and full sorted ranking match accepted Production. Dataset clock `2026-12-11T12:00:00.000Z`.
- **UI-001 implemented:** nearest chronological Showcase race displays «Следующая»; «Сегодня!»/«Завтра» and other «Скоро» labels retained, independent of slide rotation.
- **UI-002 preserved:** unchanged Design C; browser swipe/snap, tap, keyboard/focus, filters/archive/Back, reduced motion and missing-scrollend fallback verified at390/440/1024px.
- **UI-003 implemented:** official Roth circle/heart vector paths, red #E30613, UI accent #FF3542; consistent cards for2024–2027 and detail/Showcase accents. Photographic banners and IM/T100 assets preserved; provenance beside SVG. **Release usage restriction:** official Roth logo is permitted for private/editorial use only; commercial use is not allowed by the cited official press-page terms. Reassess permission before any commercial release; provenance retained.

FIX-02 QA: **146/146 affected regressions PASS**,18 browser assertions and9 screenshots at390/440/1024; one Preview2027 build/App+Worker typechecks, targeted lint and diff-check PASS. Existing accepted evidence reused: 276 selected regressions PASS; separate clean-Preview guard18/18; 54 UI smoke checks PASS; controlled-date Showcase and carousel suites PASS. Preview2027 build/App+Worker typechecks, targeted lint and diff-check PASS. Results audit0 errors/0 warnings; athlete audit retains3 known localization-provenance issues. Browser tests are Chromium/CDP emulation, not physical Safari/Telegram acceptance. Four unchanged clean-diff guards remain **PENDING POST-COMMIT** (no commit authorized). Three legacy artwork-generation checks **BLOCKED** by unpublished PNG originals/unavailable historical Git objects; current accepted artifact preservation independently verified. Existing >500kB chunk warning retained. No claim of an all-green release gate.

### Next actions and authorization boundaries

Independent source/UI review, owner visual acceptance and physical Safari/Telegram QA; separately authorize publication, then rerun retained clean-tree guards. No deployment until a separately approved exact-SHA request and immutable release gates. **CAL-08 / Season Switch HOLD.** Reconciliation is local; neither Preview acceptance nor Qatar closure authorizes switching Production.

Dev Bridge5F.3C accepted; **5F.4 PAUSED**, MCP candidate/source-switch qualification incomplete. **DEV-TOOLS-01:** evaluate native ChatGPT macOS capabilities before resumption. OPS-BACKUP-01/infrastructure closeout deferred. **DATA-OPS-01 after Season Switch:** simplify import/release workflow; include this pre-existing historical-test incompatibility, snapshot-vs-current state and clean-tree guard evidence. **DATA-OPS-02 after Season Switch:** assess owner screenshots → ChatGPT extraction → shared canonical validation/application, without invented data or approval bypass. DATA-QA-01 localization provenance remains open.

Allowed scope ends at local review preparation: no commit/push/merge, Production or Preview deployment, Season Switch, D1 mutation, dependency/infrastructure change or daily baseline transition. [Agent rules](../AGENTS.md), [sports workflow](HOWTO-UPDATE-SPORTS-DATA.md), [release gate](deployment-cloudflare.md), [season policy](season-transition-2026-2027.md), [handoff rules](#maintenance-rules).

## Historical checkpoints

## UI-QA-01 initial BLOCKED checkpoint — superseded by FIX-01

Updated **2026-12-19 (Europe/Moscow)**. Local, uncommitted checkpoint for UI-QA-01 + DATA-SYNC-01; not published or deployed. Git heads observed December 19; environment identities below are retained December 15 release evidence, not fresh live checks.

### Environments, accepted work and release boundaries

- **Production2026 — OWNER ACCEPTED:** `tri-app`, version 1.0.1, release `c9af21c8b383454d4c39d96111bd74c82f11aab6`. Deployment `6ca733ef-b41a-491f-98e7-8641864e2469`, Worker version `cbc16a12-fe4e-49db-9eff-15e783bbcd9e`. Qatar has 43 results (20 W finishers, 21 M finishers, 2 M DNF), verified gender dates/SOF and final official T100 TOP10 M/W. Original canonical HTML-integrity smoke **FAIL is preserved**; subsequent separate byte/asset and functional verification passed. Initial failure root cause remains undetermined. Physical Safari/Telegram QA remains pending. Owner acceptance and detailed evidence: `/private/tmp/300w-t100-production-release-20261215/OWNER-ACCEPTANCE.md` and `postdeploy-diagnosis/REPORT.md`.
- **Preview2027:** retained December 15 observation `d0afedc5086dbc005becd7deed251e11e5f089b9`, version 1.1.0 / primary 2027. Remote preview independently matches this SHA on December 19. Remote main remains `23c5e52e8c0ccec1dea29cd94d6185568ec4543a`. Git integration is distinct from deployment; no live checks/deployment in this task.
- CAL-07E and Context Continuity publication are completed historical work. CAL-06 Design C was owner-selected, reviewed and merged by PR #31 (head `d171fe5538cdc189a672342641c769ba9c1c8b6d`, merge `d0afedc…`); recorded local QA: 20/20 regressions, browser/build/typecheck/lint. CI workflow execution NOT RUN. Owner reports correct Firefox/Safari carousel display/swipe; physical Telegram remains pending, including initial stale-interface observation.
- **CAL-08 / Season Switch HOLD.** Qatar Production acceptance does not switch seasons. Reconcile accepted 2026 data/tooling into Preview, qualify, then obtain a separately approved exact-SHA release request. No automatic release, retry or rollback.

### UI-QA-01 + DATA-SYNC-01 — BLOCKED, partial local candidate

Checkout `/private/tmp/300w-uiqa01-datasync01-20261219`; branch `task/uiqa01-season2027-final`; base/HEAD `d0afedc5086dbc005becd7deed251e11e5f089b9`, tree `97a16b353196974e463def78c0fd38769c582f54`. Separate local clone; daily, legacy, existing candidates and Production uncommitted Board retained.

- **DATA-SYNC-01 partial implementation:** inspected all 28 Production-delta files from `a0dc39d…` to `c9af21c…`. Applied scoped diffs; adapted ProfessionalDates and Qatar SOF into existing Preview model without replacing 2027 fields. No live sports fetch or new import/apply. 93 focused tests: **92 PASS / 1 FAIL**. Clean original Preview independently reproduces the same Kona historical-edition hash mismatch. Existing guard hashes 112 Preview editions against an older historical contract; no hash replacement or assertion weakening performed.
- Bounded comparison PASS: all results equal accepted Production; profiles and first 4,633 results preserved; only Qatar edition changed (date label, professionalDates, gender, SOF); 25/25 2027 editions and 811 protected files unchanged, including artwork, carousel, ranking formula, profiles and metadata. This is not complete qualification.
- **UI-001 NOT IMPLEMENTED:** nearest upcoming Showcase presentation change pending. **UI-002 preserved**, six focused Calendar tests passed within the 93-test run; fresh browser interaction checks NOT RUN. **UI-003 NOT IMPLEMENTED:** official Challenge Roth logo ZIP obtained from official press/media page; vector exists, extraction/branding integration and visual review pending. No approximate emblem substituted.
- Build, full audits/regressions, browser checks/screenshots NOT RUN after historical-integrity STOP. Evidence: `/private/tmp/300w-uiqa01-datasync01-evidence/REPORT.md`; complete diff, hashes and logs retained externally.

### Roadmap / next action

Review the precise historical-test conflict and approve a narrowly scoped historical projection/fixture correction preserving original fixed hashes and independently protecting all 25 new editions; do not bless a current-output replacement hash. Then resume local UI work and complete QA. Current candidate is **NO-GO for publication/deployment**.

Dev Bridge 5F.3C accepted; **5F.4 PAUSED**, candidate MCP/source-switch qualification incomplete. **DEV-TOOLS-01:** evaluate native ChatGPT macOS capabilities before resumption; no infrastructure operations authorized. **DATA-OPS-01/02 after Season Switch:** simplify import/release workflow; assess owner screenshot → ChatGPT extraction → shared canonical validation/application, without inferred sports data or bypassing approvals. OPS-BACKUP-01/infrastructure closeout deferred. Existing DATA-QA-01 localization provenance observations remain unresolved.

Authorization: local implementation/docs/tests/review only. No commit/push/merge, Production changes, deployment, D1 mutation, dependency or infrastructure change, daily baseline transition, or Season Switch. [Agent rules](../AGENTS.md), [sports workflow](HOWTO-UPDATE-SPORTS-DATA.md), [manual release gate](deployment-cloudflare.md), [season policy](season-transition-2026-2027.md), [handoff rules](#maintenance-rules).



## Historical CURRENT STATE — published December 7 checkpoint

Updated **2026-12-07 (Europe/Moscow)**. Deployment observations below are **2026-12-04 CAL-07E evidence**, not fresh live checks. Git heads were read on December 7. Task records and checks never authorize publication or deployment.

### Environments and Git

| Environment | Version / primary season | Recorded deployed SHA |
| --- | --- | --- |
| Production — `tri-app`, https://300w.app | 1.0.1 / 2026 | `a0dc39d09abcfa817df6b2887f21ad13f7d2b09a` |
| Preview — `tri-app-preview`, https://preview.300w.app | 1.1.0 / 2027 (`preview2027`) | `7f842575cd5a668cc3943c372f571a57841ee552` |

Remote `preview` is `7f842575cd5a668cc3943c372f571a57841ee552` (PR #29 merged). Remote `main` and clean daily checkout `~/Projects/300W` remain `23c5e52e8c0ccec1dea29cd94d6185568ec4543a`. **Neither a branch name nor current Git HEAD identifies a deployed environment.** Production is an earlier approved release; Preview contains prepared 2027 work. Select task-specific source/environment only with owner direction; no daily baseline transition is authorized. Existing practice remains scoped publication into `preview` and separately authorized exact-SHA manual releases, not automatic deployment on merge.

### Accepted work and remaining dependencies

**CAL-02–CAL-07E completed:** implemented, reviewed, committed and deployed to Preview; owner accepted 12/12 iPhone Safari/Telegram checks. This does not mean deployed to Production. Scope includes 25 calendar events (16 IRONMAN Pro Series, 8 T100, 1 Roth), historical editions/results, 25/25 Showcase artwork, explicit season profiles and compact dates. Preview public text: «Добавлен сезон 2027». [CAL-04F evidence](audits/cal04f-stable-baseline-and-consolidated-candidate.md) and [CAL-06 source follow-up](audits/cal06-t100-2027-fact-check.md) retain detailed limitations.

**CAL-08 — HOLD:** import and verify official Qatar T100 2026 final results and final TOP 10 M/W standings; preserve IDs, positions, points and ties; verify 2026 completeness and ranking outputs under the existing formula. Then reconcile final 2026 data/hotfixes with prepared 2027 code and review the exact prospective release. No season switch based on race completion or date.

Outstanding: Gold Coast 2027 PRO date/gender and Saudi April/November championship details; DATA-QA-01 localization provenance for Sara Sandrini, Brooke Gillies and Enzo Bourdon; scalable Calendar picker for 2028; independent backup/restore work (OPS-BACKUP-01 deferred); future CI/CD separately scoped. Older backlog requires reconfirmation; do not invent facts or close findings silently.

### Release gate and active workstream

Production 2026 → 2027 requires a separate **Deployment Request and explicit Owner Approval** naming SHA, version, environment/Worker, change scope, profile, Preview QA, 2026 closure, preflight requirements, risks and rollback candidate. Only then fresh preflight and one manual upload. Preview acceptance, CI PASS and Git merge are not authorization. No automatic retry, rollback or fallback. [Manual release/season gate](deployment-cloudflare.md#season-2027--mandatory-manual-production-release-gate); [sports workflow](HOWTO-UPDATE-SPORTS-DATA.md).

Dev Bridge Standard v0.5.0 provides approved direct read-only daily-source review; Lite v0.2.0 is synthetic-only. Manual selection; no automatic downgrade. Remote 5D and focused 5E pagination accepted December 6; no fresh runtime verification here. Committed canonical docs come from GitHub at an identified revision; MCP is for approved live local source, not a complete documentation mirror.

**Current Focus — OPS-MCP-05B.5F.1:** documentation publication / PR REVIEW PENDING. Owner approved the seven-file scope for commit, push and PR into `preview`; **merge is not authorized**. Task branch `docs/context-continuity-5f1`, base `7f842575cd5a668cc3943c372f571a57841ee552`, isolated candidate `/private/tmp/300w-context-continuity-20261207`. The PR/commit record supplies the resulting revision; no self-referential SHA is required here. Baseline transition remains suspended.

Pending owner decisions: independent ChatGPT PR review, then separate merge approval; future task-specific source baseline; Qatar data preparation/publication scope; later CAL-08 release identity/profile and deployment approval. **Next acceptance:** after an authorized merge, a new ChatGPT conversation must initialize from GitHub's current `preview` README, this CURRENT STATE and AGENTS, identifying both environments, source revision, next task and authorization limits. Until merge, new chats must distinguish published docs from this PR. No CAL-08 or daily-checkout transition.

Supporting operational evidence: local **CAL-07E Release Closeout and Production Handover**, dated December 4, retained beside the clean CAL-07 checkout under `~/300W-Candidates/cal04f-consolidated/.cal05a-postmerge/cal07e-closeout/CAL-07E-closeout.md`. It is unpublished evidence, not a GitHub document. Request it if needed; do not reconstruct it from old board checkpoints. [Developer handbook](maintenance-developer.md), [owner handbook](maintenance-owner.md), [version policy](versioning.md), [recovery](recovery-storage.md).

### OPS-MCP-05B.5F.1 — documentation checkpoint

2026-12-07 · IMPLEMENTED / OWNER-APPROVED SCOPE / PR REVIEW PENDING. Seven Markdown files only, on `docs/context-continuity-5f1` from the base above. Commit and PR metadata identify publication progress and exact revision externally; this entry does not assert merge or new-chat acceptance. Qualification: scoped diff/whitespace, added local references and initialization checklist; build/browser/security suites NOT RUN (documentation-only). Earlier local qualification remains in `/private/tmp/300w-context-continuity-20261207-review/CONTEXT-DOCUMENTATION-QUALIFICATION.md`; final qualification belongs in the PR description. Next: independent review → explicit owner merge approval → new-chat Context Initialization acceptance. Runtime changes, baseline transition and Season Switch remain unauthorized.



The entries below retain original observation dates and scope. CURRENT STATE above supersedes conflicting current-status wording; historical authorization never grants a new action.

Приоритеты: **P0** — критический инцидент; **P1** — ближайший приоритет; **P2** — плановая работа; **P3** — улучшение без срочности.

## CAL-06.2 — READY FOR FINAL OWNER REVIEW (LOCAL), 2026-12-01

Owner approved the CAL-06 visual review. Compact localized dates now share one formatter, and Gold Coast displays «20 – 21 марта» in Showcase, Home and Calendar on the refreshed localhost review server. Focused regressions, typechecks and lint passed. Calendar data and version 1.1.0 were preserved. Git publication and release preparation await explicit owner authorization.

## CAL-06 — READY FOR OWNER REVIEW (LOCAL), 2026-12-01

Local candidate `1.1.0` from deployed Preview SHA `c9bb826` on `cal06-season2027-refinement`. Date and category presentation, Calendar season segments, and 2027 standings availability work passed both profile builds, app and Worker typechecks, lint, 103 focused tests, and Chromium browser checks. The [T100 fact-check](audits/cal06-t100-2027-fact-check.md) records the Gold Coast PRO gaps and April/November Saudi Arabia entries. Calendar and sporting data were preserved.

Landscape overlap clears with ordinary scrolling and the Calendar control remains reachable. Physical iPhone Safari and Telegram acceptance remains open. Replace Calendar's segmented control with a scalable season picker when 2028 is added. Git publication and deployment require separate authorization.

## CAL-04F — LOCAL QUALIFICATION PASS / PUBLICATION REVIEW, 2026-11-28

Stable pre-CAL fixture87 historical rows,8/8 URL checks in dirty/staged/clean disposable states;168 targeted tests qualified,Production2026/Preview2027 builds and short browser smoke PASS. Preserves CAL-DATA-01/CAL-03D/E; four recovery packages hash-verified. Original PNGs/gallery excluded from publication. Local candidate qualification only: final immutable package requires a separately approved committed SHA. No candidate commit or publication. [Qualification report](audits/cal04f-stable-baseline-and-consolidated-candidate.md).

## CAL-03D — INTEGRATED (LOCAL) / COMPOSITIONS ACCEPTED VIA CAL-03E, 2026-11-28

21 owner-approved illustrative PNGs +63 WebP variants integrated;4 reuse mappings retained;25/25 coverage,zero neutral fallbacks. Integrity/mapping/Showcase tests and one build PASS;400 responsive renders (with48 corrected Chrome carousel captures),25 navigation checks,zero runtime errors. Gallery and per-race crop/branding/performance concerns are recorded in the audit. Owner composition acceptance recorded by CAL-03E below; device/loading QA remains pending. [Integration audit](audits/cal03d-artwork-integration.md). No publication/deployment; CAL-DATA-01 corrections preserved.

## CAL-03E — owner composition acceptance · 2026-11-28

Owner reviewed the CAL-03D gallery and **accepts current rendered compositions for all25 races for Preview preparation**:21 new illustrations +4 reuse mappings. No regeneration/redesign required. Preserve all three Kona alternatives (`kona-bike-lava`, `kona-swim-start`, `kona-finish-alii`). This supersedes earlier pending-composition statements; historical observations and approval snapshots are retained, not erased.

Accepted visual exceptions: partial athlete/equipment/wheel/landmark/architecture cropping; subject overlap with existing gradients; portrait/landscape/wide differences; generated decorative branding. Pennsylvania retains its illustrative clock and bib: neither is actual race-result evidence. Texas's511,976-byte largest WebP is an **accepted provisional performance exception**, subject to Preview loading checks. Generated scenes remain illustrative, not documentary evidence.

Still **PENDING**, not PASS: physical iPhone Safari and Telegram Mini App; DPR2–3 visual quality; increased text size; real-device landscape; Preview image loading/performance; remaining Kona alternatives on-device. Text readability, controls, image integrity, distortion and loading requirements are unchanged.

GO for the next consolidated candidate preparation from the artwork-acceptance perspective. No publication/deployment authorization; immutable package qualification remains blocked separately by CAL-04F.

[Acceptance record](design/2027-artwork-acceptance.json) · [Audit and CAL-04F root cause](audits/cal03d-artwork-integration.md#cal-04f--separate-test-baseline-blocker).

## CAL-DATA-01 — DONE (LOCAL) / OWNER REVIEW, 2026-11-28

Official IRONMAN schedule:16 editions2027, approved dates/geography/designations; Tours June6, Mont-Tremblant June20. Duplicate official HTML table still lists June21: owner-approved June20 retained explicitly. No T100/Roth/history/IDs/artwork/profile changes. [Source audit](audits/cal-data01-ironman-2027.md). 31/31 focused tests PASS; one Preview2027 build/typecheck, targeted lint/diff PASS;1170 athletes/4633 results unchanged. Separate source qualification/publication/deployment required; CAL-04F regression-baseline blocker remains outside this task. No package modification.

## SEASON-2027 — Preparation & Release Pipeline

Актуальный локальный checkpoint: 2026-11-21. Не означает публикацию или Production readiness.

| Task | Status | Scope / условия |
| --- | --- | --- |
| CAL-02A/B | DONE (LOCAL) | 25 гонок: 16 IRONMAN Pro Series, 8 T100, 1 Challenge Roth; 19 reused competition identities / 6 new (плюс canonical IRONMAN Worlds entity record без миграции исторических IDs). Исторические редакции сохранены. Предыдущая квалификация: 52 targeted tests PASS, build/typecheck и browser smoke PASS. Не опубликовано. |
| CAL-02C | IN PROGRESS | Completeness audit; official source verification, рабочие даты/gender, недостающие поля и presentation readiness. [Локальный аудит](audits/cal02c-dataset-readiness.md) подготовлен; проверка официальных данных ещё не завершена. |
| CAL-03 | PLANNED | Карточки всех 25 событий, изображения/artwork, Home Showcase 2027, навигация сезонов и visual consistency; явное управление сезонной видимостью. |
| CAL-04 | PLANNED | Git publication после Owner Approval; один manual Preview deployment; browser smoke и owner Telegram Mini App QA. |
| T100-2026-FINAL | PLANNED | Официальные Qatar 2026 results, T100 standings и итоговая integrity verification сезона 2026. |
| CAL-05 | PLANNED | Production season switch после Qatar 2026 final: полные данные 2026, approved Preview QA, отдельный Deployment Request и явное Owner Approval. Завершение гонки не запускает deployment. |
| OPS-BACKUP-01 | DEFERRED | Вернуться после завершения pipeline подготовки сезона 2027; никаких backup operations сейчас. |

### CAL-03A — DONE (LOCAL), 2026-11-21

Explicit Production default 2026 / opt-in Preview profile 2027, shared Calendar/Home configuration; neutral master-based edition titles and safe edition artwork lookup. No date-driven primary-season promotion. 33 targeted tests plus image-resolution regression PASS; build/typecheck, targeted ESLint, diff check and 390/1024 browser smoke PASS. [Implementation and qualification](audits/cal03a-season-card-integrity.md). CAL-03 overall remains PLANNED/in preparation: CAL-03B artwork approval and CAL-04 package-profile qualification remain. No Git publication/deployment.

### CAL-03B1 — DONE (LOCAL AUDIT), 2026-11-22

[25-race artwork inventory and reuse plan](audits/cal03b-artwork-inventory.md): 0 REUSE SAFE / 4 REVIEW / 21 NEW candidates; all25 retain neutral fallback pending owner content/provenance/crop approval. Ten local race originals inspected, no image or runtime mapping changes. CAL-03B2 artwork implementation requires separate scope approval; no publication/deployment.

### CAL-03B2 — DONE (LOCAL), 2026-11-22

Owner decision supersedes B1 classifications: 15 USE APPROVED / 10 NEW / 0 owner-level pending. Four suitable local reuse sets found, 11 approved uses lack local assets. Exact-edition mappings, first-class Roth calendar/history/ranking checks and explicit Preview release-profile qualification implemented. 65 targeted tests PASS, two necessary profile builds PASS, Chrome390/1024 functional smoke PASS; mobile Qatar title clipping remains a visual follow-up. [Report and remaining artwork gaps](audits/cal03b2-preview-readiness.md). No artwork generation/download, Git publication or deployment authorized.

### CAL-03B2 — artwork contract addendum (LOCAL), 2026-11-22

[10 NEW briefs](design/2027-artwork-briefs/README.md) prepared using owner-approved Guidelines v1.0/template/checklist. Roth included in Home and Card crop review. Final rendered portrait/landscape/tablet crops and exact revisions require owner approval; none supplied or approved yet. Current Home remains one source with resolution variants. If a composition cannot preserve anatomy/geography outside UI overlays in every crop, STOP and request a separate Home art-direction decision. No image generation, mapping/code changes, Git publication or deployment in this addendum.

### CAL-03C — DONE (LOCAL), 2026-11-22

Qatar Final clipping fixed with ordinary inline title flow and word wrapping; full title retained. Qatar +70.3 Worlds regression at320/375/390/440/1024 PASS; card heights230/245 unchanged. Build/typecheck, targeted ESLint and diff check PASS. Artwork/season settings preserved. This supersedes the mobile-title follow-up in the CAL-03B2 historical checkpoint. [Root cause and evidence](audits/cal03b2-preview-readiness.md#cal-03c--qatar-title-follow-up-2026-11-22). Local only; no publication/deployment.

### CAL-04A — QUALIFIED WITH BLOCKER (LOCAL), 2026-11-22

68 targeted tests, two profile builds,32-file ESLint and consolidated390/1024 Chrome smoke PASS. Exact55-file proposed scope and master/runtime/artwork matrices recorded. **NO-GO publication unchanged:**18 unverified2027 Stats PTO URLs synthesized in normalized editions; explicit provenance guard/review required. Artwork gaps alone are not technical blockers. [CAL-04A report](audits/cal04a-release-candidate-qualification.md). No Git publication/deployment.

### CAL-04B — DONE (LOCAL), 2026-11-22

2027 inferred URL guard implemented:18→0, all87 historical URLs unchanged. Explicit2027 URL requires matching evidence reference; no verification records invented.7 targeted tests incl.25 Card/Detail SSR renders, one Preview build/typecheck, lint/diff PASS. [CAL-04B correction](audits/cal04a-release-candidate-qualification.md#cal-04b-correction--2026-11-22) supersedes original CAL-04A NO-GO. GO for separately authorized Git publication;57-file scope. Source/artwork limitations and clean immutable-package requirement remain. No publication/deployment.

### CAL-04C — DONE (LOCAL PREFLIGHT), 2026-11-22

Live GitHub preview equals candidate HEAD/base `b97aad29e0468b6ea4a98449ebb7d97e9de12239` (0/0 divergence); master exact-commit bytes verified. [58-file allowlist, categories and controlled publication plan](audits/cal04c-git-publication-preflight.md). Git/scope/diff and secret/artifact review PASS; prior CAL-04A/B QA retained, no builds/browser/tests repeated. GO for separately authorized publication; commit/push/PR/merge and deployment are NOT authorized. Source/artwork limitations remain.

### Strict manual Production season switch — owner directive

Production season switch 2026 → 2027 выполняется **только вручную**, после отдельного **Deployment Request** и явного **Owner Approval**. Preview QA PASS, завершение T100 Qatar 2026, наступление даты, Git merge и успешные CI checks не являются разрешением на Production deployment.

Deployment Request обязан содержать: exact Git SHA и версию; target environment и Worker; состав изменений; Preview QA evidence; статус закрытия T100 2026; fresh preflight requirements; риски и rollback candidate. Только после отдельного явного Owner Approval допускаются fresh preflight и **один** manual Production deployment в утверждённом scope. Никаких автоматических deployment, retries, rollback или season switch. Правило действует на весь SEASON-2027 pipeline. CAL-03A реализует локальный build-time primary-season gate; deployment по-прежнему не разрешён.

## CAL-02A/B — LOCAL IMPLEMENTATION / OWNER REVIEW (2026-11-21)

25 owner-approved 2027 events integrated locally: 16 IM / 8 T100 / 1 Roth. 19 existing competition identities, 6 new; canonical Worlds grouping preserves historical IDs/results. Owner decisions resolve Spain and Chattanooga; edition geography and championship/final designation supported. Calendar 2024–2027, unknown gender and date ranges preserved. 52 targeted tests, build/typecheck, lint and 390/1024 px Chrome smoke PASS. [Complete mapping, evidence and retained uncertainties](audits/cal02-2027-mapping.md). Per-race source URLs, PRO dates for weekends and nine genders remain pending; no guessed values. No Git publication or deployment.

## Текущий статус — 2026-11-17

Этот раздел заменяет старые current-status statements ниже. DONE означает завершение указанного scope, не разрешение на новые операции.

| Окружение | SHA | Версия | Состояние |
| --- | --- | --- | --- |
| Production, `tri-app` | `a0dc39d09abcfa817df6b2887f21ad13f7d2b09a` | 1.0.1 | UI-08D deployment/readiness/browser smoke PASS; health повторно подтверждён POST-03B |
| Preview, `tri-app-preview` | `60344fc996ab1153cc6326a07227facccae41d14` | 1.0.1 | Без изменений при Production-only releases; health подтверждён POST-03B |

GitHub `preview` на старте POST-03C: `a0dc39d09abcfa817df6b2887f21ad13f7d2b09a` (PR #25 merged). Git branch и deployed Preview различаются намеренно. CI manual-only; Auto Deploy отключён. Публичное описание 1.0.1: «Первый релиз 300W», скрыто до раскрытия версии.

| Task | Status | Завершённый scope / следующий шаг |
| --- | --- | --- |
| DATA-05 | DONE | Dubai T100 2026: 41 результат, три новых профиля; опубликовано в Production. |
| DATA-07 | DONE | Официальный T100 TOP10 M/W после Dubai; 20 existing IDs; Production smoke PASS. |
| POST-DEVOPS-01 | DONE | Универсальный `release:*`, security qualification, Git merge; без отдельного инфраструктурного изменения. |
| POST-DEVOPS-02 | DONE | Prepare/plan/approved apply, offline test-only guards, E2E/build PASS; tooling merged. |
| TG-DEEPLINK-01 | DONE | Race/athlete launch routing опубликован; Preview owner iPhone QA PASS, Production browser simulation PASS. |
| UI-07 | DONE | Moscow race-day labels и Showcase eligibility; Production smoke PASS. |
| UI-08 / UI-08B | DONE | Public/internal separation, version-only disclosure, approval/digest guards; UI-08D Production smoke PASS. |
| UI-10 | DONE | Feedback title/Back alignment и navigation; Production smoke без отправки feedback PASS. |
| POST-03A | DONE | Read-only workspace/repository inventory; Git store и symlink risks установлены. |
| POST-03B | DONE | 4/4 durable local packages verified; шесть dist удалены; три Chrome profiles пропущены из-за symlink. |
| POST-03C | IN PROGRESS | Documentation-only candidate проверен; DONE только после успешной разрешённой публикации и проверки merge в `preview`. |
| POST-03D | IN PROGRESS | Финальная подготовка документации к commit/PR; публикация пока не разрешена. |
| OPS-BACKUP-01 | BACKLOG / DEFERRED | Independent Recovery Backup; после завершения pipeline подготовки сезона 2027, включая CAL-02 и связанные задачи. |

Recovery: [локальные копии, permissions и ограничения](recovery-storage.md). Незакрытые риски: TECH-01 full-regeneration ID drift; OPS-02 network accessibility; OPS-03 restore drill; Android E2E deferred. ATH-04 enrichment остаётся post-release. Browser simulation не доказывает Telegram device QA.

### OPS-BACKUP-01 — Independent Recovery Backup

- **Status:** BACKLOG / DEFERRED.
- **Trigger:** после завершения pipeline подготовки сезона 2027, включая CAL-02 и связанные задачи; не запускать backup work сейчас.
- **Scope:** независимая зашифрованная копия `~/300W-Recovery/`; стратегия Production D1 backup и retention; проверка целостности и restore rehearsal; периодичность обновления backup и обязанности владельца.
- Локальные копии на том же компьютере не заменяют independent backup. Отложенный статус не закрывает OPS-03 и не подтверждает восстановление. Будущие операции требуют отдельного согласованного scope.
- **Reference:** [проверенные локальные пакеты и ограничения](recovery-storage.md).

### Documentation follow-up — P3

Вводная фраза [CHANGELOG.md](../CHANGELOG.md) всё ещё называет 1.0.1 локальным кандидатом. Исправить отдельной согласованной documentation-задачей; в POST-03C/D CHANGELOG и техническая история остаются неизменными.

## Исторические checkpoints — сохранены без переписывания

Статусы «LOCAL», «PLANNED», «PUBLICATION IN PROGRESS» и прежние SHA ниже относятся к датам соответствующих задач. Актуальные completion/operating states указаны выше.

## Current Focus — Post-release Stage 1 (исторический снимок)

UI-08B / UI-08C — OWNER APPROVED / PUBLICATION IN PROGRESS (2026-11-17). From Preview `7b642c56b7c65ff97f862a3b52282cd657b2b003`. Public About metadata separated from internal CHANGELOG; version-only collapsed disclosure, owner-approved description on expand; version/approval/digest build guard. Targeted tests 23/23 PASS; one build/typecheck PASS (existing large-chunk warning), targeted lint/diff PASS. Browser disclosure/keyboard/AX smoke PASS at 320/390/1024 (exit 0); technical text absent from UI and built JS. First harness used incorrect zero-height assumption for native hidden details; corrected to checkVisibility plus AX checks, original evidence retained. Evidence: `/private/tmp/300w-ui08b-browser-final/`. Approval comes from this UI-08B owner request; digest detects accidental edits, not a cryptographic owner signature. UI-08C authorizes commit → PR → merge and one manual Production deployment (2026-11-17); completion evidence pending. No version/data changes or Preview deployment. See [release approval policy](versioning.md#ui-08b--действующая-политика-публичного-описания-2026-11-17).

UI-PATCH-01 — OWNER APPROVED / PUBLICATION IN PROGRESS (2026-11-16). Isolated from Preview `60344fc996ab1153cc6326a07227facccae41d14`: UI-07 Moscow Showcase labels and midnight refresh; UI-08 accessible collapsed release notes; UI-10 aligned Feedback heading/Back. Targeted tests 15/15 PASS; one build/typecheck PASS (existing large-chunk warning); targeted ESLint and diff checks PASS. Local Chrome smoke PASS (exit 0): actual scheduled Moscow midnight transitions, disclosure pointer/Enter activation, Feedback alignment at 320/390/1024 px, validation and Back/Forward; no submission. First smoke stopped on incomplete CDP Enter dispatch, corrected in harness only; evidence retained. Current CHANGELOG-derived release text preserved verbatim; UI-PATCH-01B adds “При выпуске версии 1.0.1:” to distinguish historical notes from current disclosure behavior. Final screenshot/pointer verification waits for browser paint after viewport resize; PASS. Evidence: `/private/tmp/300w-ui-patch01-browser-visual/`. UI-PATCH-01B (2026-11-17) authorizes commit → PR → merge and one manual Production deployment; completion evidence pending. No version/data changes; no Preview deployment authorized.

TG-DEEPLINK-01 — OWNER APPROVED / PUBLICATION AND PREVIEW DEPLOYMENT IN PROGRESS (2026-11-16). Isolated from Preview `a3ef5586280141c29822bf85344c2cbad22d5a04`. Main Mini App startapp routes for existing race edition and athlete IDs; direct hash precedence, no bot/webhook/config changes. Targeted unit/navigation 18/18 PASS; local Chrome smoke with mocked WebApp and real React StrictMode PASS (not native Telegram QA); one build/typecheck PASS (existing large-chunk warning), targeted lint/diff PASS. [Contract, examples and limitations](telegram-commands.md#tg-deeplink-01--main-mini-app-navigation). TG-DEEPLINK-01B authorizes commit → PR → merge and one manual Preview deployment; completion evidence is pending. Production deployment is not authorized. Native Telegram/device QA remains separate.

POST-DEVOPS-02F — LOCAL E2E PASS / AWAITING OWNER REVIEW (2026-11-16). From Preview `abd554c5585f133decd93bdd8f78aa7065064a1a`; independent no-remote fixture repository, local-only baseline `debddb4dac7e328473aaf4b1371f512356670c5d`. Real prepare → plan → test-only approval → apply → build PASS; verified fixture replay1167→1170 athletes,4592→4633 results, M21/W20/DNF4, append-only IDs, exact historical records, SOF and T100 TOP10 preserved. Offline T100 uses original snapshot provenance/observedAt, no live freshness claim; approvals bound to test repo path/ID, release refuses test marker. Negative CLI digest/scope/base/ambiguous identity/reapply/test-flag/release checks fail closed; foreign-checkout approval, missing fixture context and tampered provenance also rejected without runtime writes. Targeted preparation/apply regression29/29 PASS, ESLint/syntax/diff PASS; build retains existing >500KB chunk warning. Evidence: `/private/tmp/300w-post-devops02f-e2e/report.json`. [Practical HOW-TO](HOWTO-UPDATE-SPORTS-DATA.md); historical 02E blocker superseded only for isolated test replay. No tooling commit, GitHub publication, deployment or real sports-data changes.

POST-DEVOPS-02C — LOCALLY QUALIFIED / AWAITING OWNER REVIEW (2026-11-16). Isolated `tooling/post-devops02c` from Preview `16f5fbb3fac1554ab2446b03dbdd2f3588a536dd`. `sports:prepare` alias, `sports:plan` self-contained source/diff candidate, digest-and-file-scope-bound `sports:apply`; existing importer and append-only generator reused in staging. All old complete profiles/results checked, exact source rows appended, optional current-season SOF and explicit fresh T100 TOP10 only. 15 new integration/safety tests +14 preparation +14 standings +7 selected importer tests PASS (50 total); one build/typecheck PASS (existing >500KB warning), targeted ESLint/syntax/diff PASS. Fixture-only Dubai replay preserves1167/4592 and adds3/41; actual runtime unchanged. Per-file atomic replacement with rollback on caught failures; crash/power loss requires journal/lock inspection and explicit recovery, no automatic retry. [CLI and limitations](scripts.md#approved-local-runtime-integration-post-devops-02c). No commit/publication/deployment. POST-DEVOPS-02B completed in PR #20; historical checkpoints below retained.

POST-DEVOPS-02B (2026-11-16): owner accepted the seven-file preparation candidate and authorized one commit → push → PR → normal merge into Preview. Existing 35 targeted tests, build/typecheck and targeted lint/syntax checks are the qualification baseline. No runtime changes, deployment, Actions or D1 operations authorized. Publication verification pending; historical preparation evidence below retained.

POST-DEVOPS-02A — LOCAL IMPLEMENTATION / AWAITING OWNER REVIEW (2026-11-15). Isolated `tooling/post-devops02a` from Preview `1774543787d97a3fd2ff67a26efd3e63120cb82f`. `results:prepare` reuses guarded Stats PTO parsing/proposal; `standings:prepare:t100` fetches new snapshots and matches exactly20 existing profiles. External proposal/review/integrity bundles only; runtime integration remains explicit/manual using existing importer and append-only discovery, no regeneration. Post-race freshness needs hash-bound reviewed evidence, never inferred from fetch time. IRONMAN common review interface only, no scraper/OCR. Tests:14 new +14 existing T100 +7 selected existing importer PASS; one build/typecheck PASS (existing >500KB chunk warning), targeted lint/diff PASS. End-to-end guards: existing Dubai edition rejected; live T100 fetched/matched20 but intentionally BLOCKED pending freshness review (not a fresh data release). Historical seasons, athlete/result IDs and TRI runtime sources unchanged. See [canonical Iteration 1 workflow](scripts.md#unified-iteration-1-preparation-post-devops-02a). No commits/publication/deployment; owner acceptance pending.

POST-DEVOPS-01D (2026-11-15): owner accepted the qualified seven-file candidate and authorized one commit → push → PR → normal merge into Preview. Production/Preview deployment is not authorized. 32/32 targeted tests and one live read-only qualification from 01C remain the validation baseline; no runtime changes or repeated build. Publication verification pending; historical checkpoints below retained.

POST-DEVOPS-01 — FIXED / LIVE READ-ONLY QUALIFIED / AWAITING OWNER REVIEW (2026-11-15). Separate `tooling/post-devops01` candidate based on Preview `8fef6062e7587f08a99c33c91860ad5732c2eae5`; four reusable manual release commands, explicit SHA/environment/digest/authorization, read-only preflight and bounded smoke. Mocked safety tests 29/29 PASS; targeted lint/syntax/diff PASS; one clean-source build + package and artifact-only Wrangler dry-run PASS (736 files). No live preflight/upload exercised; OAuth/GitHub access still requires operational verification. Existing recovery artifacts, CI, DATA-07 candidate and runtime unchanged. See [canonical commands and limitations](deployment-cloudflare.md#universal-manual-release-cli-post-devops-01). No commit/publication/deployment; owner acceptance pending.

POST-DEVOPS-01C (2026-11-15): both blockers fixed locally within the existing seven-file scope. Credential subprocess forces WRANGLER_WRITE_LOGS=false and metrics off, captures output, sanitizes command/parser failures; synthetic installed-Wrangler test verifies no disk logs/stdout/stderr, plus failure/evidence regression tests. Public Wrangler read commands do not cover all settings/cron checks; supported auth token interface retained, no internal APIs or credential-file parsing. Separate `release:qualify` accepts current SHA/version and writes non-authorizing qualification.json; release preflight/deploy still reject same-SHA uploads and perform fresh live reads. Targeted tests 32/32 PASS, targeted lint/syntax/diff PASS. Exactly one live read-only qualification PASS against Production 8fef6062e7587f08a99c33c91860ad5732c2eae5 / 1.0.1, Worker tri-app, expected account/config/8 secret names/cron/compatible 100% rollback; D1 bookmark read, Auto Deploy false, zero active GitHub runs. Evidence: /private/tmp/300w-post-devops01c-qualification/qualification.json. No build required, no deployment/write/commit/publication; earlier audit evidence retained below. Owner review pending.

POST-DEVOPS-01B security review (2026-11-15): publication STOPPED. Installed Wrangler 4.142.0 `auth token --json` uses logger output persisted by default; candidate `cfHeaders()` does not set `WRANGLER_WRITE_LOGS=false`. Synthetic credential test reproduced disk persistence (exit 0); no real credential used. Prior 29/29 tests did not cover this leak. Real live preflight NOT RUN to avoid persisting credentials. Additional operational issue: standalone preflight rejects already-published target SHA, preventing the requested same-SHA live qualification. Latest fetched Preview equals candidate base `8fef6062e7587f08a99c33c91860ad5732c2eae5`; no reconciliation needed. Fix and focused requalification required before commit/PR. DATA-07B has since deployed that SHA to Production (deployment `a424b87a-1436-4ee9-9bba-ecb1ec6a1312`, version `506c4091-b79e-43b7-b095-ba461672ccbe`, short smoke PASS); prior checkpoints below remain historical. No publication/deployment performed by POST-DEVOPS-01B.

DATA-07B — OWNER APPROVED / PUBLICATION IN PROGRESS (2026-11-15). Owner scope correction: exactly10 men+10 women after Dubai, not full tables; no Petra profile or new athletes. Fresh official2026 Standings TOP10 preserved verbatim in ranks/order/points, including women's8/9 at41points. All20 existing athlete IDs, countries, approved Russian names and PTO mappings confirmed. Historical2024/2025, IRONMAN, athlete/result data and TRI formula unchanged. Targeted standings14/14 PASS; one build/typecheck PASS (exit0), existing large-chunk warning retained; git diff --check PASS. Source evidence: `scripts/fixtures/official-standings/t100-post-dubai-2026.json` and two HTML snapshots. Preparation script replays historical sources plus only2026 live override; UI structure unchanged. Previous DATA-07A full-table blockers (3/6 no-score rows, unmatched Petra) are out of corrected scope, not silently resolved. DATA-07B owner authorization covers one scoped commit, branch/PR/normal merge and one manual Production deployment with short smoke; STOP on any blocker. Runtime data remains identical to the qualified DATA-07A.2 candidate. Permanent [After-Race Standings Update](scripts.md#after-race-standings-update) and [owner instructions](maintenance-owner.md#после-гонки-официальный-t100-top-10) added to the same local candidate: TOP10 only, source freshness, stable IDs, targeted validation and two-iteration publication. Documentation reviewed; no extra implementation or publication.

DATA-05C — BROWSER VERIFIED / PR PUBLICATION AUTHORIZED (2026-11-15). Dubai41 rows connected to existing edition; MPRO21/WPRO20 (37 finishers/4DNF). Three owner-approved profiles added via supported append-only importer: Brooke20016/GB, Enzo20017/FR, Sara20018/IT. All41 linked;1170 athletes/4633 results; prior1167 profiles and4592 rows byte-equivalent. Targeted46/46 and build PASS; no full browser gate. Original DATA-05 identity-review checkpoint retained in [audit](audits/data05-dubai-t100-2026.md). Targeted interactive smoke PASS (M21/W20, three profiles and return navigation); one commit/push/PR authorized, no merge/deployment; TECH-01 full-regeneration prohibition remains.

**Публичный запуск 300W: 13.11.2026.** Production **v1.0.1**, SHA `87592c92b8eed878a58d21c1b5105a8d2e174b11`, deployment `b9e2ed8a-9d57-45dd-9515-deed7a7e0040`, Cloudflare version `dd1b75d0-5235-4c5d-b1d5-ce4cd9d5daac`, 100% traffic; owner-reported live smoke и About PASS. Preview **v1.0.0**, SHA `c926e93aa6bdfa1a4dd387c2a3d0c1d31b19d42e`. Auto Deploy отключён (`PREVIEW_AUTO_DEPLOY_ENABLED=false`). Annotated tag `v1.0.0` создан 13.11.2026; `v1.0.1` ещё не оформлен. Публичный Telegram-анонс опубликован; Mini App и ссылки проверены владельцем. OPS-02/OPS-03 — принятые, но не устранённые риски.

**Current Focus: DEVOPS-01.** В этом PR предлагается перевести GitHub Actions workflow на ручной `workflow_dispatch` (без автоматических push/PR CI). Владелец сообщил, что снял обязательный status check в защите ветки `preview`; проверить результат после merge. PR не является разрешением на merge. Auto Deploy остаётся выключенным.

### Stage 1 — Stabilization & Cleanup

| ID | Priority | Status | Scope / next action |
| --- | --- | --- | --- |
| DEVOPS-01 (post-release) | P1 | PR PREPARED | GitHub CI только вручную; после отдельно разрешённого merge проверить отсутствие автоматического CI и актуальные branch rules. |
| DEVOPS-03 (post-release workstream; ID уточнить) | P1 | PLANNED | Упростить ручной deployment/release tooling, сохранив rollback/readiness safeguards; проверить коллизию с историческим DEVOPS-03B перед назначением постоянного ID. |
| REL-06F | P1 | PLANNED | Annotated tag `v1.0.1` на опубликованном SHA после отдельного approval; без deployment. |
| POST-03 | P2 | PLANNED | Инвентаризация и список кандидатов на очистку репозитория; никакого удаления без owner review. |
| POST-01 | P2 | PLANNED | Аудит актуальности документации и исторических checkpoints. |
| POST-02 | P2 | PLANNED | Обновить README, Project Board, runbooks, versioning; закрепить облегчённый workflow. |
| UI-07 | P2 | PLANNED | Home Showcase: «Сегодня!» до конца дня гонки, «Завтра» за день, иначе «Скоро»; дата по Москве, сохранить M/W, навигацию и правило показа до конца дня гонки. |
| UI-08 | P2 | PLANNED | Вернуть стрелку и свёрнутые по умолчанию подробные release notes; версия и короткое описание видны всегда. |
| UI-10 | P2 | PLANNED | Стандартизировать вид/позицию кнопки «Назад» в Feedback, сохранив навигацию. |

**Ближайший UI patch:** UI-07 + UI-08 + UI-10. UI-09 исключён.

### Stage 2 — Product Development

| ID | Priority | Status | Scope / next action |
| --- | --- | --- | --- |
| CAL-02 | P1 | PLANNED | Проверить официальные даты, локации и M/W профессиональных гонок 2027 (IRONMAN, 70.3, T100, Challenge и представленные серии); добавить сезон и Showcase, сохранив IDs/results. |
| ATH-04 | P2 | DEFERRED | Проверенные достижения спортсменов; отдельное редакционное согласование до импорта. |
| UI-09 | P3 | SUSPENDED | Выбор сезона Rankings: барабан vs нативный select; решение только на Stage 2. |
| POST-04 | P2 | PLANNED | Проверка целостности данных/связей после календарных изменений. |

### Stage 3 — Infrastructure & Maintenance

| ID | Priority | Status | Scope / next action |
| --- | --- | --- | --- |
| OPS-02 | P1 | OPEN / ACCEPTED RISK | Доступность Cloudflare из РФ, альтернативы включая Yandex Cloud. |
| OPS-03 | P1 | OPEN / ACCEPTED RISK | D1 Time Travel restore drill по согласованной безопасной процедуре; Worker rollback не восстанавливает D1. |
| DEVOPS-02 (post-release; ID уточнить) | P2 | OPEN | GitHub Actions run `43095376835` (QUEUED, zero jobs), Support #4993071; проверить конфликт с историческими DEVOPS-02 ID. |
| Technical debt | P2 | BACKLOG | Сохранить прочие подтверждённые технические задачи из истории; не закрывать молча. |

### Lightweight workflow — owner decision

- Minor UI/content: build + целевые тесты, commit после approval, один ручной Production deployment после отдельного approval, короткий live smoke; без обязательного полного browser gate, повторного CI и Preview.
- Feature: целевые и регрессионные проверки; Preview/CI по риску.
- Infrastructure/data: расширенная квалификация, recovery/rollback readiness и отдельные approvals.
- Не дублировать тесты неизменённого дерева; не менять существующие release tags; Auto Deploy выключен до отдельного решения.

## Historical checkpoints (retained; not current status)

## REL-PREP-01 — Content Freeze & Git Publication Preparation · 2026-11-11

- **Status:** CONTENT FREEZE RECORDED / PREPARATION COMPLETE / AWAITING OWNER REVIEW · **Priority:** P1.
- **Owner release scope:** all 57 approved biographies are required in the intended v1.0.0 candidate and their Athlete Profiles; reuse existing integration, never recreate or rewrite. Actual Preview publication and owner visual acceptance belong to the next separately authorized stage.
- **ATH-04:** 118 VERIFIED + 29 HOLD remain archived research, not an approved runtime dataset. ATH-04C/D research and integration are postponed until post-release. Future work uses a historical cutoff through season 2023 inclusive, subject to final editorial approval; do not refilter/rewrite historical evidence now. Preserve Kristian's four existing runtime items.
- **Publication boundary:** use clean reconciliation baseline `b3f7f49`; original dirty development worktree is protected. Remote development `c649ad4d` and Preview `4a5f7e3` have distinct histories; retain Preview-only CI/readiness safeguards. No automatic conflict resolution or overwrite publication.
- **Verification:** local release gate 18/18, targeted integrity/localization 12/12, six selected browser suites PASS (57 mobile biography profiles + 6 desktop). Original 1282 file hashes/status/index unchanged. Fresh remote compare found five Preview-only commits with readiness safeguards absent from reconciliation: preserve them in a new isolated candidate before publication; no automatic resolution. TECH-01 remains open.
- **Next action:** owner reviews [content freeze, exact publication inventory, checks and plan](rel-prep01-content-freeze-publication-plan.md), then separately authorizes isolated Git preparation/publication. No release approval follows from tests alone.

## GIT-01 / DS-01A — Audit closeout · 2026-10-25

- **GIT-01 — Owner Approved / Audit Complete (GIT-01B instruction).** [Consolidation plan](git01-repository-consolidation-plan.md): complete incoming file inventory, conservative approval classification, atomic Rankings/NAV dependency boundary and archive exclusions. At the GIT-01B checkpoint no commits existed; superseded by GIT-01C.3 below. NAV-03, QA-02B, TECH-01-HOOKS and PERF-01C approvals reconciled by GIT-01B; Athlete Profile remains pending.
- **DS-01A — Owner Approved / Closed (DS-01C instruction).** [Design System audit](ds01-design-system-audit.md): palette, typography, component inventory, representative dark/light portrait/landscape evidence and prioritized proposals. Dark-only release policy confirmed; DS-01B implements the approved contrast/control-font corrections and is now closed; no UI changes were made in the historical GIT-01B audit.
- Existing RANK, DS-02, PERF, TECH and Athlete task statuses remain unchanged. Historical audit work made no commit/push/deployment, data or infrastructure changes.

### GIT-01B — Consolidation preparation

- **Status:** REHEARSAL PASS / AWAITING OWNER REVIEW. Explicit task approvals reconciled;106 included paths,29 excluded;50 unit tests,7 browser suites, build/release gate and link checks PASS. Test maintenance and isolated rehearsal only. No staging, commits or deployment. [Exact allowlist, exclusions and rehearsal results](git01-repository-consolidation-plan.md).

### GIT-01C.3 — Local consolidation · 2026-10-26

- **Status: LOCAL CONSOLIDATION COMPLETE / OWNER REVIEW BEFORE PUSH.** Six thematic local commits cover exactly106 approved paths (22 registry,52 Rankings/NAV,4 technical fixes,22 DS-02,3 PERF reports,3 project documents). Commit1 `150a0f6`; Commit2 `72b2906`; Commit3 `3bedfc3`; Commit4 `344b28e`; Commit5 `5c9e1e1`; this section belongs to the final project-documentation commit.
- GIT-01C.2 deterministic season-test bytes explicitly approved by GIT-01C.3 and included in Commit2. Exact staged build/registry/navigation tests and Rankings/NAV browser suites PASS; technical boundary release gate18/18 and Calendar/code-splitting/navigation browser suites PASS. The original intermittent failure cause remains unconfirmed.
- All29 excluded files remain unchanged, including unfinished Athlete Profile, protected audit artifacts and unused artwork originals/manifests. Excluded files remain local; no deletion, archive relocation or prototype-runtime integration.
- Final post-commit tests, exact per-commit file lists and Git state are recorded in `/tmp/300w-git01c3/`. Consolidation does not imply all legacy tests pass or authorize release/push. Sports chunk exception remains conditional on physical-device QA; known historical full-regeneration/photo-test failures remain separately documented by the release gate.
- No push, deployment, version bump, D1, secrets or Cloudflare changes. DS-01B, HOME-UI-01 and Athlete Profile remain separate pending work. Current primary tree intentionally retains excluded changes; use the committed tree for release verification.

### DS-01B — Targeted UI Fixes

- **Status: Owner Approved / Closed** · implementation 2026-10-26; approval recorded by DS-01C instruction (no separate approval date supplied) · **Priority:** P1 · target v1.0.0. Rankings follows the existing dark-only palette under either OS preference. Primary-text rank numerals retain top-three bold emphasis; Back/Season inherit the system font. No artwork, gestures, data or unfinished Athlete Profile changes.
- [Implementation and QA](ds01b-dark-theme-polish.md); [Design System v1.0 reference](design/300w-design-system-v1.0.md). **Design System v1.0 — Owner Approved.** **DS-01B.1 — Verification Complete / Closed:** stale screenshot packaging explained the discrepancy; fresh runtime verification passed and no additional CSS correction was required. Physical iPhone/Telegram QA remains pending where applicable.
- **Light Theme:** separate POST-RELEASE design/development task, not part of v1.0.0. Legacy race-card accent reconciliation remains separate; no silent brand changes.

### QA-04 — Showcase Network Request Investigation

- **Status: Owner Approved / Investigation complete (DS-01C.2).** Local diagnostics found no DS-01B-specific image-loading regression. The original intermittent request-count failure remains unconfirmed; resize/navigation can emit two old-document and two new-document requests, so a global event counter is not safely isolated. [Evidence, bounded reruns and proposed test-only correction](qa04-showcase-network-investigation.md). The historical investigation made no runtime/test changes; QA-04B correction and local consolidation are now owner-approved.

### QA-04B — Showcase Network Test Isolation

- **Status: Owner Approved / Implemented (DS-01C.2).** Test-only document attribution via CDP loaderId, explicit measurement reset, retained redirect/retry evidence and duplicate-transfer/cache fixtures. [Implementation and validation](qa04-showcase-network-investigation.md#qa-04b--document-scoped-test-correction--2026-10-26). Runtime/artwork/data unchanged. Local commit authorized by DS-01C.2; push/deployment are not authorized. Shared-context Navigation test instability remains open for final UI-QA: fresh-profile rerun passed, exact cause unconfirmed.

### DS-01C.2 — Local thematic consolidation

- **Status: Local commits complete / Owner review before push.** DS-01 Design System and QA-04B test isolation are separated into two thematic commits; this entry accompanies the second commit. No push or deployment. Post-commit verification results and exact file manifests: `/tmp/300w-ds01c2/` and the owner handoff. Athlete Profile and HOME-UI-01 edits remain outside these commits. Sports chunk warning, historical photo-test limitations and shared-context Navigation instability remain open for final UI-QA.

### HOME-UI-01 — Home Slogan Review

- **Status: Variant C Implemented / Awaiting Final Owner Review.** HOME-UI-01B: owner-approved exact Variant C patch removes the Home slogan and places it as an existing-style paragraph after the More/About description. No CSS, artwork, data or carousel changes. Local implementation only; no commit/push/deployment. [Implementation and QA](home-ui-01-slogan-review.md#home-ui-01b--approved-variant-c-implementation).

### HOME-UI-01A — Home Slogan Review Prototypes

- **Status: Prototype prepared / Awaiting Owner Review.** Three isolated variants (current, minimal Home, minimal Home + More) captured at four portrait/landscape sizes. Recommendation: C, pending owner choice. Primary Home/More unchanged; no prototype commit or deployment. [Review and evidence](home-ui-01-slogan-review.md).

## Rankings UI closure — RANK-07 · 2026-10-23

**Owner-approved UI:** RANK-01 UI, RANK-02, RANK-03 artwork, RANK-04, RANK-05, RANK-05B, RANK-06. RANK-05 approved on physical iPhone via Preview; RANK-06 approved locally using Safari screenshots. This closes UI review, not Production rollout or all rankings data backlog.

**Local:** all approved UI present. **Preview:** RANK-01–05/B + NAV-03; deployment `e441f5f7-05d9-41dc-bbf9-594acb29fd82`, version `84653431-5134-4216-813a-2b5bb4c573fc`. **RANK-06: NOT Preview-deployed. Production: NOT updated with latest Rankings UI.** Version remains 0.0.0. No deployment in this documentation task.

[Current approval/deployment matrix and UI decisions](official-rankings-ui-2026-10-22.md#current-closure--rank-07-2026-10-23). Previous task notes below are retained historical checkpoints; pending UI-review language there is superseded by this explicit owner approval.

### TECH-01-HOOKS — RaceDetailPage React Hooks Warning

- **Status:** OWNER APPROVED (GIT-01B instruction) · **Priority:** P1 · **Target:** v1.0.0 · implementation checkpoint 2026-10-25; approval date not separately supplied.
- Owner task TECH-01; board suffix distinguishes this task from the existing OPEN stable-athlete-ID regeneration risk TECH-01 below. That data-integrity risk remains open; this hooks fix is explicitly owner-approved in GIT-01B.
- Stabilized active-year editions and moved edition-ID Set construction inside the results memo. Selection, filtering, order, URL/navigation and authoritative data preserved; no lint suppression.
- Component/full lint PASS (original hook warning removed); unit tests 30/30, Calendar browser 4 viewports, code-splitting browser 4 viewports, navigation scenarios and 27 before/after year/gender states PASS. Build and release gate 18/18 PASS; sports chunk warning remains under PERF-01 conditional exception.
- [Exact warning, fix, regression evidence and limitations](tech01-race-detail-hooks-warning.md). Local only; no commit/push/deployment or version bump.

### PERF-01 — Sports Chunk Size Optimization

- **Status:** PRE-RELEASE DECISION CLOSED / CONDITIONAL PERFORMANCE EXCEPTION · **Priority:** P1 · owner decision 2026-10-25 (PERF-01C).
- PERF-01A audit ACCEPTED. PERF-01B prototype and PERF-01B.2 A/B REJECTED for v1.0.0. Retain the existing shared sports loading architecture; no experimental code adopted.
- Accept the existing ~1.295 MB minified sports chunk warning as a pre-release exception **conditional on final physical-device QA**. This is not a release approval, warning suppression, or claim that cold loading is fast. Local Chromium CPU4×/1.6Mbps: cold Rankings ~3.2–3.6s across documented workloads; warm ~19ms. The workloads differ and must not be pooled as one benchmark.
- Rationale: route splitting halves Rankings cold readiness but shifts ~4–4.6s to immediate Athlete navigation; delayed preload cannot guarantee fast immediate clicks. Preserve baseline behavior for v1.0.0.
- **Outstanding acceptance:** physical iPhone Safari / Telegram WebView where available, plus required Android QA; cold/warm Rankings, immediate Profile, Calendar/Race, Back and swipe responsiveness on realistic networks. Record device/network and owner acceptance. If unacceptable, reopen this exception before release. No physical-device acceptance performed in PERF-01C.
- Follow-up implementation is separate **PERF-02**, below. RaceDetailPage hook dependency warning resolved and owner-approved under TECH-01-HOOKS (GIT-01B instruction); it is separate from this performance exception.
- [Accepted audit and PERF-01C closeout](perf01-sports-chunk-audit.md#perf-01c--owner-decision-and-pre-release-exception).

### PERF-01C — Pre-release Performance Decision & Closure

- **Status:** OWNER APPROVED (GIT-01B instruction) · implementation checkpoint 2026-10-25; approval date not separately supplied.
- Rankings browser test now waits for the selected T100 state and aligned slide with a bounded failure timeout; no fixed post-swipe sleep or gesture behavior change. Exact standings/identity and other assertions retained.
- Production build PASS; release gate 18/18 PASS; Rankings browser 14 viewport/theme cases plus Home/Bottom Navigation PASS, including 1440px dark/light; git diff --check and 117 local documentation links PASS. No commit/push/deployment; final physical-device QA remains pending.

### PERF-02 — Sports Data / Runtime Payload Optimization

- **Status:** TODO · **Priority:** P2 · **Target:** POST-RELEASE.
- Independently design payload and route-boundary optimization using the accepted audit. Preserve authoritative datasets, provenance, identity mappings, formulas and complete profile/results behavior.
- Compare full cold/warm user journeys, including immediate and delayed Rankings→Athlete and Race transitions; measure total transfer, script work and main-thread impact. Avoid preload that only improves delayed clicks or hides first-profile cost.
- Any data projection/partitioning architecture requires separate owner approval. Reuse measurements and lessons, not rejected prototype code by default. Require regression tests and physical-device evidence before adoption.

#### Authorized biography / artwork experiment · 2026-11-10

- **Status:** ARTWORK ACCEPTED LOCALLY / BIOGRAPHY CANDIDATE REJECTED / AWAITING OWNER REVIEW · **Priority:** P1.
- **Scope:** remove approved biography payload from initial Rankings graph and evaluate two transition portrait derivatives. Preserve exact biographies, table usability, first Profile navigation and zero CLS; compare against `92ad434` with five cold mobile trials per candidate.
- **Result:** portrait transition AVIF pair 815570 → 251752 bytes; mobile median LCP 6328 → 4136 ms, CLS 0; no repeatable table regression. Biography split rejected for first-Profile latency regression; original biography loading retained. Release gate 18/18 and relevant browser/unit checks PASS. [Report and evidence](audits/biography-artwork-performance-experiment.md).
- **Next action:** owner physical iPhone/Safari/Telegram visual review before promotion. No push/PR/deployment.

### PERF-01B.2 — Route Loading Optimization & Swipe Investigation

- **Status:** REJECTED BY OWNER FOR v1.0.0 · **Priority:** P1 · 2026-10-25.
- Swipe failure reproduced in baseline and prototype: native snap + 120ms debounce can complete after the test's fixed 750ms. Six controlled runs settled by 800ms; bounded state-wait preserves the assertion. No swipe/UI code change.
- Separate A/B copies in `/tmp/300w-perf01b2/`: A deferred cached sports preload; B independent Athlete/results boundary. No application changes adopted.
- Three-run immediate-click medians: baseline Rankings 3596ms / Athlete 41ms; A 1856 / 4565ms; B 1854 / 4496ms. A delayed-click Athlete 49ms, but immediate navigation still regresses; B adds Race loading latency.
- Final A/B builds and release gates18/18, unit tests38/38, Calendar/code-splitting browser4 cases each, Rankings14 viewport/theme cases and navigation/NAV-03 PASS. Initial B lint fixed only in isolation; reused-tab navigation failure also reproduced on baseline, fresh-tab runs PASS (harness isolation limitation retained).
- Recommendation **REJECT current A/B for adoption**. [Experiment, exact scope, performance and validation](perf01b2-route-loading-experiment.md). PERF-01C records the conditional baseline exception; future optimization is PERF-02. No commit/push/deployment or data changes.

### PERF-01B — Rankings Code-Splitting Prototype

- **Status:** REJECTED BY OWNER FOR v1.0.0 · **Priority:** P1 · 2026-10-25.
- Isolated current-working-tree prototype in `/tmp/300w-perf01b/prototype/`; no application changes adopted into the main tree. Full data/provenance retained; five route-boundary files changed only in the copy.
- Three-run Chromium CPU4× / 1.6Mbps comparison: cold Home→Rankings median 3197→1647ms; incremental JS transfer 263800→100124 B. First subsequent Athlete navigation 44→4018ms due to deferred sports loading; warm transitions essentially unchanged.
- Builds and release gates 18/18 each PASS; unit tests38/38 and code-splitting browser4/4 PASS. Rankings browser stopped on touch-series swipe at 1440px dark after12 viewport/theme cases passed; cause subsequently resolved as test synchronization in PERF-01B.2; this line retains the original validation checkpoint.
- Historical recommendation REVISE; owner decision under PERF-01C: **REJECTED**. [Architecture, metrics, validation and reproduction](perf01b-rankings-code-splitting-prototype.md). Baseline retained under PERF-01C; final physical-device QA still required. No commit/push/deployment.

### QA-02B — Deterministic Calendar Code-Splitting Test

- **Status:** OWNER APPROVED (GIT-01B instruction) · **Priority:** P1 · implementation checkpoint 2026-10-25; approval date not separately supplied.
- QA-02 confirmed no missing race: Kona moves from Upcoming to Past afterOct10 Moscow; test's unfrozen count4 was stale. Browser test now fixesOct2 and verifies all four exact edition IDs via card navigation, both initial Calendar and invalid-race fallback.
- Full code-splitting browser4/4, Calendar unit6/6 and browser3/3, build, release gate18/18 and diff check PASS. Original reload/history/error/retry assertions preserved. Initial overlapping-build run had a timeout; stable sequential final run passed.
- [Investigation and QA-02B implementation/validation](qa02-calendar-card-count-investigation.md). Separate follow-up: unfrozen Home carousel/navigation/layout test fixtures; no unrelated test edits.
- No production code/data changes. This resolves the historical Calendar expectation only; PERF-01C separately records the performance decision. No commit/push/deployment.

### PERF-01A — Sports Chunk Performance Audit

- **Status:** ACCEPTED BY OWNER · **Priority:** P1 · 2026-10-25.
- Current sports chunk: 1,295,176 B minified / 263,224 B gzip (offline Node measurement). Main contributors: full results, athlete/enrichment and standings evidence; shared lazy boundary also calculates internal ranking for Rankings navigation.
- Local Chromium CPU4× / 1.6Mbps: median first Home→Rankings3,195ms, warm19ms. Not physical iPhone or Production measurement. No universal release latency threshold established.
- [Audit, reproducible metrics, alternatives and risks](perf01-sports-chunk-audit.md). Original prototype recommendation was evaluated in PERF-01B/B.2 and rejected by owner for v1.0.0; no implementation adopted.
- Release gate18/18 and official standings tests20/20 PASS. Existing code-splitting browser suite FAIL on Calendar fixed count (expected4, actual3); subsequent scenarios not run. Historical audit checkpoint: QA-02/QA-02B below resolves this expectation; full release-wide browser validation remains separate.
- PERF-01C closes the pre-release architecture decision with a conditional performance exception; physical-device acceptance is still pending. No code/data/configuration changes or deployment.

### DS-02A — Showcase Technical Templates

- **Status:** OWNER APPROVED · **Priority:** P1 · approval recorded 2026-10-25 (DS-02B owner instruction).
- Fresh DOM audit at all eight requested sizes, plus three synthetic top-inset scenarios. Six SVG templates + PNG previews, crop/overlay evidence, draft production dimensions/DPR and per-surface performance budgets.
- Home requires a separately authorized art-direction migration for new multi-variant compositions; current runtime remains unchanged. Owner accepted methodology, safe-zone approach and production recommendations as starting values, not universal mandatory limits.
- [Technical specification](ds02-showcase-technical-templates.md) · [Visual gallery](design/showcase-templates/index.html) · [Validation checklist](design/showcase-templates/validation-checklist.md).
- No application/artwork/mapping changes, commit/push or deployment. DS-02 v1.0 subsequently owner-approved under DS-02C (2026-10-25).

### DS-02B — Showcase & Artwork Guidelines v1.0 Finalization

- **Status:** OWNER APPROVED · **Priority:** P1 · 2026-10-25, explicit DS-02C owner approval.
- [Consolidated Guidelines v1.0](design/300w-showcase-artwork-guidelines-v1.0.md) · [Artwork Brief](design/showcase-artwork-brief-template.md) · [Codex Handoff](design/showcase-codex-handoff-template.md).
- Reference-first cinematic photorealism, component-specific geometry, separate compositions, final-crop-first approval and production-ready delivery consolidated. Historical audits/templates retained unchanged.
- **Future development task:** Home multi-variant migration — TODO / separately scoped and authorized; three composition groups proposed, no runtime implementation in DS-02B.
- PERF-01 remains separate and open. No application/artwork/mapping changes or deployment; DS-02B explicitly owner-approved under DS-02C (2026-10-25).

### DS-02 — Showcase & Artwork Guidelines v1.0

- **Status:** Guidelines v1.0 — OWNER APPROVED (DS-02C, 2026-10-25). DS-02A foundation is owner-approved; numerical dimensions, DPR, margins and budgets are accepted recommended starting values, not rigid limits.
- [Measured architecture audit](ds02-showcase-architecture-audit-2026-10-23.md) · [Requirements draft](ds02-showcase-guidelines-draft.md).
- Home and Rankings geometry differ. Prepare dual-format, final-crop-first artwork handoffs for 2027; no component/artwork changes in this task.

## In Progress

### RANK-05B — Portrait Showcase Optimization

**Current UI status: OWNER APPROVED (RANK-07).** Below: historical implementation checkpoint; deployment status is in the closure matrix.

- **Priority:** P1. **Status:** IN PROGRESS — local WebP optimization, awaiting owner review.
- Eight full-resolution portrait WebP derivatives; PNG originals and landscape artwork preserved. Payload 18.21 → 2.46 MB; existing two-neighbor swipe track unchanged.
- **Report:** [Asset audit and QA](rank05b-portrait-optimization-2026-10-23.md). No commit/push/deployment.

### RANK-05 — Interactive Swipe & Snap

**Current UI status: OWNER APPROVED (RANK-07).** Below: historical implementation checkpoint; deployment status is in the closure matrix.

- **Priority:** P1. **Status:** IN PROGRESS — local prototype, awaiting owner review.
- Native Scroll Snap tracks for series artwork and gender tables; pointer-driven mouse support, click suppression, stationary controls. Home behavior and approved artwork/data preserved.
- No deployment/commit/push. Physical iPhone Safari/Telegram validation remains pending.
- **Report:** [Architecture, prototype and QA](rank05-interactive-swipe-2026-10-23.md).

### RANK-04 — Rankings Controls & Season Picker Polish

**Current UI status: OWNER APPROVED (RANK-07).** Below: historical implementation checkpoint; deployment status is in the closure matrix.

- **Status:** IN PROGRESS — LOCAL UI PATCH / AWAITING OWNER REVIEW · **Priority:** P1.
- **Scope:** separate centered series indicator row; gender label / centered circular indicators / season selector grid; neutral wheel selection band with visible keyboard cue and compact glass-like Done button.
- **Preserved:** owner-approved RANK-03 artwork, rankings/identity data, gestures, wheel semantics, NAV-03 and RANK-02. No commit/push/deploy.
- **Next action:** owner visual review of portrait/landscape controls and picker in both themes.
- **Links:** [RANK-04 review and validation](rank04-controls-picker-2026-10-23.md).

### RANK-03G — Final T100 Cycling Integration & Rankings QA

**Current UI status: OWNER APPROVED (RANK-07).** Below: historical implementation checkpoint; deployment status is in the closure matrix.

- **Status:** IN PROGRESS — LOCAL IMPLEMENTATION / AWAITING FINAL OWNER REVIEW · **Priority:** P1.
- **Scope:** owner-supplied `t100_cycling_final.webp` (2078×378, 211,262 B), entire image preserved via scene-specific contain in the unchanged 5.5:1 frame. Previous cycling assets retained; all other landscape/portrait artwork and data unchanged.
- **Next action:** final owner review of rendered UI and QA report. Approval of source artwork does not mark the overall Rankings UI approved. No commit/push/deploy.
- **Links:** [final integration and QA](rank03g-final-qa-2026-10-23.md).

### RANK-03E — Landscape Showcase Final Polish

**Current UI status: OWNER APPROVED (RANK-07).** Below: historical implementation checkpoint; deployment status is in the closure matrix.

- **Status:** IN PROGRESS — LOCAL PATCH / AWAITING OWNER VISUAL REVIEW · **Priority:** P1.
- **Scope:** sharp Rankings boundary in both orientations; IRONMAN Running focal point 52% proposed; T100 Cycling 60%/40% alternatives prepared, existing 80% retained because skyline and cyclists do not fit together at 5.5:1. Six other compositions and all artwork bytes preserved.
- **Verification:** first/last row, Feedback and physical mouse/touch nav hit tests pass at all seven sizes in both themes; NAV-03 geometry and RANK-02 z-index 40 unchanged. No final crop approval implied.
- **Next action:** owner review of IRONMAN crop and T100 dedicated-composition option. No automatic artwork replacement or generation.
- **Links:** [polish, crop comparison and verification report](rank03e-showcase-polish-2026-10-23.md).

### RANK-03C/D — Landscape Showcase Integration & Performance Audit

**Current UI status: OWNER APPROVED (RANK-07).** Below: historical implementation checkpoint; deployment status is in the closure matrix.

- **Status:** IN PROGRESS — LOCAL IMPLEMENTATION / AWAITING OWNER VISUAL REVIEW · **Priority:** P1.
- **Scope:** восемь approved landscape WebP, responsive picture sources, общий cover 5.5:1 и индивидуальные focal points; portrait bytes/framing сохранены. Performance audit: PASS WITH NOTES; прежний sports chunk warning остаётся.
- **Next action:** review 24 landscape screenshots; отдельно решить композиционные ограничения IRONMAN Running (нижний branding) и T100 Cycling (skyline). Не считать финальные crops owner-approved; artwork не изменялся. Без commit/push/deploy.
- **Links:** [integration/performance/asset report](rank03-landscape-performance-2026-10-23.md).

### NAV-03 — Global Floating Navigation Integration

- **Status:** OWNER APPROVED (GIT-01B instruction) · **Priority:** P1.
- **Scope:** утверждённый NAV-02 интегрирован как default Bottom Navigation на всех применимых страницах. Query-переключатели удалены; 58/48 px, targets ≥44 px, capsule 210 ms, reduced motion и RANK-02 `z-index: 40` сохранены.
- **Next action:** подготовить отдельное разрешение на Git consolidation; owner approval получено явно в GIT-01B, а не выведено из тестов. Commit/push/deploy не выполнялись. DS-01 и landscape artwork вне scope.
- **Links:** [integration report](nav03-integration-2026-10-23.md), [approved prototype history](nav02-prototype-2026-10-23.md).

### UX-01 — Calendar Empty State

- **Status:** IN PROGRESS · **Priority:** P2.
- **Описание:** при некоторых сочетаниях фильтров Calendar может показывать пустой список, например Upcoming + IRONMAN Pro Series после окончания сезона. Нужен оформленный empty state вместо пустого пространства.
- **Acceptance criteria:** различать «Сезон завершён» и обычное «Нет гонок по выбранным фильтрам»; согласовать подходящий русский текст, рассмотреть компактную иллюстрацию календаря или иконку и добавить понятное действие сброса фильтров. Не выводить завершение сезона только из пустого результата: определить отдельное обоснованное условие. Сохранить текущие layout и поведение фильтрации; проверить mobile UI и добавить filter regression tests для обоих состояний и сброса фильтров.
- **Next action:** owner Production closeout review; Preview UI owner-approved, deployed Preview/Production browser tests PASS на target e8a3dba1. Сезонный UI уже deployed; статус остаётся IN PROGRESS до отдельного закрытия.  [Метаданные завершения](../src/data/calendarSeasons.ts): IRONMAN Pro Series 2026 завершён 10.10.2026 в Kona, подтверждено владельцем 18.10.2026. Только Upcoming без поиска показывает «Сезон завершён!» после этой даты в 2026 году; «Результаты сезона» переключает на Past, сохраняя серию и archives. Без подтверждения сезона, при поиске и в будущем году — generic reset. Loading/error не считаются пустым результатом.
- **Links:** [Calendar](../src/pages/CalendarPage.tsx), [season policy](season-transition-2026-2027.md), [developer handbook](maintenance-developer.md).

### REL-01 — Application Versioning

- **Status:** REL-01A LOCAL CANDIDATE / QUALIFIED / AWAITING OWNER REVIEW · **Priority:** P1.
- **Описание:** owner-authorized REL-01A готовит локальную версию 1.0.0 из единого package.json/build metadata. Публикация и release tag не разрешены; Preview/Production пока 0.0.0.
- **Acceptance criteria:** UI и `/api/health` получают согласованную версию из единого источника; проверить существующую цепочку build metadata и добавить version consistency tests. Описать порядок изменения версии и её проверки при релизе, без независимых hardcoded значений в UI/Worker.
- **Next action:** локальная квалификация REL-01A PASS (18/18 fast,14/14 browser exit0,59/59 targeted,58 mobile/7 desktop biographies); согласовать draft notes и отдельно разрешить commit/PR. Исторический versioning implementation checkpoint e8a3dba1 сохранён как provenance, не текущий deployed SHA. CHANGELOG/build metadata/More используют существующий механизм; tag и Production acceptance остаются отдельными этапами.
- **Links:** [version policy](versioning.md), [changelog](../CHANGELOG.md), [package.json](../package.json), [More](../src/pages/MorePage.tsx), [health handler](../worker/index.ts), [deployment procedure](deployment-cloudflare.md).

### DATA-01 — Русские имена атлетов

- **Status:** IN PROGRESS — OWNER · **Priority:** P2.
- **Описание:** продолжающийся ручной проект владельца по проверке локализации. Не генерировать недостающие имена автоматически и не менять identity.
- **Next action:** владелец редактирует только `name_ru` в review CSV; затем dry-run, review и отдельно разрешённая запись. Не запускать audit/export поверх незавершённого ручного CSV: он перезаписывает файл.
- **Links:** [CSV workflow](athlete-name-review.md), [localization registry](../src/data/athletes/athleteLocalization.json).

## Needs Attention / Review

### DEVOPS-03B.2C.4 — Consolidate Qualified Preview Pipeline

- **Status:** Consolidation / PR preparation authorized; merge and deployment prohibited · **Priority:** P1 / Pre-release.
- **Scope:** permanent workflow + five scripts identical to qualified `e6275c6`; related DEVOPS documentation only. Qualification-only triggers/jobs excluded; unrelated backlog/Profile/artifacts preserved.
- **Safety:** activation remains disabled; only Preview push after portable/browser success can deploy. PR and development push cannot publish a Worker.
- **Next:** publish one approved thematic commit and PR; verify mandatory Portable CI and stop for owner review. [Consolidation and first-deployment plan](devops03b2-preview-implementation-plan.md#devops-03b2c4--qualified-pipeline-consolidation-2026-10-28).

### DEVOPS-03B.2C.3R — Fix Artifact Download Layout

- **Status:** Linux Qualification PASS / Awaiting Owner Review · **Priority:** P1 / Pre-release.
- **Scope:** three workflow-only `merge-multiple: true` additions in isolated qualification copy; exact same-run artifact ID and SHA/integrity assertions preserved. One commit/push: `e6275c684b36076053bf60a11950dc03236d1e36`.
- **Results:** [run 40662168379](https://github.com/shyandrey/tri-app/actions/runs/40662168379) SUCCESS; portable/build/lint/release PASS, safety 23/23, browser 7/7, transfer/integrity and artifact-only Wrangler dry-run PASS; live deployment gate SKIPPED.
- **Safety:** development/Preview HEADs unchanged, development index empty, Athlete Profile/artifacts preserved. No deployment or activation. Correction remains qualification-only, not merged into development.
- **Next:** owner review, separate integration and first-deployment authorization. Supersedes C.3 failure below; historical logs retained. [Exact outcome](devops03b2-preview-implementation-plan.md#devops-03b2c3r--artifact-download-layout-correction-2026-10-28).

### DEVOPS-03B.2C.3 — Preview Pipeline Linux Qualification

- **Status:** BLOCKED / Awaiting Owner Review · **Priority:** P1 / Pre-release.
- **Qualification:** one push, `ci/preview-pipeline-qualification` at `027d6eedf14060720eff4476e941cf2bc993ceac`; [run 40588070428](https://github.com/shyandrey/tri-app/actions/runs/40588070428) FAIL.
- **PASS:** Linux portable CI, build/lint/release gate, safety 23/23, package creation, upload/download and ZIP digest. Deployment gate skipped; activation variable absent; no deployment or credentials access.
- **Failure:** download by artifact ID created a nested artifact-name directory; verifier expected root `manifest.json` and stopped with `ENOENT`. Seven browser suites and artifact-only replay NOT RUN. Logs and package preserved.
- **Next:** approve minimal download-directory correction, then new isolated qualification; no automatic fix/retry/push. Development index and unfinished Athlete Profile preserved. [Evidence and proposed correction](devops03b2-preview-implementation-plan.md#devops-03b2c3--linux-pipeline-qualification-2026-10-28).

### DEVOPS-03B.2C.2 — Implement Preview Auto Deploy Pipeline

- **Status:** Implemented locally / Awaiting Owner Review / Deployment disabled · **Priority:** P1 / Pre-release.
- **Pipeline:** portable gate → immutable Worker/static package → seven blocking browser suites → guarded Preview deploy → SHA/routes/artwork smoke. Artifact reuse, fixed Worker/DB, live binding drift checks, stale-SHA rejection, serialized publication, no automatic retry/rollback.
- **Activation:** repository `PREVIEW_AUTO_DEPLOY_ENABLED` must remain absent/false pending separate authorization. No push, PR, deployment, settings or secrets changes made. Owner reports Preview protection and scoped Environment token already configured.
- **Verification:** safety tests 23/23; isolated portable/build/lint/release 18/18 PASS; real package and artifact-only Wrangler dry-run PASS. YAML/shell/syntax checks PASS. Prior Linux browser 7/7 retained, not rerun; new handoff/live smoke still require qualification.
- **Next:** owner diff review, isolated CI qualification with deploy disabled, observed permanent Browser check integration, then separately authorized first deployment and physical iPhone QA. [Implementation, limitations and rollback](devops03b2-preview-implementation-plan.md#devops-03b2c2--local-auto-deploy-implementation-2026-10-28).

### DEVOPS-03B.2C.1R — Resume Preview Branch Protection

- **Status:** BLOCKED — three bounded GitHub GET attempts timed out; no protection write performed.
- **Operation:** `GET /repos/shyandrey/tri-app`, `UND_ERR_CONNECT_TIMEOUT` before HTTP response on all three attempts; retry budget exhausted. Approved JSON unchanged.
- **Preservation:** local branch/HEAD/index unchanged; no PUT, push, merge, deployment or credentials changes. Athlete Profile and unrelated files preserved.
- **Next:** restore GitHub connectivity, then resume the already authorized preflight/application/readback. [Exact result](devops03b2-preview-implementation-plan.md#devops-03b2c1r--bounded-protection-preflight-resume-2026-10-27).

### DEVOPS-03B.2C.1 — Apply Preview Branch Protection

- **Status:** Owner authorized / BLOCKED by GitHub network preflight; protection NOT applied.
- **Verified:** Preview HEAD `3ab99c4805bc33c76a5aca67b94251e7488eacd3`, admin capability, branch not protected, zero rulesets. Exact proposal JSON unchanged.
- **Blocker:** read-only requests twice encountered `UND_ERR_CONNECT_TIMEOUT` before HTTP response; second attempt stopped at collaborators lookup before current CI-check verification. No PUT, code push, direct-push test or deployment.
- **Next:** resume complete read-only preflight once connectivity is stable, then apply/read back the already authorized policy; credentials and Auto Deploy remain separately gated. [Exact operations and preserved state](devops03b2-preview-implementation-plan.md#devops-03b2c1--protection-application-preflight-2026-10-27).

### DEVOPS-03B.2C — Preview Branch Protection & Auto Deploy

- **Status:** Proposal prepared / Awaiting protection and credentials approvals · **Priority:** P1 / Pre-release.
- **Findings:** public personal repository, admin access, sole owner collaborator; Preview unprotected, zero rulesets/environments. Actual required check `Portable verification` (GitHub Actions app 15368).
- **Proposal:** exact Preview PR protection + strict CI + admin enforcement, no force/deletion/bypass; zero independent approvals to avoid impossible owner self-review. Add permanent browser check only after integration/qualification.
- **Auto Deploy:** immutable verified artifact, Preview-only Environment and Worker scope, serialized publication, exact SHA smoke and owner-authorized rollback. Current workflow remains CI-only.
- **Checkpoints:** no protection settings, Environment/secrets/token creation, pipeline activation or first deployment without final owner approval. Granular token/custom-domain compatibility and artifact-only execution still require qualification.
- **Review package:** [exact settings, owner setup, smoke/rollback and validation](devops03b2-preview-implementation-plan.md#devops-03b2c--protection-and-auto-deploy-approval-package-2026-10-27).

### DEVOPS-03B.2B.3 — Safe Push & Permanent Preview Branch

- **Status:** Complete / Preview CI PASS / Awaiting Owner Review · **Priority:** P1 / Pre-release.
- **Baseline:** development and permanent `preview` remote HEADs both `3ab99c4805bc33c76a5aca67b94251e7488eacd3`; six approved commits published, development 0/0, primary branch unchanged and index empty.
- **Safety:** owner Dashboard confirmation dated 2026-10-27 resolves Workers Builds blocker for both Workers; no Cloudflare API retry. GitHub workflow remains CI-only; no deployment, secrets, D1 or protection changes.
- **CI:** [Preview CI 40526401566](https://github.com/shyandrey/tri-app/actions/runs/40526401566), push event on exact approved SHA; **SUCCESS**, first attempt. Portable tests/build/lint/release gate PASS; failure-only artifacts skipped as expected.
- **Next:** separately authorize branch protection/reviewer settings and future Auto Deploy. [Actual outcome and remaining scope](devops03b2-preview-implementation-plan.md#devops-03b2b3--safe-push-and-permanent-preview-branch-2026-10-27).

### DEVOPS-03B.2B.2 — Approved Baseline & Permanent Preview Branch

- **Status:** Approved local consolidation complete / Remote phase completed by DEVOPS-03B.2B.3 · **Priority:** P1 / Pre-release.
- **Approved scope:** qualified QA-05B/QA-05B.1 browser corrections and relevant reports; no qualification-only workflow, controlled-failure job, runtime or unfinished Athlete Profile changes.
- **Verification:** isolated portable tests, build/lint and release gate 18/18 PASS; Official Rankings/Showcase/More browser reruns 3/3 PASS, negative fixtures PASS. Prior Linux qualification 7/7 PASS is preserved.
- **Remote gate:** fresh development HEAD `f99c777`, no `preview` ref; GitHub hooks/deployments 0. Historical Cloudflare accounts API HTTP 403 blocked remote writes at this stage. Current owner Dashboard confirmation resolved it in DEVOPS-03B.2B.3; both authorized pushes are now complete.
- **Details:** [approved scope and actual outcome](devops03b2-preview-implementation-plan.md#devops-03b2b2--approved-baseline-consolidation).

### QA-05B.1 — Final Official Rankings Geometry Fix

- **Status:** Owner Approved / Linux Qualification PASS / Consolidated locally · **Priority:** P1 / Pre-release.
- **Correction:** remaining hero-width assertion uses existing edge-to-edge helper with root clientWidth; strict top/left and all responsive checks preserved. One test file, no runtime/helper/workflow changes.
- **Verification:** local Official Rankings/negative fixtures PASS, standings 20/20 and targeted lint PASS; local build/full lint/release gate reused from QA-05B. Linux **7/7 browser suites PASS**, Portable CI PASS including build/lint/gate; first run, no retries.
- **Evidence:** qualification SHA `fdd7918268326d6eeacef407951c8f1f9d69610a`, [run 40518640960](https://github.com/shyandrey/tri-app/actions/runs/40518640960), [full results](qa05-linux-browser-geometry.md#qa-05b1-final-linux-qualification--pass). Overall run intentionally red only due to inherited controlled-failure artifact job; required jobs PASS.
- **Next action:** qualified candidate approved and consolidated in DEVOPS-03B.2B.2. Geometry blocker resolved; remote promotion awaits deployment-safety confirmation above.

### QA-05B — Linux Browser Geometry Test Correction

- **Status:** Owner Approved / Consolidated locally · **Priority:** P1 / Pre-release.
- **Scope:** three browser tests plus shared test-only geometry assertions/negative fixtures. Actual content width and track dimensions replace incorrect viewport assumptions; CSS-vw heights, artwork, data, navigation and responsive behavior preserved.
- **Local verification:** seven macOS browser suites PASS; seven negative fixtures PASS; standings 20/20; build/lint/release gate 18/18 PASS. No retries.
- **Qualification:** isolated commit `674007db6450e4c8c3999fbcd1cf8b1471a581b4`, [run 40496089575](https://github.com/shyandrey/tri-app/actions/runs/40496089575): Linux portable PASS, browser **6/7 PASS**; Official Rankings FAIL at remaining `hero.width === innerWidth` assertion, line 190. Showcase/More PASS. [Exact failure and minimal follow-up](qa05-linux-browser-geometry.md#qa-05b-linux-first-run-outcome--incomplete-qualification).
- **Historical outcome:** first-failure STOP was honored. The remaining assertion and qualification blocker are resolved by separately authorized QA-05B.1 above (Linux 7/7); earlier failed-run evidence retained.

### QA-05 — Linux Browser Geometry

- **Status:** Investigation accepted / Resolved by QA-05B.1 · **Priority:** P1 / Pre-release.
- **Finding:** confirmed 15px classic desktop scrollbar; root/body/visual and track widths change reversibly when hidden/restored. The three tests incorrectly equate content width with configured viewport width. No runtime regression found in measured geometry/snap.
- **Verification:** macOS three affected suites PASS; Linux geometry/portable PASS, browser four PASS / same three FAIL. One qualification push/run, no retries; unchanged assertions. [Run 40486902378](https://github.com/shyandrey/tri-app/actions/runs/40486902378), [full comparison and proposed correction](qa05-linux-browser-geometry.md).
- **Next action:** historical first-failure STOP was honored; separately approved QA-05B.1 resolved the blocker with Linux 7/7 PASS. See current DEVOPS-03B.2B.2 status above.

### DEVOPS-03B.2B.1 — Approved Baseline & Updated CI Qualification

- **Status:** Local consolidation complete / Qualification findings awaiting Owner Review · **Priority:** P1 / Pre-release.
- **Baseline:** `82a4a6b7293c901ab8d89c06948e9736e8777c46`; local Home `ff2c980`, photo contracts `267fecb`, CI preparation `82a4a6b`. Development branch was not pushed; unfinished Athlete Profile and unrelated artifacts preserved.
- **Linux:** portable verification PASS; controlled failure artifact upload/download/content/7-day retention metadata verified. Browser first runs: Controls, Swipe/Network, Navigation, Calendar PASS; Official Rankings, Showcase and More FAIL. No retries; do not treat the full browser gate as qualified.
- **Evidence:** [Run 40483823503](https://github.com/shyandrey/tri-app/actions/runs/40483823503), isolated branch `ci/preview-integration-qualification`, qualification SHA `33f2acff88d6055b85df80b00670e0140ad1fd44`. Intentional failure job is separate from unexpected browser failures. [Exact scope, diagnostics and next steps](devops03b2-preview-implementation-plan.md#devops-03b2b1--approved-baseline-and-isolated-qualification-2026-10-27).
- **Next action:** historical browser failures resolved by QA-05B.1; approved baseline consolidation continues in DEVOPS-03B.2B.2. Live PR/push/manual Preview triggers remain untested; protections and reviewer settings remain separate work.

### DEVOPS-03B.2A — Preview CI Integration & Branch Protection Preparation

- **Status:** Prepared / Awaiting Owner Review · **Priority:** P1 / Pre-release.
- **Result:** local CI-only permanent candidate for PRs/pushes to `preview`, restricted optional dispatch and qualified report initialization. No deployment; modified triggers have not run on Linux. [Implementation/protection/promotion plan](devops03b2-preview-implementation-plan.md).
- **Owner decisions:** initial branch baseline, PR author/reviewer model (owner cannot approve own PR), exact personal-repository protections, dispatch bootstrap, browser qualification and later granular Preview permissions.

### DEVOPS-03B.1Q.1 — Workflow Context Fix & Linux Qualification

- **Status:** Owner Approved / Closed · **Priority:** P1 / Pre-release.
- **Result:** one workflow-only commit/push `53a1fafb604cb86cee740acc5b6899c677c34640`; [run 40403415627](https://github.com/shyandrey/tri-app/actions/runs/40403415627) SUCCESS, attempt 1. Ubuntu 24.04.5, Node 24.19.0, npm 11.17.0, Python 3.12.3, SQLite 3.45.1. Portable photo/PTO/standings and unchanged release gate (build/lint included) PASS.
- **Scope:** fix only isolated qualification workflow; primary candidate/runtime/tests and unrelated work preserved. Failure-artifact step correctly skipped on success, upload path not execution-qualified. Browser/native/archive suites remain separate.
- **Next action:** DEVOPS-03B.2A prepared; separately authorize DEVOPS-03B.2B integration. No automatic deployment authorized. [Exact diff, results and limitations](devops03b1-ci-portability.md#devops-03b1q1--workflow-context-correction-and-linux-pass).

### DEVOPS-03B.1Q — GitHub Actions Linux Qualification

- **Status:** Owner Approved / Closed · **Priority:** P1 / Pre-release.
- **Result:** isolated `ci/preview-qualification` pushed once at `05b65af0bdb81b4657ca8f0e029c97d193951535`; [run 40401545326](https://github.com/shyandrey/tri-app/actions/runs/40401545326) FAIL before runner execution (0 jobs/artifacts). Linux tests NOT RUN; no application defect established.
- **Historical failure resolved:** Q.1 moved report initialization into a step and passed Linux qualification. Initial failure retained as evidence; owner approval closes qualification. [Evidence and proposal](devops03b1-ci-portability.md#devops-03b1q--github-actions-qualification-attempt).
- **Preservation:** primary branch/index, Home/Profile work, QA-03B and artifacts untouched; no Preview/Production deployment, credentials/configuration changes or `preview` branch creation.

### DEVOPS-03B.1 — CI Portability & Preview Pipeline Preparation

- **Status:** Implemented / Awaiting Owner Review · **Priority:** P1 / Pre-release.
- **Result:** secret-free PR/manual workflow candidate, pinned Node/actions, explicit portable suite and unchanged release gate. Isolated macOS copy + fresh `npm ci`: photo 25/25, PTO 44/44, official standings 20/20, release gate 18/18 PASS (includes build/lint and Calendar/navigation/ranking). Full Git history required by Feedback migration integrity test.
- **Limitation:** Linux runner/container unavailable; Linux and GitHub execution NOT VERIFIED. Browser qualification remains separate; no automatic retry or deployment. [Command matrix, evidence and DEVOPS-03B.2 plan](devops03b1-ci-portability.md).

### QA-03B — Photo Test Contract Modernization

- **Status:** Owner Approved · **Priority:** P1 / Pre-release.
- **Result:** pinned approved identity/photo-state contract, preserved Franzi rejection, separate portable/native/archive suites; exact historical replay retained. Full local photo 41/41, portable clean-copy 25/25, complete node:test 284/284; production build/lint and release gate PASS. [Changes, commands and CI limitations](qa03-historical-photo-tests.md#qa-03b--photo-test-contract-modernization).
- **Next action:** qualify the portable group on Linux for DEVOPS-03B. Native Swift/macOS and full-history/staging archival groups remain explicit local requirements. No runtime/data/artwork changes or deployment.

### QA-03 — Historical Photo Test Failures Investigation

- **Status:** Investigation Complete / Awaiting Owner Review · **Priority:** P1 / Pre-release.
- **Findings:** exact same six photo assertions fail on current and c8f52e02 (27/33 PASS): stale catalog/coverage assumptions, incomplete historical photo baseline and intentional Franzi photo rejection. No new runtime photo defect found; 73 approved batch images retain identity/hash continuity, 81 profile routes and 221 runtime images pass local browser checks.
- **Next action:** separately authorize test-maintenance and archive/CI portability work; do not weaken identity checks, restore the rejected photo or claim full suite PASS. [Root causes and release assessment](qa03-historical-photo-tests.md).


### BOT-03 — Retire unused Preview News receiver

- **Status:** NEEDS REVIEW · **Priority:** P2.
- **Описание:** public @tri_app_bot перенесён в Production; старый Preview News endpoint/config ещё не отключён. Preview News GET и существующие D1 records должны сохраниться.
- **Next action:** отдельно согласовать отключение legacy receiver; сохранить NEWS_TELEGRAM_CHANNEL_ID, test-bot commands/Feedback и Production News/Feedback. Не выполнять автоматический возврат public webhook на Preview.
- **Links:** [cleanup safeguards](telegram-commands.md#operational-follow-ups).

### BOT-04 — Permanent Preview Observability policy

- **Status:** NEEDS REVIEW · **Priority:** P2.
- **Описание:** временная Preview Observability остаётся включённой после устранения command incident; invocation logs, traces и issues отключены.
- **Next action:** выбрать permanent settings либо отключение после review хранения, sampling и privacy; никаких unfiltered Telegram payload logs.
- **Links:** [safe diagnostics](telegram-commands.md#safe-503-diagnostics).

### DOC-02 — Сверить устаревшие статусы в документации и release output

- **Status:** NEEDS REVIEW · **Priority:** P2.
- **Описание:** Текущие documentation claims исправлены в DOC-01; historical snapshots сохранены с датами. Release policy/output всё ещё содержит country-conflict wording/старый allowlist, хотя фактический full-regeneration FAIL теперь ID drift. Photo-review regression запускается отдельно и не входит в release runner. Изменения scripts/tests не входят в DOC-01.
- **Next action:** отдельным code maintenance review согласовать release diagnostics и состав gate с текущими evidence. Сохранить исторические checkpoints с датами; не превращать UNKNOWN в PASS без evidence и не открывать заново исправленные country issues.
- **Links:** [scripts](scripts.md), [News operations](latest-news.md), [production runbook](deployment-cloudflare.md), [release policy](../scripts/release-policy.mjs).

## Backlog

### CAL-08 deferred backlog

Status as of 2026-12-30 after owner acceptance: **DEFERRED**, not automatically activated by Season Switch completion.

| ID | Preserved scope / next decision |
| --- | --- |
| DATA-OPS-01 | Qatar import retrospective: simplify import/release workflow; historical integrity projections, clean-tree guards, complete pre-publication qualification and batch diagnosis of independent failures. |
| DATA-OPS-02 | Screenshot-assisted manual sports import: owner screenshots → ChatGPT extraction → shared canonical validation/application; no invented data or approval bypass. |
| TECH-RELEASE | Move availability/identity verification of TRI_SHOWCASE_ORIGINALS and bounded Keychain/release-credential diagnostics into initial release preflight. Use existing credentials, owner system confirmation when required, sanitized exit/error evidence and actual read-only permission checks; distinguish access, DNS/network, TLS and authentication failures. Never log secrets, broaden permissions, bypass TLS or retry upload automatically. |
| TECH-QA-01 | Preserve and triage three historical athlete-photo FAIL and one historical CAL-03A artwork FAIL; no automatic assertion relaxation. |
| QA-ARCH-01 | Explicit browser season-profile contracts and maintenance of historical regression expectations. |
| DEV-TOOLS-01 | Evaluate native ChatGPT macOS tooling before resuming the paused development-tool workstream. |
| Dev Bridge 5F.4 | PAUSED; candidate MCP review and source-switch qualification remain incomplete. Resume only under separate owner scope. |


### DEVOPS-03A — Automated Preview Deployment Architecture & Security Audit

- **Status:** Audit Complete / Awaiting Owner Review · **Priority:** P1 / Pre-release.
- **Result:** proposed protected `preview` promotion, secret-free CI, verified release packaging and Preview-only deployment credentials; current SHA-check gap, permission qualification and QA-03/browser stability remain enablement gates. [Architecture and security audit](devops03-preview-cicd-audit.md).
- **Scope:** documentation only; no workflow, branch, token, settings or deployment changes. DEVOPS-02 remains a separate Codex Cloud development task.

### DEVOPS-03B — Automated Preview Deployment Implementation

- **Status:** Planned / Pending Architecture Approval · **Priority:** P1 / Pre-release.
- **Next action:** approve DEVOPS-03A decisions, qualify CI/tests and granular permissions, implement reviewed packaging/guards, then separately authorize setup and a supervised Preview deployment. Production stays manual; no implementation authorized by this entry.
- **Links:** [Implementation stages and open decisions](devops03-preview-cicd-audit.md#10-complexity-decisions-and-devops-03b-plan).


### DEVOPS-03B.2B — Branch & CI Integration

- **Status:** Planned · **Priority:** P1 / Pre-release.
- **Next action:** separately authorize reviewed commit/push, future `preview` branch and protection/PR setup; qualify permanent PR/push triggers and failure artifacts. CI only, no deployment. [Plan](devops03b2-preview-implementation-plan.md#owner-decisions-and-next-stages).

### DEVOPS-03B.2C — Cloudflare Preview Auto Deploy

- **Status:** Planned · **Priority:** P1 / Pre-release.
- **Next action:** separately approve verified-artifact publication, scoped Preview permissions/custom-domain compatibility and supervised first deployment; no Production access or D1 migrations. [Isolation and permission requirements](devops03b2-preview-implementation-plan.md#deployment-architecture-for-devops-03b2c--planned).

### Browser CI qualification

- **Status:** Pending.
- **Scope:** fresh-process Linux Chromium/CDP, navigation stability, Rankings/swipe/network assertions and failure screenshots; no silent retries. Separate from the qualified portable gate; no new task ID allocated. [Qualification plan](devops03b2-preview-implementation-plan.md#browser-ci-qualification--pending-separate-gate).

### RANK-01 — Official Series Rankings Integration

- **Status:** UI OWNER APPROVED; remaining data lifecycle / Production rollout IN PROGRESS · **Priority:** P1 · **Target:** Before v1.0.0.
- **Описание:** интегрировать официальные standings IRONMAN Pro Series и T100 / Triathlon World Tour, отдельно для мужчин и женщин, за сезоны 2024, 2025 и 2026 там, где применимо.
- **Acceptance criteria:** официальные места и очки без выдуманных расчётов; сохранить форматы соревнований каждого сезона. Записывать source provenance и даты snapshots; обеспечить stable mapping к 300W athlete IDs и переходы в профили. Нужны import validation, conflict reporting и regression tests. Официальные standings не подменяют внутреннюю ranking formula 300W.
- **Historical next action (superseded by RANK-07 approval):** owner review локальной страницы Rankings: IRONMAN/T100 × 2024–2026 × Men/Women, официальный top-10, переходы в профили, wheel picker и swipe. [Отчёт UI](official-rankings-ui-2026-10-22.md). Не отмечать DONE до owner E2E; финальные showcase artwork и полнота standings сверх top-10 остаются отдельными задачами.
- **Local registries:** T100 — 6 таблиц / 60 verified rows ([отчёт](t100-registry-application-2026-10-21.md)); IRONMAN — 6 таблиц / 60 owner-approved CSV rows, все identity CONFIRMED после owner approval 22.10.2026 ([отчёт](ironman-standings-preparation-2026-10-21.md)). Значения registries при UI integration не изменялись. Исторические 2024/2025 остаются HISTORICAL_FINAL_PENDING_CONFIRMATION; 2026 — LIVE, без обещания автоматического обновления.
- **Links:** [Data Source Policy](scripts.md#data-source-policy), [season policy](season-transition-2026-2027.md), [внутренний ranking](../src/utils/athleteRanking.ts).

- **Owner decision — 22.10.2026:** отдельный комплект из восьми landscape showcase, ориентировочно 5:1–6:1. Portrait PNG сохраняются; до нового утверждённого комплекта не менять кадрирование, не повышать высоту showcase и не генерировать artwork самостоятельно. Back/Feedback выполняются отдельно в UI v2.2A.

### FAV-01 — Favorite Athletes

- **Status:** TODO · **Priority:** P2 · **Target:** Post-release.
- **Описание:** добавление и удаление атлетов из избранного, отдельный список избранных.
- **Acceptance criteria:** user-specific persistent storage; синхронизация между устройствами там, где поддерживается. Сохранять stable athlete IDs и изоляцию пользовательских списков.
- **Next action:** спроектировать идентификацию пользователя, хранение, доступность cross-device sync и UI; согласовать проверки сохранения, удаления и изоляции до реализации.
- **Links:** [developer handbook](maintenance-developer.md), [Telegram integration](telegram-commands.md).

### FAV-02 — Athlete Finish Notifications

- **Status:** TODO · **Priority:** P2 · **Target:** Post-release · **Dependency:** FAV-01.
- **Описание:** уведомлять пользователя, когда у избранного атлета появляется проверенный результат гонки; Telegram bot integration.
- **Acceptance criteria:** указывать атлета, гонку, место и finish time, когда доступны; не придумывать отсутствующие значения. Исключить duplicate notifications; обеспечить opt-in и настройки уведомлений.
- **Next action:** после [FAV-01](#fav-01--favorite-athletes) согласовать событие verified result, deduplication, preferences и изолированную Telegram delivery; предусмотреть regression tests повторной обработки и opt-out.
- **Links:** [results workflow](import-race-results.md), [Telegram operations](telegram-commands.md).

### FAV-03 — Ranking Movement Notifications

- **Status:** TODO · **Priority:** P2 · **Target:** Post-release · **Dependencies:** FAV-01, RANK-01.
- **Описание:** определять подтверждённые изменения в официальных standings серий и уведомлять о значимых перемещениях избранных атлетов.
- **Acceptance criteria:** указывать серию, предыдущее и новое место; исключить дубликаты и шумные уведомления, учитывать пользовательские preferences. Сравнивать подтверждённые snapshots соответствующих серии, сезона и пола.
- **Next action:** после [FAV-01](#fav-01--favorite-athletes) и [RANK-01](#rank-01--official-series-rankings-integration) согласовать критерий значимости, snapshot comparison, deduplication и tests настроек пользователя.
- **Links:** [Telegram operations](telegram-commands.md), [Data Source Policy](scripts.md#data-source-policy).

### ATH-05 — PTO enrichment follow-up и evidence maintenance

- **Status:** TODO · **Priority:** P2.
- **Описание:** незакрытые вопросы после ATH-01/02; завершение основного scope не означает approval этих полей или исправление tooling/performance limitations.
- **Field review:** shared YouTube Jackson Laundry / Lisa Becharas и AGE/BORN Lisa остаются HOLD; 57 rejected/unsupported social URLs исключены. Нужна отдельная проверка identity/эквивалентности URL и owner approval перед импортом.
- **Tooling:** piped Python parser stdin может зависать; успешный workaround — file stdin. Ограничение документировано, parser behavior не исправлялся.
- **Performance:** build предупреждает о sports chunk ~1,2 MB; доставка полных JS/CSS в Production проверена по SHA-256. Оценить performance отдельно; не закрывать сетевой риск OPS-02.
- **Evidence:** локальный HTML archive `/Users/andrey.shubin/Projects/tri-app-archives/pto-photo-cohort-2026-10-20/` содержит 221 verified snapshots; integrity PASS. Off-device backup пока не выполнен; копирование/загрузка требуют отдельного approval.
- **Next action:** отдельно согласовать field review, диагностику parser, измерения chunk performance и защищённый off-device backup; не менять HOLD/SKIP автоматически.
- **Links:** [field review](athlete-pto-owner-field-review-2026-10-20.md), [archive recovery и parser limitation](athlete-pto-photo-application-2026-10-20.md).

### ATH-03 — Editorial biographies for top athletes

- **Status:** IMPLEMENTED LOCALLY / FROZEN v1.0.0 SCOPE — 57 approved biographies; publication and Preview visual QA pending (supersedes historical TODO) · **Priority:** P3.
- **Описание:** reviewed Russian biographies top cohort, claim-level evidence; historical checkpoint was 1/1167, superseded by ATH-BIO-01: 57 exact approved integrations. Детализация DATA-02, не замена/закрытие задачи.
- **Next action:** preserve the existing 57 integrations and paragraph formatting in the publication candidate; separately authorize Preview publication and visual QA. Historical fact-list/editorial expansion step is superseded by content freeze.
- **Links:** [model, sources, workflow](pre-release-readiness-2026-10-18.md#ath-03--editorial-biographies-for-top-athletes), DATA-02.

### ATH-04 — Verified key achievements

- **Status:** POST-RELEASE / ARCHIVED RESEARCH — owner content freeze 2026-11-11; no runtime integration · **Priority:** P3.
- **ATH-04A checkpoint:** 57/57 local cohort reviews; 24 official-source entries/observations, 44 local candidates pending corroboration. Historical career review incomplete; T100 year metadata, Frankfurt format and record claims explicitly held. [Dataset, coverage and blockers](athlete-achievements/README.md). Existing Kristian items and all profiles remain unchanged. Resume with direct official evidence; do not infer titles from LIVE standings.
- **ATH-04B:** 57/57 external career reviews; 168 verified records, including all 24 ATH-04A entries unchanged. 40/44 initial candidates officially corroborated; 4 still await official evidence, plus 26 historical leads held. Categories 9–11 and historical record wording require separate owner review. Høgenhaug Almere-2021 WORLD/European biography discrepancy flagged; biography untouched. Validator and biography integrity 6/6 PASS. No exhaustive-career completion claim or runtime import. [Current review and full coverage](athlete-achievements/README.md).
- **Описание:** verified structured achievements с competition/season/evidence; сейчас 1 профиль, 4 пункта. Сохранить approved Kristian text/icons.
- **Next action:** source/identity/season review и owner approval до schema/icon adapter changes; scope M, зависимости provenance и DATA-02, tests порядка/уникальности/иконок/ID/ranking.
- **Links:** [model, sources, workflow](pre-release-readiness-2026-10-18.md#ath-04--verified-key-achievements), DATA-02.
- **ATH-04C (2026-11-11):** final eight-category matrix covers 57/57 athletes; 118 verified entries, 66 historical entries excluded by scope, 29 held candidates. ID35 Høgenhaug: both owner-approved world-title corrections applied to Markdown and integrated text; all 57 biographies match, other data unchanged. Validator + biography 6/6, athlete audit (0 issues), build and lint PASS. Localization test reproduces known TECH-01 ID reassignment; no generated output imported. [Matrix, sources and verification](athlete-achievements/v1-matrix.md). Next: owner editorial review; no runtime achievements import.


### DATA-05 — Переход сезона 2026 → 2027

- **Status:** BACKLOG — POLICY DOCUMENTED, IMPLEMENTATION NOT STARTED · **Priority:** P2.
- **Описание:** approved scope IRONMAN / IRONMAN 70.3 / T100 под TWT; Roth — отдельная гонка без нового фильтра. T50, Challenger и WTCS исключены. Policy approved и committed 243d9a565d937a41c0131ed189aae24b33ae3301; новые гонки/assets/код не добавлены. DATA-03 завершена; реализация сезона 2027 не начата.
- **Next action:** получить verified calendar и отдельный approved plan для archive 2026, 2027 editions, Roth visibility/aliases и showcase imagery. Не копировать даты и не мигрировать IDs автоматически.
- **Links:** [season policy и implementation gaps](season-transition-2026-2027.md), [source policy](scripts.md#data-source-policy), TECH-01.


### OPS-01 — GitHub Actions: automatic preview, manual production approval

- **Status:** BACKLOG · **Priority:** P2.
- **Описание:** запланированная автоматизация; текущая deployment procedure остаётся ручной.
- **Next action:** предложить workflow, approval gate и изоляцию credentials/environments; согласовать до создания CI или изменения deployment.
- **Links:** [deployment procedure](deployment-cloudflare.md).

### QA-01 — Android Telegram Mini App validation

- **Status:** BACKLOG — UNVERIFIED · **Priority:** P1.
- **Описание:** реальные iPhone проверки сообщены владельцем; Android нельзя считать проверенным по desktop/browser suites.
- **Next action:** выполнить согласованный сценарий на реальном Android в Telegram, записать устройство/версию/сеть и результаты навигации, results/search/News/Feedback. Отправка Feedback требует отдельного разрешения.
- **Links:** [operational checks](deployment-cloudflare.md), [navigation](navigation.md), [Feedback](feedback.md).

### OPS-03 — D1 backup/restore drill

- **Status:** BACKLOG · **Priority:** P2.
- **Описание:** recovery procedure документирована, практический restore drill не подтверждён. Данные Feedback могут содержать персональную информацию.
- **Next action:** согласовать безопасный backup и проверку восстановления в отдельной recovery DB с ограниченным доступом; не использовать production или preview как тестовую цель.
- **Links:** [D1 recovery runbook](deployment-cloudflare.md).

### DATA-02 — Проверенные биографии и достижения атлетов

- **Status:** BACKLOG · **Priority:** P3.
- **Описание:** постепенное расширение editorial content; не заполнять отсутствующие факты догадками.
- **Next action:** выбрать атлетов, собрать source evidence и получить approval текста/иконок перед изменением профилей.
- **Links:** [Data Source Policy](scripts.md#data-source-policy), [curated men](../src/data/athletes/men.ts), [curated women](../src/data/athletes/women.ts).

## Known Issues / Technical Debt

### TECH-01 — Full regeneration переназначает stable athlete IDs

- **Status:** OPEN — KNOWN LIMITATION · **Priority:** P1.
- **Описание:** после устранения country conflicts full-regeneration validation доходит до проверки сохранности данных и FAIL: сортировка с `10000 + index` меняет IDs, например Emmanuel Lejeune 20010 → 10140. Реальный каталог не заменялся; проверялся только временный output. Release gate PASS не означает full-regeneration PASS.
- **Next action:** отдельно спроектировать сохранение существующих IDs и тесты migration/regeneration. До approval не менять generator, не ослаблять проверки/allowlists и не переносить full-regenerated output в каталог. Для обычного импорта использовать reviewed incremental workflow.
- **Links:** [generator](../scripts/find-next-athletes.mjs), [full-regeneration validation](../scripts/test-athlete-localization.mjs), [ID safeguards](scripts.md).

### OPS-02 — Intermittent JS/assets delivery без VPN

- **Status:** OPEN — DIAGNOSIS INCOMPLETE · **Priority:** P1.
- **Описание:** на отдельных Mac/Windows сетях наблюдались partial transfers, resets/timeouts custom domains; VPN менял доступность. Работающий iPhone Mini App не доказывает глобальную доступность. Конкретная причина и виновная сторона не установлены.
- **Next action:** согласовать минимальную повторную диагностику с полными byte counts, устройством/сетью/VPN и сравнением custom domain/workers.dev; любые изменения сети/Cloudflare — только после отдельного approval.
- **Links:** [asset smoke / network caveats](deployment-cloudflare.md).

### TECH-02 — Photo extraction can nominate non-portrait assets

- **Status:** OPEN — SYSTEMIC RISK · **Priority:** P1.
- **Описание:** Franzi Hofmann (ID 172) displayed a Sailfish sponsor logo. On 2026-10-12 the PTO profile has `no-pic` without `src`; sponsor image is separate. The targeted fix is included in the owner-confirmed DATA-03 production release; runtime rejection removes this specific association; original/optimized files and generated registry are retained. Historical extraction cause is not proven.
- **Next action:** separately approve pipeline safeguards. Current discovery scans all page images, generic filtering relies on URL/alt keywords, and opaque sponsor URLs can remain candidates. Require explicit portrait-region evidence and reject sponsor ancestry before nomination; keep visual approval. No bulk regeneration authorized; systemic risk remains OPEN.
- **Links:** [PTO profile](https://stats.protriathletes.org/athlete/franzi-reng), [manual rejection](../src/data/athletes/photoReview.ts), [extractor](../scripts/athlete-photo-core.mjs), [regression](../scripts/test-athlete-photo-review.mjs).

### TECH-03 — Runtime result IDs зависят от порядка общего массива

- **Status:** OPEN — MAINTENANCE LIMITATION · **Priority:** P2.
- **Описание:** `results/index.ts` назначает IDs через `index + 1`. Вставка или перестановка batch в середине может сдвинуть существующие IDs; importer сам по себе не гарантирует сохранность после ручного wiring. Это отдельный риск от athlete ID drift TECH-01.
- **Next action:** сохранять полный baseline старых rows/IDs и проверять append integration. Любое изменение ID architecture требует отдельного design review; текущий DOC-01 не меняет реализацию.
- **Links:** [results index](../src/data/results/index.ts), [import safeguards](import-race-results.md), [developer handbook](maintenance-developer.md).

## Recently Completed

- **CAL-08 — CLOSED / OWNER ACCEPTED (2026-12-30):** Production Season Switch 2027 deployed and accepted after physical-iPhone owner verification; exact identities, permanent evidence and retained limitations in [CURRENT STATE](#current-state).

### ATH-01 — Verified social media links

- **Status:** DONE · **Priority:** P2 · **Date:** 20.10.2026.
- **Описание:** 221 approved PTO profile mappings; 210 enriched athlete profiles. Verified social links и monochrome SVG Facebook/X/Website опубликованы в Production. Full-cohort expansion добавил 720 полей (651 + 60 + 9), без пересечений и замен; исходный 20-athlete pilot и provenance сохранены. YouTube Kristian сохранён; HOLD/SKIP исключены.
- **Production evidence:** SHA `c8f52e02a75e0b413dddbfee77f477232c5301d3`; Version ID `33a50c35-9dda-4234-afdc-2d05c918d846`; Deployment ID `80ddc247-1881-4a55-a7a3-08a38415d588`. `check:production` и независимая проверка SHA обоих hostnames PASS; версия остаётся 0.0.0.
- **Validation:** автоматизированные Production E2E/browser checks на 320/390/768 px PASS (профили, возраст, ссылки, SVG); это не новая owner-confirmed проверка iPhone/Android. Registry tests 4/4 PASS; 1167 athlete IDs, 4592 результата и ranking неизменны. News/Feedback operational, очередь без pending/failed/retryable/leases; Preview deployment и D1 не изменились.
- **Next action:** завершено в согласованном scope; оставшиеся поля и эксплуатационные ограничения — ATH-05. Новые импорты требуют отдельного approval.
- **Links:** [application report](athlete-pto-photo-application-2026-10-20.md), [field review](athlete-pto-owner-field-review-2026-10-20.md), [model/workflow](pre-release-readiness-2026-10-18.md#ath-01--verified-social-media-links).

### ATH-02 — PTO BORN and competition age

- **Status:** DONE · **Priority:** P2 · **Date:** 20.10.2026.
- **Описание:** 197 AGE/BORN profiles из 221 photo-cohort athlete. PTO reported AGE и verified BORN хранятся раздельно с raw values, source timestamps и snapshot hashes. Competition age = calendar year − BORN; AGE-only скрывается после года наблюдения. Точный DOB не выводится.
- **Production evidence:** опубликовано вместе с ATH-01 на SHA `c8f52e02a75e0b413dddbfee77f477232c5301d3`; version/deployment IDs указаны в ATH-01. Production browser checks PASS: Marten Van Riel — 34, Sam Laidlow — 28, Taylor Knibb — 28 в 2026 году. Исходный pilot, athlete IDs, результаты и ranking сохранены.
- **Next action:** завершено; AGE/BORN Lisa Becharas остаются HOLD в ATH-05. Не обновлять raw AGE или DOB догадками.
- **Links:** [application report](athlete-pto-photo-application-2026-10-20.md), [age policy](pre-release-readiness-2026-10-18.md#ath-02--birth-date-and-calculated-age).

### BOT-05 — Branded Mini App Splash Screen

- **Status:** DONE · **Priority:** P1 · **Date:** 17.10.2026.
- **Описание:** владелец принял текущий native Telegram Splash Screen public @tri_app_bot для v1.0.0. SVG 512×512, один заполненный path молнии; Main Mini App URL `https://300w.app/` и Fullsize mode сохраняются.
- **Approved design:** Splash background и Header `#0F1115`, brand yellow `#F3B72B`, одинаковый визуальный стиль light/dark Telegram themes. Оригинальная геометрия Home LightningIcon; прозрачный canvas. Для v1.0.0 не добавлять отдельный animated loading screen в приложение; встроенная анимация Telegram не контролируется этой задачей.
- **Owner acceptance:** текущий Splash Screen принят владельцем 17.10.2026. Telegram применяет platform-specific icon tint; brand yellow `#F3B72B` не гарантирован. Низкий контраст в Telegram Desktop Preview — принятое ограничение v1.0.0. Это решение владельца, не подтверждение новых device tests; QA-01 остаётся отдельной задачей.
- **Asset validation (17.10.2026):** владелец подтвердил требования BotFather: SVG canvas 512×512 и ровно один path (WEBP/TGS — альтернативы). `/tmp/300w-bot05/300w-splash-final.svg`: 229 bytes, XML/512×512/one-path/transparency PASS, исходные path и stroke сохранены; viewBox 0 0 24 24 масштабируется в canvas 512×512. PNG preview `/tmp/300w-bot05/300w-splash-final-preview.png` на `#0F1115` визуально проверен локально. Production assets не изменены.
- **Owner rendering evidence (17.10.2026):** после перехода к single filled path в координатах 512×512 геометрия и масштаб PASS; Desktop Splash Preview на `#0F1115` показывает почти чёрную молнию. Предыдущая Asset validation выше относится к первоначальному локальному SVG, не подтверждает клиентский цвет.
- **Verified color investigation:** [iOS source](https://github.com/TelegramMessenger/Telegram-iOS/blob/master/submodules/WebUI/Sources/WebAppController.swift) использует template mask: для тёмного заданного фона основной tint — фон + 5% белого, отдельно shimmer. [Android source](https://github.com/DrKLO/Telegram/blob/master/TMessagesProj/src/main/java/org/telegram/ui/web/BotWebViewContainer.java) применяет собственный tint: для тёмного фона HSV saturation +0.025 (условно), value +0.15, отдельно gradient. SVG fill не сохраняется этими ветками. В опубликованном botAppSettings нет icon-color или цветного WEBP/TGS media field; смена формата не подтверждена как способ сохранить жёлтый. Точная реализация Desktop Preview и соответствие исходников установленным версиям клиентов остаются UNKNOWN.
- **Local experiment:** `/tmp/300w-bot05/tint-comparison.png` — приближение основного tint без shimmer, не screenshot Telegram. Для фонов `#0F1115`, `#14171C`, `#1C2026`, `#242A32` расчётный контраст iOS 1.12–1.16:1, Android 1.41–1.58:1; осветление графита не даёт убедительного решения. Жёлтый `#F3B72B` остаётся brand intent, не гарантией splash rendering.
- **Next action:** дополнительных Splash Screen работ до релиза не требуется. Сохранить background/header `#0F1115`, текущий SVG, URL и Fullsize. Не добавлять отдельный animated loading screen для v1.0.0. Возможные будущие улучшения требуют отдельного scope/approval.
- **Links:** [Telegram operations](telegram-commands.md), [loading screen settings](https://core.telegram.org/bots/features#customizable-loading-screens), [app settings schema](https://core.telegram.org/constructor/botAppSettings), [Home lightning](../src/components/AppIcons.tsx), QA-01.

### BOT-02 — BotFather commands и Menu Button

- **Status:** DONE · **Priority:** P2 · **Date:** 17.10.2026.
- **Evidence:** owner-confirmed Telegram command menu показывает `/start`, `/app`, `/help`. Владелец ранее подтвердил Main Mini App enabled и default Menu Button `300W⚡️` → `https://300w.app/`; это owner-confirmed evidence, не новая Bot API проверка.
- **Next action:** сохранять текущие команды, Menu Button и Main Mini App URL; Splash Screen отслеживается отдельно в BOT-05.
- **Links:** [command operations](telegram-commands.md).

### BOT-01 — Dedicated Telegram command webhook

- **Status:** DONE — CORE FUNCTIONALITY · **Priority:** P1 · **Date:** 2026-10-17.
- **Описание:** public @tri_app_bot webhook успешно перенесён с Preview News endpoint на `https://tri-app.shy-andrey.workers.dev/api/telegram-public-webhook` по подтверждению владельца. Production News/Feedback остаются у @tri_app_prod_bot; Preview commands/Feedback — у @tri_app_preview_bot.
- **Owner-confirmed E2E:** Production `/start`, `/app`, `/help`, кнопка открытия `https://300w.app` и доставка тестового Feedback в Telegram-группу — PASS. Ранее Preview `/start`, `/app`, `/help` и Feedback с PREVIEW marker также подтверждены владельцем. Это реальные owner checks, не результаты mocks.
- **Automated read-only evidence (2026-10-17):** Production SHA `9abd8c47a87b34cdaff9fb54f4f673058b5511af`, version `431a164d-b2a0-44e6-9651-8e98bfebf5f7`, deployment `4c65e3da-9a9c-4e64-96f4-2fe5733cc819`; восемь secret bindings и ordinary vars подтверждены без чтения значений secrets. Feedback sent=4; pending/failed/retryable/active и expired leases=0. News GET 999 → 997 → 996; Feedback protected. Preview SHA `f1a95114b29fe56b1a76596bb2da8ce8b895ff5e`, deployment/bindings/D1 identity и News/Feedback responses совпадают с baseline. Полное содержимое D1 не сравнивалось; Telegram getWebhookInfo при closeout не вызывался.
- **Next action:** BOT-02/BOT-03/BOT-04 остаются открытыми. Persistent command deduplication отсутствует: неоднозначные send failures/retries могут дать повторные ответы. Не откатывать автоматически на версию без public route. Исторические command/workerd tests и release gate PASS не запускались повторно в documentation closeout.
- **Links:** [command operations](telegram-commands.md), [handler](../worker/telegram/commands.ts), [tests](../scripts/test-telegram-commands.mjs), [production runbook](deployment-cloudflare.md).

### DOC-01 — Developer and Owner Maintenance Handbooks

- **Status:** DONE · **Priority:** P2 · **Date:** 13.10.2026.
- **Описание:** созданы два практических руководства для разработчика и владельца, source-of-truth map, validation/STOP boundaries и ссылки на canonical workflows. Уточнены country status, keep-vars и ограничения photo tests.
- **Evidence:** владелец согласовал оба handbook и финальный walkthrough. Сценарии изменения даты гонки и русского имени успешно проверены по текущему коду: файлы, поля, примеры, команды, Git, Preview и отмена. Проверка была read-only относительно application/data; реальные даты/имена не менялись. Локальные ссылки, пути, npm-команды и diff checks проверены.
- **Next action:** поддерживать руководства при изменении реализации. DOC-02, TECH-01, TECH-02, TECH-03 и OPS-02 остаются открытыми; закрытие DOC-01 не разрешает deploy или исправление этих задач.
- **Links:** [developer handbook](maintenance-developer.md), [owner handbook](maintenance-owner.md), [scripts](scripts.md), [deployment/recovery](deployment-cloudflare.md), [name review](athlete-name-review.md).

### DATA-03 — Kona 2026: production release

- **Status:** DONE · **Priority:** P1 · **Date:** 12.10.2026.
- **Описание:** Релиз завершён по подтверждению владельца. Production SHA `3861531cac5570765e242e697fcb03dde271dde6`; version `c3f601c7-592a-4e4c-973c-6898c62fdc68`. Kona: 99 результатов (52 MPRO / 47 WPRO, 77 finishers / 22 DNF), 99 links, IDs 4494–4592, SOF men 92.79 / women 96.82. В релиз входят approved country corrections, Policy V2/More и placeholder FH для Franzi. Ranking formula и stable IDs сохранены; рейтинг учитывает новую гонку.
- **Evidence:** preflight release gate 17/17 PASS (30,2 с), targeted snapshot/photo/identity tests 24/24 PASS; preview assets проверены полностью. Владелец подтвердил успешный production release и ручную проверку Telegram Mini App на iPhone — PASS. Production SHA/version в этой записи сообщены владельцем; live-проверки при закрытии документации не выполнялись. Browser gate на финальном target не повторялся; Android не подтверждён.
- **Next action:** обычный monitoring по runbook; TECH-01, TECH-02 и OPS-02 остаются открытыми. Повторный импорт или deploy не требуется этой задачей.
- **Links:** [PTO Kona 2026](https://stats.protriathletes.org/race/im-hawaii/2026/results), [production snapshot](deployment-cloudflare.md#live-production-and-manual-deployment), [canonical workflow](scripts.md#canonical-workflow).

### DATA-04 — Data Source Policy V2 и country corrections

- **Status:** COMPLETED · **Priority:** P1 · **Date:** 2026-10-11.
- **Описание:** PTO → World Triathlon policy и ссылки More; Lara ES, Jeremy US, Nick AU с историческими PTO row evidence. Country conflicts — 0; athlete IDs, 4493 result IDs и рейтинг сохранены. Kona не импортирована; deployment не выполнялся.
- **Evidence:** commit `7738e43fbfdf209a736f244b6e519efe9fbd699c`, pushed в `home-redesign-experiments`; reviewed patch: 39 targeted tests PASS, release gate 17/17 PASS (20,7 с). Full regeneration отдельно FAIL — TECH-01.
- **Next action:** никаких дополнительных country corrections; дальнейший импорт отслеживается в DATA-03.
- **Links:** [provenance](../src/data/athletes/countryEnrichment.json), [policy](scripts.md#data-source-policy), [identity regression tests](../scripts/test-current-athletes.mjs).

## Maintenance rules

### Continuous Handoff and Definition of Done

At each meaningful work unit, decision, blockage or review checkpoint, maintain the relevant existing task entry; do not wait for the conversation to end. Record as applicable:

- Task/status and last-updated date.
- Checkout, branch/base SHA; candidate commit or explicit uncommitted scope.
- Completed work, evidence links and commands/checks actually run.
- NOT RUN/BLOCKED items, unresolved issues and owner decisions.
- Concrete next action and remaining authorization boundary.

Distinguish implemented, reviewed, committed, deployed and accepted states. HEAD alone does not identify uncommitted content. Keep one current checkpoint per task and preserve significant earlier evidence by reference. Update environment facts only from dated evidence, never inferred from Git state. Keep CURRENT STATE compact; details belong in existing domain/task evidence. A local checkpoint is not yet published: record whether it is uncommitted, on a pushed task branch/PR, or merged into the canonical `preview` documentation. New chats use GitHub at a recorded revision; unpublished updates require the explicit PR revision or necessary attached evidence. Use commit/PR metadata for resulting SHAs rather than recursive documentation-only commits.

Definition of Done includes an accurate resumable checkpoint, applicable validation and clear remaining limitations—not just a final chat message. If interrupted, the latest completed checkpoint is the recovery point, not proof that subsequent work finished. Read-only tasks must not mutate this document without authorization: return the checkpoint in the response or an already approved evidence location. No checkpoint authorizes commits, deployment or new scope.


1. Читать эту доску перед существенной development/maintenance задачей.
2. Обновлять соответствующую запись при старте работы, блокировке, передаче на review или завершении; указывать конкретный next action и evidence/дату для проверок.
3. Добавлять значимые unresolved issues, найденные аудитами. Различать подтверждённый дефект, гипотезу и UNKNOWN; уже закрытые проблемы не считать открытыми.
4. Держать одну основную задачу в Current Focus отдельно от side tasks. Backlog не означает начало работы.
5. Не удалять открытые записи молча. Закрытую/отменённую задачу переносить в Recently Completed с датой, причиной и evidence; отмена не означает выполненную реализацию.
6. ID стабилен навсегда: префиксы DOC/DATA/TECH/OPS/QA, новый номер после максимального ранее использованного в категории. Не перенумеровывать и не переиспользовать ID после закрытия.
7. У каждой записи сохранять title, status, P0–P3, короткое описание, next action и доступные ссылки. Board entry не разрешает source writes, deploy, remote mutations, сообщения, destructive operations, commit/push: действует отдельный scope/approval владельца.
8. Держать доску краткой; подробные команды, протоколы, credentials и raw personal data сюда не переносить. Ссылаться на canonical docs, не дублировать их. При росте истории согласовать архивирование с сохранением ID и ссылок.

### DEVOPS-03B.2C.7A — Preview Activation & Preflight Fix

- Priority: P1 / Pre-release.
- Status: Implemented / Awaiting Linux Qualification and Owner Review.
- Scope: Environment activation evaluated on runner; all downstream deployment steps gated; mandatory Preview account/Worker, rollback and Custom Domain preflight; bindings/secrets/cron checks preserved.
- Local validation: 45/45 safety tests, YAML/shell and diff checks PASS. PR qualification pending. Fixture checks do not prove live Cloudflare permissions.
- No activation, merge, live deployment, D1/Production or runtime changes. Manual-mode candidate and unfinished Athlete Profile excluded.
- Report: [DEVOPS implementation plan](devops03b2-preview-implementation-plan.md#devops-03b2c7a--preview-activation-and-mandatory-preflight-2026-10-28).


### DEVOPS-03B.2C.7D — Scoped-token Custom Domain preflight

- Priority: P1 / Pre-release.
- Status: Implemented / PR qualification pending / Awaiting Owner Review.
- Account-level Domains GET removed from automatic deployment prerequisites; all other preflight checks retained. Any route/domain configuration is rejected.
- Owner Dashboard confirmation dated 2026-10-30: `preview.300w.app` belongs to `tri-app-preview`. HTTPS smoke remains mandatory but does not prove routing/ownership invariance.
- Local safety tests: 54/54 PASS. Auto Deploy disabled; no merge, deployment or permission expansion. Next: PR CI and owner review before merge/activation.
- Details: [DEVOPS implementation plan](devops03b2-preview-implementation-plan.md#devops-03b2c7d--scoped-token-domain-preflight-correction-2026-10-30).

### DATA-ATH-02D — Approved Russian Names

- **Priority:** P1 / Pre-release. **Status:** DATA-ATH-02D.1: Batch 001 local release gate 18/18 PASS; PR and Preview verification pending.
- Owner approved all 230 spellings and two sequential Preview releases. Batch 001: 115 names, target coverage 1052/1167; Batch 002 waits for successful first CI/deployment/smoke. Shared Russian-first resolver preserves English fallback.
- **Full catalog regeneration is prohibited until TECH-01 is resolved.** Known ID reassignment: Emmett Gross `10140 → 10141`; explicitly accepted as separate from the guarded localization registry importer.
- No Athlete Profile polish, identities, results, source standings, artwork or Production changes.
- [Policy and batch evidence](athlete-name-localization-policy.md).

### DATA-ATH-02D — Batch 002 final localization

- **Status:** Owner-authorized registry-only import complete locally / Preview promotion pending. **Priority:** P1 / Pre-release.
- Added exactly 115 approved missing names: final candidate coverage 1167/1167. All previous names retained. Owner clarified Kacper Stepniak ID 71 remains «Каспер Степаньяк»; the earlier «Каспер Стемпняк» expectation was a task assertion error, not a data defect. Menno Koolhaas remains «Менно Куулхас»; neither is counted as newly localized.
- Reused the guarded importer and historical display projection; original historical profile hash and identity/results guards unchanged. No full regeneration; TECH-01 remains open.
- Next: required CI, normal PR merge, Auto Deploy and live smoke. [Policy/evidence](athlete-name-localization-policy.md).


### ATH-UI-01 — Athlete Profile Polish finalization

- **Status:** Local verification / authorized Preview promotion in progress. **Priority:** P1 / Pre-release.
- Reuse the existing two-file season/result-row polish; preserve Russian-first names, photos, data, biographies, navigation, safe areas and dark-only design.
- [Implementation, exact scope and QA](ath-ui01-data-ath02-review.md#ath-ui-01--finalization-on-localized-preview-baseline). Owner visual QA required after publication.

### DATA-ATH-02 — Localization closure

- **Status: CLOSED / OWNER APPROVED**, per ATH-UI-01 instruction. Both approved batches published through PRs #6/#7; 230/230 names integrated, coverage 1167/1167. Batch 002 Preview SHA `c43182ca3927b4264f9fd560ca02c39776021242`; CI/deploy/smoke passed.
- ID 71 remains «Каспер Степаньяк». Russian-first resolver and safe English fallback retained. Historical audit/integration checkpoints above remain evidence, not current pending work.
- TECH-01 remains OPEN: full catalog regeneration prohibited (Emmett Gross `10140 → 10141`).


### DEVOPS-04 — Preview Smoke Recovery After ATH-UI-01

- **Status:** Read-only recovery PASS / readiness correction prepared for owner review. **Priority:** P1.
- Original artifact 13011965445 verified; published SHA `653273420e2aaff3c49725500a935701d4dfd286`, version 0.0.0, exact HTML and full six-route mobile smoke PASS. Historical failed run remains failure evidence.
- Bounded readiness tolerates only the known previous SHA, requires two expected SHA/version observations and checks Preview HEAD; preserves exact artifact/API/browser assertions and deployment lock. Tests 65/65 and lint PASS.
- Auto Deploy remains disabled. No deployment/rollback, Production or D1 changes. TECH-01 remains OPEN.
- **ATH-UI-01: Ready for Owner Visual QA** on existing Preview; no persistent UI defect found.
- [Evidence, precise diagnosis limitations and review procedure](devops03b2-preview-implementation-plan.md#devops-04--ath-ui-01-smoke-recovery-and-bounded-readiness).


### DEVOPS-04B — Published SHA baseline & Codex Cloud assessment

- **Status:** Implemented / Awaiting Owner Review; no merge or deployment authorized. **Priority:** P1.
- Readiness previous SHA now comes from two stable pre-upload Preview health observations, not Git push `before`. Validate known ancestor, version, stable rollback deployment and current Preview HEAD before Wrangler. Preserve exact artifact/full smoke and bounded two-observation readiness.
- Targeted safety/readiness tests 76/76 PASS; targeted ESLint, YAML/shell and diff checks PASS. PR CI will provide build/release/browser results separately.
- DEVOPS-02 read-only setup proposal documented; no Cloud environment, secrets, settings or test PR created. TECH-01 full-regeneration prohibition remains.

### Pre-release Image & Performance Audit — 2026-11-10

- **Status:** AUDIT COMPLETE / AWAITING OWNER REVIEW. Phase 2 image optimization retained; image unit tests 27/27, browser image scenarios 4/4 and release gate 18/18 PASS. Rankings slow-network cold LCP and desktop loading-shell CLS remain review items. Documentation-only local commit; no runtime changes, push, PR or deployment.
- [Measurements, inventory and recommendations](audits/pre-release-performance-audit.md).

### Rankings Performance & Layout Stability — 2026-11-10

- **Status:** IMPLEMENTED / AWAITING OWNER REVIEW · **Priority:** P1. Desktop cold CLS 0.109 → 0 in three comparable runs; mobile CLS stays 0. Rankings loading shell now reserves the final root width. LCP remains open (~6.92 s mobile); early preload experiment discarded because it delayed the table. No sports data, artwork or business-logic changes. Local commit only; no push, PR or deployment.
- [Root cause, before/after measurements and verification](audits/rankings-performance-layout-stability.md).

### Rankings Cold-Load Optimization — 2026-11-10

- **Status:** IMPLEMENTED / AWAITING OWNER REVIEW · **Priority:** P1. Separate lazy Rankings entry preserves canonical data/page. Five-run mobile medians: LCP 6.912 → 6.032 s; table usable 2.865 → 1.988 s; initial JS 347143 → 183791 B; desktop/mobile CLS 0. First Profile navigation now loads deferred sports code (one slow-profile diagnostic: 54 → 1084 ms); review this explicit tradeoff before promotion. Local commit only; no push, PR or deployment.
- [Evidence, checks and limitations](audits/rankings-cold-load-optimization.md).


### Rankings → Athlete Profile Prefetch — 2026-11-10

- **Status:** INVESTIGATION COMPLETE / PREFETCH NOT ADOPTED · **Priority:** P1. Five-run mobile cold LCP stays 6.032 s and CLS stays 0. Delayed first profile transition improves 1083 → 45 ms, but earliest DOM-trigger navigation worsens 3510 → 3919 ms; fixed-2s control is unchanged (3743 → 3748 ms). Exact early discrepancy remains unresolved; do not discard the unfavorable cohort. Keep baseline lazy loading and avoid shipping the experimental prefetch.
- Documentation-only local commit; no UI, data, biography or navigation changes, push, PR or deployment. [Measurements, experimental safeguards, tests and next steps](audits/rankings-profile-prefetch.md).


### Safe Git Reconciliation — 2026-11-10

- **Status:** COMPLETE / READY FOR SEPARATE BIOGRAPHY INTEGRATION · **Priority:** P1. Isolated branch `reconcile/performance-20261110` preserves remote `32eee711` plus all four local performance commits. Original worktree/index/branch and all local artifacts remain unchanged; full verified backup retained.
- Owner-approved conflict resolution: retain remote deployment safeguards and modern CI/test coverage; integrate only compatible append/import editorial reporting and additive tests. Legacy regeneration edits and active manual-mode code excluded. Both documentation histories preserved through canonical links and labeled archives.
- Verification: independent localization test 1/1, relevant unit suites 69/69, deployment safety fixtures 54/54, build/lint and release gate 18/18, six browser suites PASS. All 57 biography source files remain exact; no biography import, prefetch runtime, push, PR or deployment. TECH-01 prohibition on real full catalog regeneration remains. [Complete file-level report and limits](audits/safe-git-reconciliation.md).


### Reconciled local task history — 2026-11-10

The [preserved local Board history](audits/reconciliation-history/project-board-local.md) retains substantive updates omitted from the remote snapshot: DEVOPS-03B.2C.6A/B/C manual-mode experiments and their limitations; DEVOPS-03B.2C.7E/F publication evidence; DEVOPS-04/04B smoke recovery and closeout; DATA-ATH-02C/D/D.1 localization policy, batches and protected spellings; ATH-UI-01 publication/QA; DEVOPS-02 suspension and OPS-04 backlog. Remote historical records above and all four local performance entries remain intact. These dated records do not authorize deployment or replace current source checks. Manual-mode code is intentionally excluded from the reconciled pipeline.

### ATH-BIO-01 — Approved biography integration · 2026-11-10

- **Status: INTEGRATED / VERIFIED LOCALLY — REQUIRED IN FROZEN v1.0.0 CANDIDATE; PREVIEW PUBLICATION/QA PENDING.** 57/57 exact approved Russian texts, 57 unique stable IDs; curated biography registry preserves generated sources. Build/lint PASS, release gate 18/18, targeted integrity 31/31 and relevant units 65/65 PASS; mobile 57/57 and desktop 6/6 rendered-text checks, Navigation, Athlete Results and PTO profile browser suites PASS. Historical non-gating temporary-regeneration test still fails on known TECH-01 (Emmett Gross ID shift); no real catalog regeneration. All 1167 non-biography profile records and 4592 results preserved. Daniel birth-date discrepancy stays flagged. Local-only commit authorized; no push or deployment. [Mapping and verification](audits/athlete-biographies-batch1-integration.md).
