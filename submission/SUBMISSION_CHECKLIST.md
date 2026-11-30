# Submission checklist

## Eligibility and compliance

- [ ] Entrant confirms age, residence, sanctions, employment, and conflict-of-interest eligibility under the official rules.
- [x] Web/Chrome application uses Firebase AI Logic at runtime.
- [x] Firebase App Check is enforced in production.
- [ ] Obtain official confirmation that Gemma 4-enabled Chrome (`gemma4_component` 2026.11.3.1140, `prompt_api_gemma4` available) is selected by Firebase AI Logic and satisfies the rules' Gemini Nano 4 requirement. `on_device` alone is not generation attestation.
- [x] Public GitHub repository includes Apache-2.0 and third-party notices.
- [x] Hosted application is free to access without login.
- [x] Build-period disclosure is included.

## Security

- [x] Previously disclosed App Check debug token was revoked.
- [x] Production uses reCAPTCHA Enterprise, not a debug token.
- [x] Repository and production bundle were scanned for private credentials.
- [x] Firebase browser key restricted to the two production Hosting HTTP-referrer patterns on December 1; the 25-API allowlist was preserved.
- [x] Read-only inspection found an API allowlist of 25 Firebase-related APIs including Firebase AI Logic API and Firebase App Check API.
- [x] Read-only inspection found no Generative Language API in the selected API allowlist.
- [x] Post-restriction production cloud diagnostic succeeded with `in_cloud`, `diagnostic ok`, and 945 ms latency.

## Devpost entry

- [ ] Paste and proofread `DEVPOST.md`.
- [ ] Select Web/Chrome platform.
- [ ] Add live URL and GitHub URL.
- [x] Public V3 YouTube demonstration uploaded: https://youtu.be/Ad7XetDc9pg.
- [ ] Confirm the video is in English or has English subtitles.
- [ ] Add all eligible team members.
- [ ] Submit before November 30, 2026 at 2:00 PM PST.
- [ ] Re-check all public links in a signed-out browser.

## Demonstration integrity

- [x] Three controlled formula attempts were performed on November 28, 2026 and failed closed: `unicode`, `tab`, `unicode`.
- [x] A separate delimiter-consistency production workflow completed as genuine Hybrid with `on_device` and `in_cloud` provenance.
- [x] No failed attempt was relabeled as Hybrid success.
- [x] Historical successful Hybrid evidence is dated November 27, 2026 and identified as development evidence.
- [x] Benchmark disclosure preserves historical Pure Hybrid 4/8 and reports the Gemma 4-enabled repeat at 5/8, Cloud-only 8/8, deterministic approaches 8/8, and separately labeled fallback 8/8.
- [x] No Devpost entry was submitted automatically.
- [x] Phase 7.2 captured a new genuine Delimiter Consistency workflow: `on_device` 29,597 ms, `in_cloud` 1,469 ms, FAIL/FAIL/PASS/PASS, `HYBRID-VERIFIED`.
- [x] The preserved Capsule was independently installed and executed from a clean extraction; `npm test` exited 0.
- [x] Final automated verification passed 23/23 tests across five test files.
- [x] V3 genuine production evidence is labeled separately: `on_device` 25,966 ms, `in_cloud` 1,560 ms, FAIL/FAIL/PASS/PASS, `HYBRID-VERIFIED`, and genuine Capsule download.
