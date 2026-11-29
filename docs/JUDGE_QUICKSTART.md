# Judge quick start

## 60-second path

1. Open the hosted app: <https://reprorelay-buildhybridai-2026.web.app>.
2. Keep the default **PapaParse delimiter consistency regression** and guided synthetic CSV.
3. Open the settings icon in the top-right header, select **Deterministic**, then choose **Generate safe reproduction**.
4. Inspect A/B/C/D: original/buggy and synthetic/buggy fail; synthetic/patched and original/patched pass.
5. Confirm **Reproduction verified** and `DETERMINISTIC-VERIFIED`.
6. Select **Download reproduction**.
7. Open **Evaluation** to inspect measured five-approach evidence.

For the real Hybrid path, select **Hybrid AI** in settings and choose **Generate safe reproduction**. Trigger confirmation and on-device analysis run automatically. Inspect the complete categorical payload and select **Approve & continue**; **Continue locally** explicitly rejects cloud transmission. Cloud planning and A/B/C/D verification then run automatically. Cloud steps require connectivity; deterministic verification and an already initialized on-device model do not. If AI fails, use the separately labeled deterministic fallback.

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
