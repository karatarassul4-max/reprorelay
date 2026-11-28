# ReproRelay — Devpost submission draft

## Tagline

Share the failure. Not the data.

## Links

- Live application: https://reprorelay-buildhybridai-2026.web.app
- Source code: https://github.com/karatarassul4-max/reprorelay
- License: Apache-2.0

## Inspiration

Regression reports often contain the exact data a maintainer should never receive: customer rows, internal identifiers, filenames, and stack traces. Replacing every value with `REDACTED` is safer, but it can also erase the structural property that triggers the bug. ReproRelay asks a practical question: can we preserve the failure while discarding the data?

## What it does

ReproRelay turns a sensitive-shaped CSV regression into a small synthetic reproduction. It confirms the original behavior against a published buggy package, analyzes structural categories on-device, shows the exact categorical payload before any cloud request, obtains explicit approval, asks a cloud model for a bounded mutation plan, and then creates candidates locally. A deterministic A/B/C/D oracle accepts a candidate only when both the original and synthetic inputs fail on the buggy version and pass on the patched version.

Successful evidence can be exported as a Reproduction Capsule containing a synthetic fixture, verification metadata, exact aliased dependencies, and an independently runnable test. Raw source data and unrestricted model output are excluded.

## Firebase AI Logic at runtime

The React application calls Firebase AI Logic directly through the Firebase JavaScript SDK. Private analysis uses `ONLY_ON_DEVICE`; cloud planning uses `ONLY_IN_CLOUD`. The app displays the SDK's real `response.inferenceSource` and latency. Firebase App Check is enforced with reCAPTCHA Enterprise in production. No direct Gemini API secret is shipped to the browser.

The local model returns a compact structured classification. A deterministic consistency gate rejects unsupported categories. Only a canonical allowlisted abstraction—adapter ID, CSV shape buckets, categorical features, and preservation constraints—can be approved for cloud transmission. The cloud response is a bounded enum-only mutation DSL, never executable code and never verification evidence.

## Supported regressions

ReproRelay includes three real PapaParse regression adapters using published buggy and patched npm versions:

1. `escapeFormulae:false` serialization behavior, PapaParse 5.4.1 → 5.5.0.
2. Custom `quoteChar` escaping, PapaParse 5.5.3 → 5.5.4.
3. Delimiter consistency with multiline quoted fields, PapaParse 5.5.4 → 5.5.5.

## What we learned

Hybrid AI is useful as a privacy boundary and planning interface, but model output must not become the oracle. On the frozen post-optimization positives, deterministic and Cloud-only approaches reproduced 8/8. Historical Nano v3 produced 4/8 pure Hybrid; a repeat under Gemma 4-enabled Chrome produced 5/8. Separately labeled deterministic fallback reproduced 8/8 in both cases, with zero false positives. The one-case change is not statistically significant.

These results do not show Hybrid outperforming the baselines. They show why a reliable product needs provenance, bounded schemas, explicit consent, and deterministic verification around probabilistic models.

## Challenges and limitations

- Local structured generation is less reliable than deterministic search on the current dataset.
- Full offline page reload is not implemented, although an initialized local model and the deterministic oracle can operate without internet.
- Gemini Nano requires supported desktop Chrome and suitable hardware.
- The contest rules name Gemini Nano 4. Chrome exposed `gemma4_component` 2026.11.3.1140 and `prompt_api_gemma4` as available alongside Nano v3. Firebase AI Logic returned real `on_device` provenance, but public Web APIs did not expose a model-generation attestation; we do not claim confirmed Nano 4 execution.
- The product intentionally supports only three PapaParse behaviors.

## Built with

Firebase AI Logic, Firebase App Check, Firebase Hosting, Gemini Nano through Chrome Prompt API integration in Firebase AI Logic, Gemini cloud inference, React, TypeScript, Vite, PapaParse, Vitest, and JSZip.
