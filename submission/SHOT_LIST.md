# Final shot list

| Time | Visual | Source | On-screen emphasis |
|---|---|---|---|
| 0:00–0:16 | Workspace overview and exact synthetic input | `media/01-workspace-delimiter.png` or live production | ReproRelay title; 5.5.4 → 5.5.5 |
| 0:16–0:31 | Original trigger confirmed | `media/02-trigger-confirmed.png` | `TRIGGER CONFIRMED` |
| 0:31–0:57 | Local structured analysis | `media/03-on-device-payload.png` | `local · on_device`; new capture 29,597 ms |
| 0:57–1:20 | Exact payload, then explicit approval | `media/03-on-device-payload.png`, `media/04-payload-approved.png` | Exact categorical JSON; `APPROVED` |
| 1:20–1:39 | Cloud planner | `media/05-hybrid-verified.png` | `cloud · in_cloud`; new capture 1,469 ms |
| 1:39–2:06 | Differential proof | `media/05-hybrid-verified.png` | FAIL/FAIL/PASS/PASS; fingerprint and patch resolution true; `HYBRID-VERIFIED` |
| 2:06–2:25 | Capsule and clean terminal result | `media/05-hybrid-verified.png`, `media/08-capsule-verification.txt` | `UNLOCKED`; “Behavior reproduced and resolved by patched version.” |
| 2:25–2:36 | Historical dashboard | `media/06-evaluation-historical.png` | Clearly caption “Historical Phase 3.4: Pure Hybrid 4/8” |
| 2:36–2:43 | New comparison artifact | `docs/results/gemma4-enabled-2026-11-28/comparison-summary.csv` | “Gemma 4-enabled Chrome repeat: 5/8; model generation not attested” |
| 2:43–2:50 | Architecture closing | `media/07-architecture.png` | Device → consent → cloud → verification → Capsule |

## Manual insert

If recording Chrome model configuration, open a clean window manually and show the enabled Gemma 4 flag, ready `gemma4_component`, and `prompt_api_gemma4` availability. Caption it **configuration evidence, not per-request model attestation**. Do not expose the normal personal tab strip.
