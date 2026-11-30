# ReproRelay release

Release state: **released publicly on Firebase Hosting and GitHub; production acceptance completed**.

## Destinations

- Firebase project: `reprorelay-buildhybridai-2026`
- Firebase Hosting site: `reprorelay-buildhybridai-2026`
- Hosting URL: <https://reprorelay-buildhybridai-2026.web.app>
- GitHub repository: <https://github.com/karatarassul4-max/reprorelay>
- Deployed application commit: `02ce186`
- Release content commit: `8a8cdd1`
- License: Apache-2.0

## Verified locally

- Clean `npm ci`: PASS in an isolated checkout.
- Automated tests: 23/23 PASS across five test files.
- Production build: PASS.
- Entry points generated: `index.html`, `evaluation.html`, `diagnostics.html`, `how.html`.
- Production App Check public site-key configuration: present.
- Production private-credential scan: no matches.
- Git history secret scan: no token, private-key, or client-secret values found.
- Lockfile: `package-lock.json` tracked.

## Production acceptance

Production Hosting returned HTTP 200 for `/`, `/evaluation.html`, `/diagnostics.html`, and `/how.html`; navigation and responsive layouts were exercised. App Check initialized with the production Enterprise provider after the disclosed debug token had been revoked.

Real diagnostics on the hosted site:

- `ONLY_ON_DEVICE`: `source=on_device`, 19,729 ms, response `diagnostic ok`.
- `ONLY_IN_CLOUD`: `source=in_cloud`, 1,303 ms, response `diagnostic ok`.

The full Hybrid product workflow did not pass this acceptance run. Two bounded local structured attempts returned the unsupported category `embedded-plus` and were rejected by the deterministic consistency gate. No cloud payload was approved and the cloud planner was not invoked. The separately identified deterministic fallback passed A/B/C/D as FAIL/FAIL/PASS/PASS and unlocked capsule export; it is not reported as pure Hybrid success.

Genuine screenshots are stored in `docs/screenshots/production-*.png` and `docs/screenshots/production-deterministic-fallback.jpg`.

## Known limitations

- Pure Hybrid achieved 4/8 on the post-optimization frozen positives, below deterministic and Cloud-only at 8/8.
- Offline full-page reload is not implemented.
- Supported regression adapters are intentionally limited to three PapaParse behaviors.
- Gemini Nano requires a supported Chrome device and may have substantial cold-start latency.

## Competition checklist

- [x] Source, architecture, evaluation, raw sanitized results, limitations, and judge quick start.
- [x] Reproducible clean install, tests, and production build.
- [x] Firebase Hosting configuration restricted to `dist`.
- [x] App Check enforcement preserved in application configuration.
- [x] Project license approved and added.
- [x] Previously registered App Check debug token independently confirmed revoked.
- [x] Visual QA and genuine screenshots completed.
- [x] Firebase Hosting deployed and production acceptance executed.
- [x] Public GitHub repository created, configured, and verified.
- [x] Final Hosting URL and deployed application commit recorded.

Devpost submission is outside this release workflow.

## Phase 7.1 acceptance addendum — 2026-11-28

No application code or Firebase configuration changed and no redeployment was performed. Production diagnostics returned `on_device` (15,163 / 3,529 / 3,517 ms) and `in_cloud` (1,158 ms). A genuine delimiter-consistency workflow completed as `HYBRID-VERIFIED` with local 7,313 ms, cloud 1,247 ms, FAIL/FAIL/PASS/PASS, and an exported capsule. Formula attempts failed closed three times; custom quote failed closed once.

The repeated frozen benchmark measured pure Hybrid 5/8 and separately labelled fallback 8/8, with Cloud-only 8/8 and zero false positives. Chrome exposed Gemma 4 configuration and availability but not an attested Firebase model generation. Eligibility remains pending official clarification.

## Phase 7.2 demonstration addendum — 2026-11-29

No application code, Firebase configuration, or Hosting deployment changed. A new genuine production delimiter-consistency run completed as `HYBRID-VERIFIED`: local `on_device` 29,597 ms, cloud `in_cloud` 1,469 ms, FAIL/FAIL/PASS/PASS, fingerprint match `true`, and patch resolution `true`. Sanitized content-only captures are under `submission/media/`.

The preserved production Capsule was extracted into a clean directory, exact aliased PapaParse 5.5.4 and 5.5.5 dependencies were installed, and `npm test` exited 0 with `Behavior reproduced and resolved by patched version.`

Read-only Google Cloud inspection found the Firebase browser key restricted to 25 selected Firebase APIs, including Firebase AI Logic and Firebase App Check, with no Generative Language API. Application restriction was `None`; no persistent setting was changed. HTTP-referrer restriction remains a manual security action requiring separate approval.

## Final V3 demonstration addendum — 2026-11-30

No application code, Firebase configuration, App Check setting, billing setting, or Hosting deployment changed. The final V3 recording used the current simplified production UI and captured a genuine Delimiter Consistency workflow: local `on_device` **25,966 ms**, cloud `in_cloud` **1,560 ms**, A/B/C/D `FAIL/FAIL/PASS/PASS`, `HYBRID-VERIFIED`, and a genuine Capsule ZIP download. These metrics are V3 demonstration evidence and do not replace benchmark data.

Final repository verification passed **23/23 automated tests** across five test files. Historical benchmarks and the unresolved Gemini Nano 4 model-generation attestation disclosure remain unchanged.

## Final compliance addendum — 2026-12-01

Chrome 158.0.8127.37 was observed with `AIApiFoundationalModel:model_version/v4` in its effective command line. `chrome://on-device-internals` reported `gemma4_component` 2026.11.3.1140 Ready, `prompt_api_gemma4` Available, and the Gemma 4 low-tier GPU model installed. Chromium source links and the precise limitations of this evidence are recorded in `MODEL_VERIFICATION.md`; no per-request model-generation attestation or official Nano 4 equivalence is claimed.

The existing Firebase browser key was restricted to the two production Hosting HTTP-referrer patterns. The 25-API allowlist was preserved with Firebase AI Logic and Firebase App Check selected and Generative Language API excluded. A genuine post-change production cloud diagnostic returned `source=in_cloud`, 945 ms, and `diagnostic ok`; rollback was not required.
