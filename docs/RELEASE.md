# ReproRelay release

Release state: **pre-release checks passed; publication approvals pending**.

## Destinations

- Firebase project: `reprorelay-buildhybridai-2026`
- Firebase Hosting site: `reprorelay-buildhybridai-2026`
- Intended Hosting URL: <https://reprorelay-buildhybridai-2026.web.app> (not yet deployed in this release)
- Intended GitHub repository: `https://github.com/karatarassul4-max/reprorelay` (not yet created)
- Release commit: pending final publication changes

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

Not run yet. Hosting deployment, production App Check acceptance, live inference, capsule download, and screenshots remain pending explicit publication/browser permission. Historical local and cloud inference evidence remains documented in `docs/FEASIBILITY.md`; it is not relabeled as production acceptance.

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
- [ ] Project license approved and added.
- [ ] Previously registered App Check debug token independently confirmed revoked.
- [ ] Visual QA and genuine screenshots completed.
- [ ] Firebase Hosting deployed and production acceptance executed.
- [ ] Public GitHub repository created, configured, and verified.
- [ ] Final URLs and release commit recorded.

Devpost submission is outside this release workflow.
