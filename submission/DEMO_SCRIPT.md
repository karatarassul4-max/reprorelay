# Final demonstration script

Target: **2 minutes 50 seconds**. The primary scenario is the successful PapaParse delimiter-consistency regression, buggy **5.5.4** and patched **5.5.5**.

## Exact synthetic fixture

This is the 141-byte fixture exported by the successful November 28 production Hybrid run:

```csv
id;title;data
1;synthetic;"{
  ""a"": 1,
  ""b"": 2,
  ""c"": 3,
  ""d"": 4
}"
2;other;"{
  ""a"": 1,
  ""b"": 2,
  ""c"": 3,
  ""d"": 4
}"
```

## Evidence to show

- Confirm the original delimiter-consistency regression on PapaParse 5.5.4.
- Show Firebase AI Logic local provenance as `on_device`.
- Expand and read the exact categorical payload before approval.
- Approve the immutable payload explicitly.
- Show Firebase AI Logic cloud provenance as `in_cloud`.
- Show A/B/C/D as `FAIL / FAIL / PASS / PASS`.
- Show `Fingerprint match: true`, `Patch resolution: true`, and `HYBRID-VERIFIED`.
- Export the Reproduction Capsule and show its independent terminal verification.

## Historical versus new measurements

The November 28 recorded production acceptance measured local `on_device` at **7,313 ms** and cloud `in_cloud` at **1,247 ms**. These are historical recorded metrics, not values from the new capture.

The November 29 capture completed a new genuine production workflow on the same fixture: local `on_device` **29,597 ms**, cloud `in_cloud` **1,469 ms**, A/B/C/D `FAIL / FAIL / PASS / PASS`, fingerprint match and patch resolution `true`, and `HYBRID-VERIFIED`. The Capsule control was unlocked; the preserved production artifact was independently verified from a clean extraction.

The final V3 recording on November 30 captured another genuine production workflow in the current simplified UI: local `on_device` **25,966 ms**, cloud `in_cloud` **1,560 ms**, A/B/C/D `FAIL / FAIL / PASS / PASS`, and `HYBRID-VERIFIED`, followed by a genuine Capsule ZIP download. These values are **V3 demonstration evidence**, not benchmark measurements and not replacements for the dated November 28 or November 29 evidence.

## Exact approved categorical payload

```json
{
  "schemaVersion": 1,
  "adapterId": "papaparse-delimiter-consistency",
  "format": "csv",
  "encoding": "utf8",
  "rowCountBucket": "4-20",
  "hasQuotedFields": true,
  "hasMultilineFields": true,
  "normalizedFailure": "unexpected-output",
  "constraints": ["preserve-delimiter-consistency"]
}
```

## Integrity notes

- Never describe deterministic fallback as pure Hybrid success.
- The hosted Evaluation dashboard shows historical Phase 3.4 measurements (Pure Hybrid 4/8).
- Show the separate November 28 comparison artifact for the Gemma 4-enabled Chrome repeat (Pure Hybrid 5/8).
- Final automated verification is 23/23 tests passing across five test files.
- Do not claim confirmed Gemma 4 execution, Nano 4 eligibility, statistical significance, or Hybrid superiority.
