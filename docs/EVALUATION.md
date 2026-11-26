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

## Pilot result

| Approach | Verified positives | False positives | Inconclusive | Attempts | Executions | Mean bytes |
|---|---:|---:|---:|---:|---:|---:|
| Naive redaction | 8/9 | 0 | 3 | 9 | 36 | 65 |
| Adapter-specific deterministic | 8/9 | 0 | 3 | 9 | 36 | 46 |
| Generic deterministic | 8/9 | 0 | 3 | 10 | 38 | 40 |
| Cloud-only | not run | — | — | — | — | — |
| Full hybrid | not run | — | — | — | — | — |

The pilot does not demonstrate an AI advantage. It establishes a reproducible baseline for later real cloud-only and hybrid runs.
