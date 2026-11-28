# Judging guide

## Recommended first visit

1. Open https://reprorelay-buildhybridai-2026.web.app.
2. Select **Run deterministic demo**.
3. Inspect the A/B/C/D matrix and `DETERMINISTIC-FALLBACK-VERIFIED` execution path.
4. Export **Reproduction Capsule**.
5. Open **Evaluation** for measured results and **Diagnostics** for live Firebase/App Check status.

## What to evaluate

- **Technological implementation:** Firebase AI Logic is imported and called at runtime in `src/ai/localAnalyzer.ts` and `src/ai/cloudPlanner.ts`. The SDK modes are `ONLY_ON_DEVICE` and `ONLY_IN_CLOUD`; actual `inferenceSource` is checked. App Check uses reCAPTCHA Enterprise in production.
- **Design:** The workflow separates private input, explicit approval, cloud planning, deterministic verification, provenance, and portable evidence.
- **Impact:** Maintainers can receive an executable synthetic reproduction instead of sensitive customer data.
- **Idea quality:** Model output is treated as a bounded proposal, never proof. The final acceptance criterion is behavioral differential verification across real package versions.

## Evidence map

- Architecture: `docs/ARCHITECTURE.md`
- Feasibility and dated inference evidence: `docs/FEASIBILITY.md`
- Frozen evaluation methodology: `docs/EVALUATION.md`
- Sanitized raw results: `docs/results/`
- Production release acceptance: `docs/RELEASE.md`
- Genuine release screenshots: `docs/screenshots/`
- Final sanitized demonstration captures: `submission/media/`
- Third-party attribution: `THIRD_PARTY_NOTICES.md`

## Measured findings

On eight valid positive scenarios, deterministic and Cloud-only remained 8/8. Pure Hybrid was 4/8 historically and 5/8 in the Gemma 4-enabled Chrome repeat; separately labelled fallback was 8/8. False positives were zero. The project does not claim Hybrid superiority or statistical significance.

## Model requirement disclosure

The official rules require Web/Chrome integration with Gemini Nano 4 via Firebase AI Logic. Chrome 158 showed the Gemma 4 flag enabled, `gemma4_component` 2026.11.3.1140 ready, and `prompt_api_gemma4` available alongside Nano v3. Firebase AI Logic produced real `on_device` inference, but the public Web SDK and inspected runtime did not expose a model-generation attestation value. Treat Nano 4 compliance as unconfirmed pending an official Google/Chrome statement.

## API-key security

The Firebase Web configuration is public client configuration and identifies the Firebase project; it is not a Gemini Developer API secret. Authorization and abuse protection rely on App Check and Google-managed backend authorization. A direct Gemini/Google Cloud credential must never be embedded in the client. Read-only inspection on November 29 found 25 selected Firebase APIs including Firebase AI Logic and Firebase App Check, and no Generative Language API. The key's application restriction was `None`; adding Hosting HTTP-referrer restrictions remains a separate, not-yet-authorized persistent change.
