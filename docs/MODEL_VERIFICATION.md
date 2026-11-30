# Chrome foundational model v4 verification

Verified on 2026-12-01. This document records configuration and runtime evidence without claiming per-request model attestation or an authoritative equivalence between Chrome Gemma 4 and the hackathon's Gemini Nano 4 requirement.

## Official Chromium evidence

- Chromium [`about_flags.cc`](https://chromium.googlesource.com/chromium/src/+/HEAD/chrome/browser/about_flags.cc) defines the Gemma 4 choice with `AIApiFoundationalModel:model_version/v4` together with the on-device conversation backend and manifest broker.
- Chromium [`ai_language_model_unittest.cc`](https://chromium.googlesource.com/chromium/src/+/refs/heads/main/chrome/browser/ai/ai_language_model_unittest.cc) associates experimental model version `v4` with the `prompt_api_gemma4` optimization-guide use case and tests successful `LanguageModel` creation after those assets are available.

The installed browser was Chrome 158.0.8127.37 (official 64-bit Stable), revision `b8c2be851f62f6a394ec57955d7f31335d7cb6d4`, and its effective command line included:

```text
--enable-features=AIApiFoundationalModel:model_version/v4,OptimizationGuideManifestBroker
```

The exact source snapshot for that installed revision could not be independently fetched during this deadline verification, so the source citations above deliberately point to Chromium HEAD/main while the installed revision is recorded separately.

## Observed Chrome runtime state

Sanitized inspection of `chrome://on-device-internals` showed:

- `gemma4_component`: Ready, version `2026.11.3.1140`, 100%.
- `prompt_api_gemma4`: Available.
- `gemma4_gpu_low_tier_model`: installed; GPU selected as the fastest inference device.
- Device Capable: true; reported VRAM 7,846 MiB versus 3,000 MiB required.
- On-device model crash count: 0/3.
- The older `nano_v3_gpu_component` was also present and Ready.

The inspected event-log table was empty. No sanitized session field, execution log, or histogram was available that attested which model generation served an individual Firebase request. Local profile and model-weight paths were intentionally not captured or published.

## Evidence chain

1. The active Chrome feature configuration selects `AIApiFoundationalModel:model_version/v4`.
2. Chromium source maps the v4 Prompt API configuration to `prompt_api_gemma4`.
3. Chrome reported `prompt_api_gemma4` available with the Gemma 4 component and low-tier GPU model installed.
4. Chromium tests connect this configuration to successful Chrome `LanguageModel` creation.
5. ReproRelay uses Firebase AI Logic `ONLY_ON_DEVICE`, which invokes the browser's supported on-device inference path.
6. Genuine production runs returned `inferenceSource=on_device`, including the V3 Delimiter Consistency evidence.

Steps 1–4 establish the browser configuration and available Prompt API assets. Steps 5–6 establish that Firebase AI Logic performed genuine on-device inference. They do **not** constitute per-request model-generation attestation.

## Competition disclosure

The evidence supports the description **Gemma 4-enabled Chrome with genuine Firebase AI Logic on-device inference**. It does not prove that a specific request executed on Gemma 4, and no authoritative source reviewed here states that Chrome Gemma 4 is officially equivalent to the contest's “Gemini Nano 4” requirement. ReproRelay therefore keeps Nano 4 eligibility unresolved pending authoritative confirmation.

## Firebase browser-key verification

On 2026-12-01 the existing Firebase browser key was restricted to these production HTTP referrers only:

- `https://reprorelay-buildhybridai-2026.web.app/*`
- `https://reprorelay-buildhybridai-2026.firebaseapp.com/*`

The existing 25-API allowlist was preserved. It includes Firebase AI Logic API and Firebase App Check API; Generative Language API is not selected. No key value was displayed, rotated, revoked, or committed.

After the restriction was saved, a genuine production Firebase AI Logic cloud diagnostic succeeded with `inferenceSource=in_cloud`, response `diagnostic ok`, and 945 ms latency. App Check remained initialized with the production Enterprise provider.
