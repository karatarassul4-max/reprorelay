# ReproRelay evaluation

## Dataset separation

The original 12-scenario suite is a development correctness suite. `src/core/evaluation/heldout.ts` is a separate 12-scenario pilot set and is not used by adapter implementations or prompts.

## Fairness rules

- Every approach uses the same published buggy/patched PapaParse packages and fingerprint oracle.
- Adapter-specific synthesis remains intact and is reported without weakening.
- Generic search receives the same bounded mutation primitives and a four-candidate budget.
- Negative controls are reported as inconclusive when the original adapter precondition is absent.
- Cloud-only and full-hybrid rows stay `not-run` until real Firebase calls execute; mocks never populate evaluation numbers.
- Timing is measured in the current browser or test process and is not normalized across machines.

## Phase 3.3 measured result (2026-11-27)

The dataset was frozen before AI execution. Original SHA-256: `BC0CEA0E922ECED1DCA2A51959F2973ECC8E7713EB6ECB49A9B4E8BE753A9684`. Independent oracle execution then proved that `h-delimiter-distractors` fails identically on PapaParse 5.5.4 and 5.5.5 (`delimiter=";"|rows=3|widths=[3,4,3]`). This was an incorrectly labelled positive, not a search failure. Its input was not changed; only the expected label was corrected. Effective SHA-256: `4A7BC32837DA64A0DAFDFA511ACA25A7CB5A182A95F237CFB611909911507ABA`.

| Approach | Verified positives | False positives | Inconclusive | Attempts | Executions | Mean bytes |
|---|---:|---:|---:|---:|---:|---:|
| Naive redaction | 8/8 | 0 | 3 + 1 rejected control | 9 | 36 | 65 |
| Adapter-specific deterministic | 8/8 | 0 | 3 + 1 rejected control | 9 | 36 | 46 |
| Generic deterministic | 8/8 | 0 | 3 + 1 rejected control | 10 | 38 | 40 |
| Cloud-only | 8/8 | 0 | 4 controls | 8 | 32 | 63 |
| Full hybrid | 5/8 | 0 | 4 controls | 5 | 20 | 72 |

All model calls were real Firebase AI Logic calls with categorical synthetic inputs. Cloud-only used 8 cloud requests and returned 8 valid `in_cloud` plans. Full Hybrid used 9 local requests for 8 positives and 7 cloud requests: 7 local analyses were accepted first try; one failed the consistency gate twice; two hybrid cloud responses were truncated invalid JSON. No response was retried without bound.

Cold local initialization was 29065 ms. Accepted warm local generations were 5932–6384 ms. Successful Cloud-only generations were 1104–2863 ms. The current data demonstrates no Hybrid advantage: Cloud-only and every deterministic baseline reproduced all eight valid positives, while Full Hybrid reproduced five and added substantial latency. Model confidence is not interpreted as probability.

Raw sanitized AI rows are in `docs/results/real-ai-evaluation-2026-11-27.csv`; the deterministic raw pilot and freeze evidence are adjacent. One telemetry limitation applies to this run: elapsed time for the two rejected local attempts was not captured. The implementation now records failed-attempt elapsed time and last consistency error for future runs.

## Offline result

- Already initialized local Firebase inference generated a fresh `on_device` result with Wi-Fi disconnected (manual acceptance: 571 ms).
- The verification oracle and automated tests run without network dependencies after packages are installed.
- Offline application reload is not implemented (no service worker/cache shell); this remains an explicit limitation.
- Cloud planning now stops early with an understandable connectivity error when `navigator.onLine` is false.

## Phase 3.4 post-optimization run (2026-11-27)

This run reuses the frozen effective dataset without changing cases, expectations, oracle, or the four-candidate budget. It is explicitly a post-optimization measurement on a previously observed dataset, not a fresh held-out claim. Phase 3.3 artifacts remain unchanged.

