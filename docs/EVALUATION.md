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
