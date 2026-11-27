# Judge quick start

## 60-second path

1. Run `npm install` and `npm run dev`.
2. Open `http://localhost:5173`.
3. Keep the default synthetic formula regression.
4. Select **Confirm original regression**.
5. Select **Deterministic reproduction**.
6. Inspect A/B/C/D: original/buggy and synthetic/buggy fail; synthetic/patched and original/patched pass.
7. Export the Reproduction Capsule.
8. Open **Evaluation** to inspect measured five-approach evidence.

For the real Hybrid path, use Chrome with Gemini Nano available, run local structured analysis, inspect and approve the exact categorical payload, then run the cloud planner. Cloud steps require connectivity; the deterministic path and initialized on-device inference do not.

## Honest limitation

Pure Hybrid was 4/8 in the post-optimization run, below deterministic and Cloud-only at 8/8. The UI therefore keeps deterministic fallback explicit and provenance visible.
