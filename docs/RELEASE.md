# ReproRelay release

Release state: **Firebase Hosting released and production acceptance completed; GitHub publication is the final step**.

## Destinations

- Firebase project: `reprorelay-buildhybridai-2026`
- Firebase Hosting site: `reprorelay-buildhybridai-2026`
- Hosting URL: <https://reprorelay-buildhybridai-2026.web.app>
- GitHub repository: <https://github.com/karatarassul4-max/reprorelay>
- Deployed application commit: `02ce186`
- Publication commit: recorded by the final GitHub branch head
- License: Apache-2.0

## Verified locally

- Clean `npm ci`: PASS in an isolated checkout.
- Automated tests: 21/21 PASS.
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
- [ ] Public GitHub repository created, configured, and verified.
- [x] Final Hosting URL and deployed application commit recorded.

Devpost submission is outside this release workflow.
