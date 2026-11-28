# ReproRelay

**Share the failure. Not the data.**

ReproRelay turns a sensitive CSV regression into a small, verified synthetic reproduction. Raw input is analyzed on-device; only an inspectable categorical abstraction may be approved for cloud planning. Every candidate is accepted only after the same deterministic buggy/patched oracle verifies it.

**Live demo:** <https://reprorelay-buildhybridai-2026.web.app>

![ReproRelay production workspace](docs/screenshots/production-workspace.png)

## Judge quick start

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`, choose a guided PapaParse example, confirm the original regression, then run deterministic reproduction. Hybrid mode adds real Firebase AI Logic provenance and explicit cloud approval when Gemini Nano and connectivity are available.

Key views:

- Workspace — real synthetic input, candidate search, A/B/C/D verification, capsule export.
- Evaluation — frozen 12-scenario evidence and sanitized exports.
- Diagnostics — live Firebase AI provenance plus clearly labeled historical acceptance.
- How it works — privacy boundary and pipeline.

## Measured result

On the frozen Phase 3.4 dataset, Generic Deterministic and Cloud-only achieved 8/8 positives; pure Hybrid achieved 4/8; Hybrid plus separately labeled deterministic fallback achieved 8/8. False positives were zero. ReproRelay does not claim Hybrid superiority where measurements do not support it.

The public demonstration is hosted on Firebase Hosting. The Firebase project remains on the free Spark plan.

## Build and production preview

```powershell
npm ci
npm test
npm run build
npm run preview
```

The four production entry points are `/`, `/evaluation.html`, `/diagnostics.html`, and `/how.html`. Production builds require the public reCAPTCHA Enterprise site key described in `.env.example`; no private server credential belongs in this client application.

See [architecture](docs/ARCHITECTURE.md), [evaluation methodology](docs/EVALUATION.md), [judge quick start](docs/JUDGE_QUICKSTART.md), [third-party notices](THIRD_PARTY_NOTICES.md), and [release readiness](docs/RELEASE.md).

Additional production evidence: [evaluation dashboard](docs/screenshots/production-evaluation.png), [diagnostics](docs/screenshots/production-diagnostics.png), [verified deterministic fallback](docs/screenshots/production-deterministic-fallback.jpg), and [mobile layout](docs/screenshots/production-mobile.png).

## License

Licensed under [Apache License 2.0](LICENSE). Required third-party attribution is preserved in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Known limitations

Pure Hybrid inference achieved 4/8 on the post-optimization evaluation, below deterministic and Cloud-only at 8/8. Offline full-page reload is not implemented, and local inference requires a supported Chrome device. Deterministic fallback is displayed separately and is never counted as pure Hybrid success.
