# Architecture

```text
Sensitive CSV
    │ browser only
    ▼
Gemini Nano (ONLY_ON_DEVICE) ── categorical analysis
    │
    ▼ explicit, immutable user approval
Firebase AI Logic (ONLY_IN_CLOUD) ── compact mutation plan
    │ no raw CSV
    ▼
Local candidate synthesis ──► buggy/patched oracle ──► verified capsule
                                  A / B / C / D
```

The deterministic oracle is the source of truth. Model responses are schema-validated, bounded, and never treated as proof. If local or cloud AI fails, the product can run deterministic search, but records that path as `deterministic-fallback-verified`, not Hybrid success.

Firebase initialization and App Check are shared by workspace and diagnostics. Cloud requests require an exact approval snapshot. Editing the input revokes approval and resets stale results.