The two Phase 3.3 cloud failures were syntactically truncated near character 1,556–1,570 under `maxOutputTokens=500`. The old run did not retain `finishReason` or token metadata, so token exhaustion cannot be proven retrospectively. The optimized response contains only 1–4 arrays of 1–4 categorical operation IDs; generated strategy IDs, targets, parameters, explanations, and fixture text were removed. The configured limit is now 768 tokens and one retry is allowed only for invalid structured output.

| Measurement | Phase 3.3 | Post-optimization |
|---|---:|---:|
| Cloud-only verified positives | 8/8 | 8/8 |
| Pure Hybrid verified positives | 5/8 | 4/8 |
| Hybrid + deterministic fallback | not implemented | 8/8 |
| Accepted local analyses | 7/8 | 4/8 |
| Invalid local responses | 2 | 9 |
| Invalid cloud responses | 2 | 0 |
| Cloud structured retries | 0 | 0 (not needed) |
| False positives | 0 | 0 |

All 12 executed post-optimization cloud calls reported `finishReason=STOP` and produced valid structured output on the first attempt: eight Cloud-only calls and four calls reached through accepted local analyses. Cloud-only generation latency was 736–1,408 ms (8,001 ms total). Pure Hybrid cloud generation was 909–1,021 ms; end-to-end successful Hybrid rows were 7,156–15,872 ms. Payload sizes remained 249–303 bytes. Every verified row required one candidate and four verification executions.

Local Nano remained the limiting component. Four scenarios were accepted (three first try, one after retry); four exhausted the two-attempt limit. There were 9 rejected local responses across 13 requests. The formerly rejected quote-boundary scenario was accepted first try, but other cases regressed between runs, demonstrating nondeterministic reliability rather than a general improvement. The deterministic fallback verified all four unavailable-local positives, but those rows are labelled `deterministic-fallback-verified` and are not counted as pure Hybrid success.

The fallback export in this measured run recorded local latency separately; its old `totalWorkflowLatencyMs` field omitted that pre-cloud local time. The implementation was corrected immediately after the run so future totals include it. For this run, the four fallback local latencies were 15,948, 16,358, 44,457, and 47,675 ms. Raw observed values are preserved unchanged in `docs/results/post-optimization-ai-evaluation-2026-11-27.csv`.

No Hybrid advantage is demonstrated. Cloud-only and the three deterministic baselines remain 8/8, while pure Hybrid is 4/8 and slower. Further prompt optimization was stopped after three diagnostic local batches per the milestone timebox. No independent additional evaluation set was run, because tuning on the observed set did not restore baseline reliability.

## Phase 7.1 repeat under Gemma 4-enabled Chrome (2026-11-28)

The exact frozen dataset and effective hash were reused with unchanged schemas, retry limits, candidate budget, and oracle. Historical results above remain untouched.

| Metric | Historical Nano v3 | Gemma 4-enabled Chrome |
|---|---:|---:|
| Pure Hybrid verified positives | 4/8 | 5/8 |
| Hybrid plus labelled fallback | 8/8 | 8/8 |
| Cloud-only verified positives | 8/8 | 8/8 |
| False positives | 0 | 0 |
| Accepted local responses | 4/13 requests | 5/11 requests |
| Invalid local responses | 9/13 | 6/11 |

The current full-Hybrid rows used five cloud requests. Summed local latency was 84,817 ms, summed Hybrid cloud latency 7,513 ms, and summed end-to-end Hybrid latency 92,332 ms. Cloud-only used eight requests and 23,029 ms total cloud latency. Three failed local analyses used deterministic fallback and are not counted as pure Hybrid success.

This is a measured one-scenario improvement on a small, previously observed dataset, not statistical significance or Hybrid superiority. Chrome showed Gemma 4 installed and available, but Firebase did not expose model-generation attestation; the comparison concerns configurations, not proven model identity. Raw sanitized evidence is in `docs/results/gemma4-enabled-2026-11-28/`.
