# Judging guide

## Recommended first visit

Public V3 demonstration video: https://youtu.be/Ad7XetDc9pg

1. Open https://reprorelay-buildhybridai-2026.web.app.
2. Keep the guided **PapaParse delimiter consistency regression** selected.
3. Open the compact settings icon in the top-right header, choose **Deterministic**, then select **Generate safe reproduction**.
4. Inspect the A/B/C/D matrix and the `DETERMINISTIC-VERIFIED` execution path.
5. Select **Download reproduction** to export the Reproduction Capsule.
6. To inspect the real Hybrid path, choose **Hybrid AI**, select **Generate safe reproduction**, review the exact categorical payload, and explicitly select **Approve & continue**. **Continue locally** rejects cloud transmission and intentionally runs deterministic execution.
7. Open **Evaluation** for measured results and **Diagnostics** for live Firebase/App Check status.

`DETERMINISTIC-FALLBACK-VERIFIED` is shown only when Hybrid processing fails and the separately identified fallback verifies a candidate. It must not be confused with an intentional deterministic run or pure Hybrid success.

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
- Chrome foundational-model evidence and limitations: `docs/MODEL_VERIFICATION.md`
- Genuine release screenshots: `docs/screenshots/`
- Final sanitized demonstration captures: `submission/media/`
- V3 narration and exact synchronized subtitles: `submission/FINAL_NARRATION.md`, `submission/subtitles.srt`
- Third-party attribution: `THIRD_PARTY_NOTICES.md`

## Measured findings

On eight valid positive scenarios, deterministic and Cloud-only remained 8/8. Pure Hybrid was 4/8 historically and 5/8 in the Gemma 4-enabled Chrome repeat; separately labelled fallback was 8/8. False positives were zero. The project does not claim Hybrid superiority or statistical significance.

The final repository verification passed **23/23 automated tests** across five test files. V3 production evidence is a separate genuine Delimiter Consistency workflow: `on_device` **25,966 ms**, `in_cloud` **1,560 ms**, A/B/C/D `FAIL/FAIL/PASS/PASS`, and `HYBRID-VERIFIED`. These V3 timings are demonstration evidence, not benchmark replacements.

## Model requirement disclosure

The official rules require Web/Chrome integration with Gemini Nano 4 via Firebase AI Logic. Chrome 158's effective command line selected `AIApiFoundationalModel:model_version/v4`; Chromium source associates that configuration with `prompt_api_gemma4`. The installed `gemma4_component` 2026.11.3.1140 was Ready, `prompt_api_gemma4` was Available, and the Gemma 4 low-tier GPU model was installed alongside Nano v3. Firebase AI Logic produced real `on_device` inference, but the public Web SDK and inspected runtime did not expose per-request model-generation attestation. Treat Nano 4 compliance as unconfirmed pending an authoritative Google/Chrome statement; see `docs/MODEL_VERIFICATION.md`.

## API-key security

The Firebase Web configuration is public client configuration and identifies the Firebase project; it is not a Gemini Developer API secret. Authorization and abuse protection rely on App Check and Google-managed backend authorization. A direct Gemini/Google Cloud credential must never be embedded in the client. On December 1, the existing browser key was restricted to the two production Hosting referrer patterns. Its existing 25-API allowlist was preserved, including Firebase AI Logic and Firebase App Check; Generative Language API remains excluded. A post-change production diagnostic returned `in_cloud` in 945 ms with `diagnostic ok`.
