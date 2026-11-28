# Final narration

Target: **2:50**. Word count: **347 words**.

Regression reports can contain information developers cannot share: customer rows, internal identifiers, filenames, and stack traces. Ordinary redaction can remove the bug by changing a delimiter, quote boundary, or multiline field. ReproRelay creates an executable synthetic reproduction while keeping source input inside the browser.

Here is a PapaParse delimiter-consistency regression. Version 5.5.4 is buggy; 5.5.5 is patched. The demonstration has semicolon-separated rows with multiline quoted JSON. Before AI, ReproRelay executes the original fixture locally and confirms the trigger.

Next, Firebase AI Logic runs structured analysis in ONLY_ON_DEVICE mode. Raw CSV stays in Chrome. ReproRelay accepts the response only when Firebase reports on_device, the JSON matches a strict schema, and a deterministic consistency gate approves every category.

The application reveals the exact outbound payload: adapter ID, format, encoding, row-count bucket, structural flags, normalized failure, and one preservation constraint. It contains no raw rows, filenames, stack traces, or unrestricted model text. I explicitly approve this immutable snapshot.

Firebase AI Logic then runs the planner in ONLY_IN_CLOUD mode and reports in_cloud. The model can propose only bounded mutation operations. Candidate synthesis still happens locally.

AI never decides correctness. The oracle executes four tests: original on buggy, synthetic on buggy, synthetic on patched, and original on patched. This run produced FAIL, FAIL, PASS, PASS, with matching fingerprints and patch resolution true. Only then does ReproRelay display HYBRID-VERIFIED.

The verified result unlocks a Reproduction Capsule with the synthetic fixture, exact PapaParse versions, verification metadata, and an executable test. In a clean directory, npm test reproduced behavior on 5.5.4 and confirmed resolution on 5.5.5.

Our evaluation is intentionally honest. Historical pure Hybrid verified four of eight positives. A later Gemma 4-enabled Chrome repeat verified five of eight; that is not proof of Gemma 4 execution or a statistically significant improvement. Cloud-only and Hybrid with separately labeled deterministic fallback reached eight of eight, with zero false positives. ReproRelay does not claim Hybrid superiority. Its contribution is a transparent privacy boundary: local analysis, explicit cloud consent, deterministic proof, and portable evidence.
