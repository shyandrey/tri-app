# CAL-DATA-01 — Official IRONMAN Pro Series2027 schedule

2026-11-28 · LOCAL candidate at `/private/tmp/300w-cal-data01`, base `3f1da3fb3cb2ccf748bd3fcf4e93a8fcf7ea5409` (remote preview verified before implementation). No Git publication/deployment or immutable package modification.

## Evidence and scope

[Official dedicated schedule](https://www.ironman.com/proseries/pro-series-schedule), owner-supplied complete table/screenshot date2026-11-28. Direct HTTPS HTML fetch succeeded and primary2027 table matches all16 supplied dates, locations and designations. Screenshot bytes were not attached to this turn and were not independently inspected. Browser search fetch failed402; direct curl fetch succeeded. This is schedule-level verification, not verification of individual race pages or Stats PTO pages. No event URLs inferred; no Stats PTO URLs created.

HTML includes two2027 schedule tables: primary lists Mont-Tremblant **Sunday June20**, duplicate lists **Monday June21**. Owner explicitly approved June20; runtime conflict is resolved to that date. External website inconsistency is NOT silently classified as fixed. Tours June6 appears in both tables. Sponsor wording varies between copies; compact names omit sponsors. Source snapshot outside repository: `/private/tmp/cal-data01-official.html`; extracted text `/private/tmp/cal-data01-official.txt`.

HTML SHA256: `16c246db75335ad48d8d68b5768be3a7c7de82bdafca4d2592364e74f58d1301`.

## Before → after

- Tours Métropole: June7 → June6; Mont-Tremblant: June21 → June20.
- Muscat/Texas/Frankfurt: regular → continental_championship, with Middle East/North American/European Championship in edition display names. Pennsylvania remains regular, no inherited2026 championship title.
- All16 have explicit Russian edition city/country values; Pennsylvania uses Стейт-Колледж rather than the historic Хэппи-Вэлли fallback. Existing Вудлендс/Таупо and other established localizations retained. No historical city changes.
- Single-day dates now marked race_date; Chattanooga remains event_weekend August28–29 without gender-specific PRO-day inference. Gender fields unchanged.
- Master source fields identify schedule-level verification and observation date. Original CAL-02 approval metadata remains historical; row-level CAL-DATA-01 evidence supersedes it for these16 fields only.

## Verified schedule matrix

All rows: schedule-level verified via owner table + fetched primary official table; individual race-page verification not performed.

| Edition | Date / range | City / country | Designation |
| --- | --- | --- | --- |
| `ironman-70-3-muscat-2027` | 2027-02-06 | Маскат / Оман | continental_championship |
| `ironman-new-zealand-2027` | 2027-03-06 | Таупо / Новая Зеландия | regular |
| `ironman-70-3-geelong-2027` | 2027-03-21 | Джилонг / Австралия | regular |
| `ironman-70-3-oceanside-2027` | 2027-04-03 | Оушенсайд / США | regular |
| `ironman-70-3-valencia-2027` | 2027-04-18 | Валенсия / Испания | regular |
| `ironman-texas-2027` | 2027-04-24 | Вудлендс / США | continental_championship |
| `ironman-lanzarote-2027` | 2027-05-15 | Лансароте / Испания | regular |
| `ironman-70-3-pennsylvania-2027` | 2027-05-23 | Стейт-Колледж / США | regular |
| `ironman-70-3-tours-metropole-2027` | 2027-06-06 | Тур / Франция | regular |
| `ironman-70-3-mont-tremblant-2027` | 2027-06-20 | Мон-Тремблан / Канада | regular |
| `ironman-frankfurt-2027` | 2027-06-27 | Франкфурт / Германия | continental_championship |
| `ironman-70-3-jonkoping-2027` | 2027-07-11 | Йёнчёпинг / Швеция | regular |
| `ironman-lake-placid-2027` | 2027-07-25 | Лейк-Плэсид / США | regular |
| `ironman-70-3-leipzig-2027` | 2027-08-08 | Лейпциг / Германия | regular |
| `ironman-70-3-world-championship-2027` | 2027-08-28 – 2027-08-29 | Чаттануга / США | world_championship_70_3 |
| `ironman-world-championship-2027` | 2027-10-09 | Кона / США | world_championship_ironman |

## Validation

- Focused suites `test-cal-data01`, `test-cal02`, `test-cal03a`, `test-cal03b2`:31/31 PASS, exit0. Includes baseline module comparison from committed HEAD: every pre2027 view deeply identical, T100/Roth master and runtime entries identical, all IDs identical. No inferred2027 Stats PTO URLs; all historical URL pairs unchanged.
- Runtime catalog count:1170 athletes /4633 results PASS. Protected result/athlete/standings/ranking/artwork/profile sources have no diff. Existing Roth Tier A1.10 and season isolation tests PASS.
- One `npm run build -- --mode season2027-preview`:PASS, frontend+Worker typecheck, profilepreview2027/season2027. Existing large-chunk warning retained.
- Targeted ESLint and `git diff --check`:PASS, exit0. No full browser gate requested/run.
- Existing CAL-04F URL regression's moving-HEAD baseline defect is outside this task and remains unresolved. New targeted tests compare this task's actual historical runtime baseline without modifying that suite. This local QA does not claim immutable package qualification.

## Remaining limits and release decision

T100/Roth dates/gender/provenance unchanged and still subject to prior pending review. Chattanooga PRO-day allocation unresolved. Duplicate Mont-Tremblant table needs organiser correction; owner-approved June20 is the explicit application choice. Artwork gaps unchanged. No missing2027 IM city/country after this task. No results/SOF inferred.

GO for owner review and separately authorized Git publication of this data candidate; not deployment-ready. Requires a new approved Git revision and immutable package qualification (including separate resolution of CAL-04F test blocker) before any deployment request.
