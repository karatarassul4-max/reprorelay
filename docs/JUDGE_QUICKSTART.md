# Judge quick start

## 60-second path

1. Open the hosted app: <https://reprorelay-buildhybridai-2026.web.app>.
2. Keep the default **PapaParse escapeFormulae false regression**.
3. Select **Run deterministic demo**.
4. Inspect A/B/C/D: original/buggy and synthetic/buggy fail; synthetic/patched and original/patched pass.
5. Confirm **Behavior reproduced and resolved** and `DETERMINISTIC-FALLBACK-VERIFIED`.
6. Select **Export verified ZIP** under **Reproduction Capsule**.
7. Open **Evaluation** to inspect measured five-approach evidence.

For the real Hybrid path, select **Hybrid AI**, then **Confirm trigger**, **Analyze on device**, inspect the exact categorical payload, select **Approve exact payload**, and finally **Run cloud planner**. Cloud steps require connectivity; deterministic verification and an already initialized on-device model do not. If the local consistency gate rejects the model output, do not approve or reinterpret it; use the separately labeled deterministic fallback.

## Local development

```powershell
npm ci
npm test
npm run dev
```

Open `http://localhost:5173`. Local cloud inference also requires a newly registered App Check debug token. The release token was revoked and is not present in the repository. Follow Firebase's debug-provider documentation and never commit the token. The hosted application is preferred for judging because it uses the production reCAPTCHA Enterprise provider.

## Honest limitation

Pure Hybrid was 4/8 in the post-optimization run, below deterministic and Cloud-only at 8/8. The UI therefore keeps deterministic fallback explicit and provenance visible.

The contest rules explicitly name Gemini Nano 4. The recorded component identifier on the tested Chrome installation was `nano_v3_gpu_component`; although Firebase AI Logic produced `on_device` responses, no public Web API exposed a model-generation attestation. ReproRelay does not claim confirmed Nano 4 usage pending official clarification.
