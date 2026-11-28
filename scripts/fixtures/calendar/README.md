# Historical PTO URL reference

`historical-pto-2024-2026.json` is exported from independently checked-out pre-CAL revision **b97aad29e0468b6ea4a98449ebb7d97e9de12239**, repository `shyandrey/tri-app` (PR26 merge, before2027 integration). It contains87 normalized editions and87 presentation rows, with stable IDs/year/URL and direct resolver results. Null represents absence. Source module SHA256 values are embedded. This preserves prior mappings; it does not newly certify the external pages.

Reproduce in a separate clean checkout, using locked dependencies / Node24.19.0:

```sh
git clone https://github.com/shyandrey/tri-app.git /private/tmp/300w-pto-reference
git -C /private/tmp/300w-pto-reference checkout --detach b97aad29e0468b6ea4a98449ebb7d97e9de12239
(cd /private/tmp/300w-pto-reference && npm ci --no-audit --no-fund)
node scripts/generate-historical-pto-fixture.mjs /private/tmp/300w-pto-reference > /private/tmp/historical-pto-reexport.json
cmp scripts/fixtures/calendar/historical-pto-2024-2026.json /private/tmp/historical-pto-reexport.json
```

Run the generator from the candidate; it loads only the reference's data graph. It rejects a wrong SHA or tracked modifications. Never refresh expected values from the candidate to make tests pass. The test pins the fixture digest and reference SHA; changes require provenance review.

`synthetic-legacy-slug.json` is an explicitly synthetic future-input case using an existing historical race key. Its unverified future URL is not sports evidence. Tests prove historical slug availability cannot authorize2027 inference, and retain direct current-runtime absence checks and positive/negative evidence/SSR cases.

`node --test scripts/test-cal04f-baseline.mjs` executes the actual PTO suite in dirty, staged and clean committed states in a new independent disposable repository, without a remote. Its test-only commit never changes the source candidate. Evidence is printed under the OS temp directory; no push/build/deployment occurs.
