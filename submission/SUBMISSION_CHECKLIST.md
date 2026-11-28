# Submission checklist

## Eligibility and compliance

- [ ] Entrant confirms age, residence, sanctions, employment, and conflict-of-interest eligibility under the official rules.
- [x] Web/Chrome application uses Firebase AI Logic at runtime.
- [x] Firebase App Check is enforced in production.
- [ ] Obtain official confirmation that `nano_v3_gpu_component` version `2025.8.8.1141` satisfies the rules' Gemini Nano 4 requirement, or run on an officially identified Nano 4 Web configuration. Do not claim compliance before this is resolved.
- [x] Public GitHub repository includes Apache-2.0 and third-party notices.
- [x] Hosted application is free to access without login.
- [x] Build-period disclosure is included.

## Security

- [x] Previously disclosed App Check debug token was revoked.
- [x] Production uses reCAPTCHA Enterprise, not a debug token.
- [x] Repository and production bundle were scanned for private credentials.
- [ ] In Google Cloud Console, verify the production Web Firebase key has HTTP-referrer restrictions for the Hosting domains.
- [ ] Verify its API allowlist contains Firebase AI Logic API and only required Firebase APIs.
- [ ] Verify the public Firebase key does not allow Generative Language API.
- [x] No API-key restriction changes were made during submission preparation.

## Devpost entry

- [ ] Paste and proofread `DEVPOST.md`.
- [ ] Select Web/Chrome platform.
- [ ] Add live URL and GitHub URL.
- [ ] Upload a public YouTube video no longer than 3:00.
- [ ] Confirm the video is in English or has English subtitles.
- [ ] Add all eligible team members.
- [ ] Submit before November 30, 2026 at 2:00 PM PST.
- [ ] Re-check all public links in a signed-out browser.

## Demonstration integrity

- [x] Three controlled production attempts were performed on November 28, 2026.
- [x] All three failed closed at local consistency validation: `quoted-field`, `embedded-plus`, `semicolon`.
- [x] No failed attempt was relabeled as Hybrid success.
- [x] Historical successful Hybrid evidence is dated November 27, 2026 and identified as development evidence.
- [x] Benchmark disclosure states Pure Hybrid 4/8, Cloud-only 8/8, deterministic approaches 8/8, and Hybrid plus separately labeled fallback 8/8.
- [x] No Devpost entry was submitted automatically.
