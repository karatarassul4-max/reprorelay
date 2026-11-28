# Three-minute demo narration

Target: **2 minutes 50 seconds** at approximately 135 words per minute.

## 0:00–0:18 — The problem

“A regression report can contain the exact information a developer must not share: customer rows, internal identifiers, filenames, and stack traces. But simple redaction often removes the structure that triggers the bug. ReproRelay creates a verified synthetic reproduction while keeping the source input inside the browser.”

## 0:18–0:38 — Product and trigger

“This is the hosted ReproRelay workspace. I am using a synthetic demonstration of a real PapaParse regression where `escapeFormulae: false` was ignored. First, ReproRelay executes the original fixture against the published buggy package. The trigger is confirmed locally before any AI step.”

## 0:38–1:04 — On-device privacy boundary

“Now I select Hybrid AI and analyze on device through Firebase AI Logic in `ONLY_ON_DEVICE` mode. The raw CSV stays in Chrome. The result must report `on_device`, match a strict structured schema, and pass a deterministic consistency gate. If any of those checks fail, ReproRelay blocks cloud approval instead of pretending the response is valid.”

## 1:04–1:28 — Explicit cloud approval

“When local analysis succeeds, the application displays the exact outbound payload. It contains only allowlisted categories such as the public adapter, a row-count bucket, and a preservation constraint. It excludes raw rows, filenames, stack traces, and free-form model text. Nothing is sent until I approve this immutable snapshot.”

## 1:28–1:48 — Cloud planning

“After approval, Firebase AI Logic runs the cloud planner in `ONLY_IN_CLOUD` mode. The model can return only a compact list of permitted mutation operations. ReproRelay displays the real `in_cloud` provenance and latency. Candidate fixtures are still synthesized locally.”

## 1:48–2:18 — Deterministic proof

“AI never decides whether the reproduction is correct. The deterministic oracle executes four checks: A, original on buggy; B, synthetic on buggy; C, synthetic on patched; and D, original on patched. A and B must reproduce the same behavioral fingerprint, while C and D must pass. Only then is the result marked verified.”

## 2:18–2:35 — Portable evidence

“The verified result unlocks a Reproduction Capsule: a synthetic fixture, verification metadata, exact dependency versions, and an executable test. A maintainer can install it in a clean directory and reproduce the behavior independently without receiving the original data.”

## 2:35–2:50 — Honest evaluation

“On our frozen evaluation, deterministic and Cloud-only approaches achieved eight of eight positives. In the current Gemma 4-enabled Chrome run, pure Hybrid achieved five of eight; separately labeled fallback restored eight of eight, with zero false positives. That one-case change is not statistically significant. ReproRelay’s contribution is a safety architecture that makes every model decision inspectable and every final result executable.”

## Required alternate line if the live Hybrid run fails

Replace sections 0:38–1:48 with: “Today’s live local structured response was rejected by the consistency gate, so no cloud payload was approved. This is expected fail-closed behavior. The following dated evidence is from the verified development run on November 27, 2026: Firebase AI Logic reported `on_device`, the approved categorical payload was sent to the cloud planner, and the planner reported `in_cloud`. This historical evidence is not a live production result.”
