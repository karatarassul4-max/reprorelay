# Final narration — revised demo

Target: **2:52**. Word count: **287 words**. Delivery: warm, conversational English at approximately **130 words per minute**, with deliberate silent demonstration beats.

## 0:00–0:12 — Hook

Regression reports often contain data developers cannot share. But ordinary redaction can erase the exact delimiter or quote boundary that caused the bug. ReproRelay preserves the failure, not the data.

## 0:12–0:30 — Product

Let's start with a real PapaParse regression. Version 5.5.4 is buggy; 5.5.5 is patched. This synthetic example combines semicolon-delimited rows with multiline quoted JSON.

## 0:30–0:55 — Local inference

I'll generate a safe reproduction. First, ReproRelay confirms the original failure locally. Then Firebase AI Logic analyzes structure in ONLY_ON_DEVICE mode. The raw CSV stays inside Chrome.

This local run took about twenty-six seconds, so the waiting footage is shortened. Firebase reported on_device, and a deterministic consistency gate accepted the structured categories.

## 0:55–1:20 — Cloud consent

Before anything reaches the cloud, I can inspect exactly what will be shared: categorical format, encoding, row-count range, structural flags, failure type, and one preservation constraint. No raw rows are included.

I'll approve this immutable payload. Firebase now runs bounded planning in ONLY_IN_CLOUD mode, while candidate synthesis remains local.

## 1:20–1:45 — Verified result

AI never decides correctness. The oracle runs the original and synthetic fixtures against both package versions. Here the matrix is FAIL, FAIL, PASS, PASS. The fingerprints match, the patch resolves the behavior, and only then does ReproRelay display HYBRID-VERIFIED.

## 1:45–2:05 — Capsule

The verified result unlocks a portable Reproduction Capsule. In a clean directory, its executable test reproduced the behavior on 5.5.4, confirmed the fix on 5.5.5, and exited successfully.

## 2:05–2:28 — Evaluation

The evaluation is intentionally honest. Historical pure Hybrid verified four of eight cases. A later Gemma-4-enabled Chrome repeat verified five of eight, without proving Gemma 4 execution. Hybrid with separately labeled deterministic fallback reached eight of eight. False positives were zero.

## 2:28–2:52 — Architecture and close

ReproRelay's contribution is a visible privacy boundary: local analysis, exact cloud consent, deterministic proof, and portable evidence.

ReproRelay. Share the failure. Not the data.
