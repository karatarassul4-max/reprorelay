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
- Genuine screenshots: `docs/screenshots/`
- Third-party attribution: `THIRD_PARTY_NOTICES.md`

## Measured findings

On eight valid positive scenarios: Naive Redaction 8/8, Adapter-specific Deterministic 8/8, Generic Deterministic 8/8, Cloud-only 8/8, Pure Hybrid 4/8, and Hybrid with separately labeled deterministic fallback 8/8. False positives were zero across all approaches. The project does not claim Hybrid superiority.

## Model requirement disclosure

The official rules require Web/Chrome integration with Gemini Nano 4 via Firebase AI Logic. The tested Chrome component was `nano_v3_gpu_component` version `2025.8.8.1141`. Firebase AI Logic produced real `on_device` inference, but the public Web SDK and Prompt API documentation do not expose a model-generation selector or attestation value. Treat Nano 4 compliance as unconfirmed pending an official Google/Chrome mapping of the component identifier.

## API-key security

The Firebase Web configuration is public client configuration and identifies the Firebase project; it is not a Gemini Developer API secret. Authorization and abuse protection rely on App Check and Google-managed backend authorization. A direct Gemini/Google Cloud credential must never be embedded in the client. Actual production key restriction details must be reviewed in Google Cloud Console without exposing the key value: restrict the Web key by HTTP referrer, allow Firebase AI Logic API plus only required Firebase APIs, and ensure Generative Language API is not included on the public Firebase key.
