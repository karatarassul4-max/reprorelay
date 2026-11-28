# Gemma 4-enabled Chrome evaluation — 2026-11-28

The exact frozen inputs, effective dataset hash, acceptance criteria, retry limits, candidate budget, and deterministic oracle were unchanged.

The current run verified 5/8 positives with pure Hybrid and 8/8 with separately labelled deterministic fallback. Cloud-only remained 8/8; false positives remained zero. Local structured analysis produced five accepted responses and six rejected responses across eleven requests. Historical Nano v3 was 4/8 pure Hybrid with nine invalid responses across thirteen requests.

This one-scenario improvement on a small, previously observed dataset is not statistically significant. Chrome showed the Gemma 4 flag enabled, `gemma4_component` 2026.11.3.1140 ready, and `prompt_api_gemma4` available. Firebase returned `on_device`, but no inspected API exposed an attested generation identifier. The run is therefore labelled **Gemma 4-enabled Chrome**, not confirmed Gemma 4 Firebase execution.

`live-evaluation.json` and `.csv` are untouched sanitized browser exports. The ZIP is the genuine production Hybrid-verified delimiter capsule. It extracted successfully; clean dependency installation stalled silently in the sandbox for approximately two minutes and was stopped, so independent execution is not claimed as passed in this phase.
