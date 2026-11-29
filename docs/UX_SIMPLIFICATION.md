# UX simplification acceptance

Date: 2026-11-29  
Branch: `feature/simplified-ux`

## Outcome

The workspace now presents one primary action, `Generate safe reproduction`. Technical controls, evaluation, diagnostics, and architecture documentation are available through Advanced settings. Results and export controls appear only after a current verified run.

## Browser acceptance

- Guided PapaParse delimiter example: passed; loading remains inert and makes no model or cloud request.
- Intentional deterministic execution: passed as `DETERMINISTIC-VERIFIED`.
- Real local Firebase AI analysis: reached `on_device` analysis and the exact categorical consent screen.
- Explicit cloud consent: passed; the cloud call only started after `Approve & continue`.
- Local cloud rejection path: passed through `Continue locally` (intentional deterministic execution, not fallback).
- Localhost cloud acceptance: blocked by the expected `401 Firebase App Check token is invalid` after the production debug token was revoked.
- AI failure recovery: passed as separately labelled `DETERMINISTIC-FALLBACK-VERIFIED`.
- Cancellation: passed during local analysis; state became `Cancelled`, approval was cleared, and no export was exposed.
- Stale approval: covered by immutable-payload unit tests and run-generation guards.
- Direct URLs: `/evaluation.html`, `/diagnostics.html`, and `/how.html` loaded successfully.
- Desktop and mobile layouts: visually checked in Chrome.

The complete Hybrid path remains previously verified in production evidence. It was not reclassified as successful for this localhost acceptance run.

## Screenshots

- Before: `docs/screenshots/workspace-before-1440.png`
- Simplified desktop: `docs/screenshots/workspace-simplified-desktop-1440.png`
- Simplified mobile: `docs/screenshots/workspace-simplified-mobile-390.png`
