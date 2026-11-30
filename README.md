# ReproRelay

**Share the failure. Not the data.**

ReproRelay turns a sensitive CSV regression into a small, verified synthetic reproduction. Raw input is analyzed on-device; only an inspectable categorical abstraction may be approved for cloud planning. Every candidate is accepted only after the same deterministic buggy/patched oracle verifies it.

**Live demo:** <https://reprorelay-buildhybridai-2026.web.app>

**V3 demonstration video:** <https://youtu.be/Ad7XetDc9pg>

![ReproRelay simplified production workspace](docs/screenshots/production-simplified-desktop.jpg)

## Judge quick start

The fastest path is the hosted application: <https://reprorelay-buildhybridai-2026.web.app>. No account is required. Keep the guided Delimiter Consistency example, open the settings icon in the top-right header, select **Deterministic**, and choose **Generate safe reproduction**. A successful intentional deterministic run is labeled `DETERMINISTIC-VERIFIED`; `DETERMINISTIC-FALLBACK-VERIFIED` is reserved for fallback after a Hybrid failure. Expand **Full A/B/C/D verification matrix**, then choose **Download reproduction**.

```powershell
npm ci
npm run dev
```

Open `http://localhost:5173`, choose a guided PapaParse example, and select **Generate safe reproduction**. Hybrid mode confirms the original regression automatically, runs real Firebase AI Logic on-device analysis, displays the exact categorical payload for **Approve & continue**, and accepts a candidate only after deterministic verification. The header settings button exposes Hybrid, Deterministic, and fallback controls.

Local Hybrid development requires a registered App Check debug token. The release debug token was revoked; contributors must create and register their own token, keep it outside source control, and follow the official Firebase App Check debug-provider documentation. The production site uses reCAPTCHA Enterprise and does not use a debug token.

Key views:

- Workspace — real synthetic input, candidate search, A/B/C/D verification, capsule export.
- Evaluation — frozen 12-scenario evidence and sanitized exports.
- Diagnostics — live Firebase AI provenance plus clearly labeled historical acceptance.
- How it works — privacy boundary and pipeline.

## Measured result

On the frozen Phase 3.4 dataset, Generic Deterministic and Cloud-only achieved 8/8 positives; pure Hybrid achieved 4/8; Hybrid plus separately labeled deterministic fallback achieved 8/8. A 2026-11-28 repeat under Gemma 4-enabled Chrome measured pure Hybrid at 5/8, fallback at 8/8, Cloud-only at 8/8, and zero false positives. This one-case change on a previously observed small dataset is not statistically significant and does not establish Hybrid superiority.

The public demonstration is hosted on Firebase Hosting. The Firebase project remains on the free Spark plan.

Final verification: **23/23 automated tests passed** across five test files, and the production build passed with all four HTML entry points.

## Build and production preview

```powershell
npm ci
npm test
npm run build
npm run preview
```

The four production entry points are `/`, `/evaluation.html`, `/diagnostics.html`, and `/how.html`. Production builds require the public reCAPTCHA Enterprise site key described in `.env.example`; no private server credential belongs in this client application.

See [architecture](docs/ARCHITECTURE.md), [model verification](docs/MODEL_VERIFICATION.md), [evaluation methodology](docs/EVALUATION.md), [judge quick start](docs/JUDGE_QUICKSTART.md), [third-party notices](THIRD_PARTY_NOTICES.md), and [release readiness](docs/RELEASE.md).

Additional production evidence: [explicit cloud consent](docs/screenshots/production-simplified-consent.jpg), [verified Hybrid result](docs/screenshots/production-simplified-verified.jpg), [A/B/C/D and inference provenance](docs/screenshots/production-simplified-details.jpg), [evaluation dashboard](docs/screenshots/production-evaluation.png), [diagnostics](docs/screenshots/production-diagnostics.png), and [mobile layout](docs/screenshots/production-simplified-mobile-390x844.png).

## License

Licensed under [Apache License 2.0](LICENSE). Required third-party attribution is preserved in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Known limitations

Pure Hybrid inference achieved 5/8 in the Gemma 4-enabled repeat, below deterministic and Cloud-only at 8/8. Offline full-page reload is not implemented, and local inference requires a supported Chrome device. Deterministic fallback is displayed separately and is never counted as pure Hybrid success.

The 2026 contest rules name **Gemini Nano 4** for Web/Chrome. Chrome 158 showed the Gemma 4 flag enabled, `gemma4_component` 2026.11.3.1140 ready, and `prompt_api_gemma4` available alongside Nano v3. Firebase AI Logic returned real `on_device` provenance, but current public Web APIs did not expose which generation handled a request. We therefore describe the run as Gemma 4-enabled Chrome and do not claim verified Nano 4 execution without official attestation.

Submission materials are in [submission/DEVPOST.md](submission/DEVPOST.md), including the demo script, recording guide, judging guide, compliance checklist, and build-period disclosure.
