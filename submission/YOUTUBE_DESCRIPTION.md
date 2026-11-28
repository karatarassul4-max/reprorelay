# YouTube description

ReproRelay is a privacy-first regression reproduction tool built with Firebase AI Logic. It analyzes sensitive-shaped CSV structure on-device, shows the exact categorical payload before any cloud request, uses cloud AI only after explicit approval, and accepts a result only after deterministic A/B/C/D verification against real buggy and patched packages.

This demo uses the PapaParse delimiter-consistency regression from 5.5.4 to 5.5.5 and exports an independently runnable Reproduction Capsule.

Live demo: https://reprorelay-buildhybridai-2026.web.app  
Source: https://github.com/karatarassul4-max/reprorelay

Measured results on eight valid synthetic positives:

- Historical Pure Hybrid: 4/8
- Gemma 4-enabled Chrome repeat: 5/8
- Hybrid plus separately labeled deterministic fallback: 8/8
- Cloud-only: 8/8
- False positives: 0

The 5/8 repeat does not establish statistical significance, Hybrid superiority, or attested Gemma 4 execution. Firebase reported genuine `on_device` and `in_cloud` provenance, while the public Web SDK did not expose a model-generation identifier. Nano 4 eligibility therefore remains pending official confirmation.

#Firebase #FirebaseAILogic #HybridAI #GeminiNano #BuildHybridAI #RegressionTesting #Privacy #React #TypeScript
