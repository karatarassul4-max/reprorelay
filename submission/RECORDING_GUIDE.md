# Recording guide

## Capture policy

- Record genuine Chrome footage of the public site at 1920×1080 or 1440×900.
- Use the clean `ReproRelay Demo` browser window; hide bookmarks, personal tabs, notifications, account avatars, and local paths.
- Keep the final upload below 3:00; target 2:50.
- Do not splice deterministic fallback so that it appears to be pure Hybrid.
- Label historical and live measurements separately.

## Primary workflow

Use **PapaParse delimiter consistency regression**, buggy **5.5.4** → patched **5.5.5**, with the exact 141-byte fixture recorded in `DEMO_SCRIPT.md`.

| Time | Screen | Action | Caption |
|---|---|---|---|
| 0:00–0:16 | Workspace | Show title and select Delimiter Consistency | “Share the failure. Not the data.” |
| 0:16–0:31 | Workspace | Select **Generate safe reproduction**; trigger confirmation runs automatically | “Real PapaParse 5.5.4 → 5.5.5 regression” |
| 0:31–0:57 | Hybrid workflow | Show automatic on-device structured analysis | “Firebase AI Logic · ONLY_ON_DEVICE” |
| 0:57–1:20 | Explicit cloud consent | Inspect the complete payload and select **Approve & continue** | “Categorical payload · explicit approval” |
| 1:20–1:39 | Automatic cloud planning | Show `in_cloud` provenance after completion | “Firebase AI Logic · ONLY_IN_CLOUD” |
| 1:39–2:06 | Verified result | Expand **Full A/B/C/D verification matrix** and provenance | “AI proposes · deterministic oracle proves” |
| 2:06–2:25 | Capsule + terminal | Select **Download reproduction**, then show clean-room `npm test` result | “Independently runnable evidence” |
| 2:25–2:43 | Evaluation + comparison | Show historical dashboard, then separate 5/8 report | “Measured limitations, not marketing” |
| 2:43–2:50 | Architecture / closing | Show privacy pipeline and URLs | “Behavior, not private data” |

## Recorded evidence

Historical November 28 production evidence: local `on_device` **7,313 ms**, cloud `in_cloud` **1,247 ms**, A/B/C/D `FAIL/FAIL/PASS/PASS`, fingerprint match `true`, patch resolution `true`, `HYBRID-VERIFIED`, Capsule exported.

November 29 genuine capture: local `on_device` **29,597 ms**, cloud `in_cloud` **1,469 ms**, with the same A/B/C/D and verification outcome.

Final V3 genuine capture on November 30: local `on_device` **25,966 ms**, cloud `in_cloud` **1,560 ms**, A/B/C/D `FAIL/FAIL/PASS/PASS`, `HYBRID-VERIFIED`, and a genuine Capsule ZIP download. Use these values only for V3 footage. Do not replace the historical or benchmark values with them.

## Evaluation labeling

The online dashboard is the preserved historical Phase 3.4 result: Pure Hybrid 4/8. The Gemma 4-enabled Chrome comparison is a separate artifact under `docs/results/gemma4-enabled-2026-11-28/` and reports 5/8. The browser configuration proves availability and enablement, not that Firebase selected Gemma 4 for a particular request.

## Offline insert

Use only the dated offline diagnostic already documented unless a fresh genuine offline run is recorded. Do not claim offline reload; it is not implemented.

## Capture limitations

Browser automation cannot safely capture `chrome://` pages through the sanitized content-only surface. Do not record a personal tab strip. Capture Gemma 4 configuration manually in a clean Chrome window, or use the written evidence and label Nano 4 eligibility unresolved.
