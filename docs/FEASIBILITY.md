# ReproRelay — Phase 0 / Phase 1.1 feasibility

Дата проверки: 2026-11-26 (Asia/Qyzylorda).

## Вывод

Облачный контур Firebase AI Logic работоспособен: реальный запрос `ONLY_IN_CLOUD` прошёл через Firebase JavaScript SDK с валидным App Check и вернул `inferenceSource = in_cloud`. Локальный и hybrid acceptance пока не завершены, поскольку Gemini Nano продолжает первоначальную загрузку в установленном Chrome. Мок-ответы и прямой Prompt API не засчитывались как результаты Firebase SDK.

## Окружение

- ОС: Windows Home Single Language, display version 26H2, build 26300.9974.
- CPU: AMD Ryzen 5 5500U with Radeon Graphics (6 ядер / 12 потоков).
- GPU: AMD Radeon Graphics, интегрированная графика; применим CPU-путь Gemini Nano.
- RAM: 15.33 GiB физической памяти (маркетингово 16 GB); во время проверки свободно около 3.43 GiB.
- Диск C: 221.7 GiB свободно.
- Google Chrome: 157.0.8103.80.
- Node.js: 26.13.1; npm: 11.20.0; Firebase CLI: 15.37.0.

Устройство проходит CPU-вариант минимальных требований Chrome: 4+ ядра, 16 GB установленной RAM и более 22 GB свободного места. Фактическая готовность зависит от окончания загрузки модели и доступной RAM при inference.

## npm и сборка

Проблема не была сетевой: npm registry, DNS и HTTPS отвечали, а ранний `npm install` фактически завершился, но управляющая сессия долго не возвращала результат; повторные параллельные запуски начали перемещать `node_modules`. TypeScript 7.0.2 дополнительно выдавал `EFTYPE` под Node 26.

Исправлено: зависимости зафиксированы на совместимых версиях, TypeScript — 5.9.3, Firebase JS SDK — 13.4.0. `npm run build` проходит: Vite 8.3.8 собрал 27 модулей и создал `dist/`.

## Firebase infrastructure

- Проект: `reprorelay-buildhybridai-2026`, Web App: `ReproRelay`.
- `spendwise-ai-writing-assistant` не изменялся.
- Тариф Spark (`$0/month`); billing account не подключался.
- Gemini Developer API включён; billing-required Agent Platform вариант не включался.
- AI monitoring оставлен выключенным.
- App Check для AI Logic включён и не отключался.

## App Check

- Production provider Fraud Defense (reCAPTCHA Enterprise): `Registered`.
- Production-домены: `reprorelay-buildhybridai-2026.web.app` и `reprorelay-buildhybridai-2026.firebaseapp.com`.
- `localhost` не добавлялся в production allowlist.
- Debug provider активирован локально; debug-токен зарегистрирован в Console, но не записан в репозиторий и не приводится в отчёте.
- Публичный site key находится в `.env.local`, исключённом через `.gitignore`.

## Диагностический прототип

React + TypeScript + Vite страница использует Firebase AI Logic SDK. Реализованы `initializeDeviceModel()` после пользовательского клика; режимы `ONLY_ON_DEVICE`, `ONLY_IN_CLOUD`, `PREFER_ON_DEVICE`, `PREFER_IN_CLOUD`; фиксация `response.inferenceSource`, latency, ответа и очищенной ошибки; App Check; облачная модель `gemini-3.5-flash-lite`.

## Фактические acceptance-тесты Firebase SDK

| Тест | Результат | Фактический источник | Latency | Примечание |
|---|---|---:|---:|---|
| App Check debug | PASS | — | — | Debug token принят, cloud request разрешён enforcement |
| `ONLY_IN_CLOUD` | PASS | `in_cloud` | 5368 ms | Реальный ответ: `Two plus two equals four.` |
| `initializeDeviceModel()` | IN PROGRESS | — | — | Gemini Nano: прогресс наблюдался от 0.07% до 4.61% |
| `ONLY_ON_DEVICE` | IN PROGRESS | — | — | Запрос ожидает завершения загрузки; успешный результат пока не заявляется |
| `PREFER_ON_DEVICE` | PASS (fallback) | `in_cloud` | 1133 ms | При недоступной локальной модели SDK корректно выбрал cloud fallback |
| `PREFER_IN_CLOUD` | PASS | `in_cloud` | 899 ms | Реальный ответ через предпочитаемый cloud path |
| Offline local inference | PENDING | — | — | Проверяется только после успешного local inference |

## Chrome Prompt API

`typeof LanguageModel === "function"`; `LanguageModel.availability()` возвращал `downloading`. Прямая страница использовалась только для диагностики и не подменяет Firebase SDK. Chrome не перезапускался.

## Оставшийся блокер

Первоначальная загрузка Gemini Nano не завершена. До этого нельзя заявить успех `ONLY_ON_DEVICE`, hybrid с `on_device` и offline inference.

## Официальные источники

- https://firebase.google.com/docs/ai-logic/hybrid/web/get-started
- https://firebase.google.com/docs/ai-logic/app-check
- https://developer.chrome.com/docs/ai/get-started
- https://developer.chrome.com/docs/ai/prompt-api

## Phase 2 — фактическая реализация

Добавлены три browser-safe адаптера реальных регрессий PapaParse: `escapeFormulae:false` (5.4.1→5.5.0), custom `quoteChar` (5.5.3→5.5.4) и delimiter consistency (5.5.4→5.5.5). Для каждого исполняются четыре независимых наблюдения: original/buggy, synthetic/buggy, synthetic/patched и original/patched. Fingerprint включает adapter ID, assertion ID, нормализованную категорию и сигнатуру наблюдаемой структуры; совпадения общего текста ошибки недостаточно.

Детерминированный синтез удаляет конфиденциальные значения и сохраняет триггерные свойства. Line-based delta debugging повторно запускает predicate после каждой попытки. Вывод трактуется только как behavioral reproduction, а не доказательство одинаковой root cause.

Privacy boundary допускает только фиксированную схему до 2 KiB с публичным adapter ID, категориальными структурными признаками и заранее определёнными constraints. Raw rows, filename, stack trace и свободный local-AI summary в схему не входят; дополнительные поля, email, Windows user paths и `CANARY_*` отклоняются. Контроли снижают риск утечки, но не дают универсальной математической гарантии приватности. Для raw private data cloud fallback установлен в `false`; intended local path — только `ONLY_ON_DEVICE`.

Reproduction Capsule экспортируется в ZIP и содержит только synthetic fixture, verification JSON, README, точные npm aliases buggy/patched и adapter-specific `node reproduce.mjs`. Автоматической публикации нет.

Benchmark содержит 12 сценариев: triggers, normal/negative, synthetic-private и случаи, где naive redaction уничтожает триггер. Измеренный deterministic baseline запускается в UI; naive redaction, cloud-only и hybrid AI не объявляются измеренными до реального эксперимента. Последний автоматический прогон: 9 тестов; production build формирует две страницы (`index.html`, `diagnostics.html`).

Нерешённое ограничение остаётся прежним: до завершения загрузки Gemini Nano нельзя честно заявить реальный local/hybrid end-to-end или offline acceptance. Моки не засчитывались.

## Firebase AI integration milestone — 2026-11-27

### Implemented

- `src/ai/firebase.ts` is the single initialization path for both workspace and diagnostics. It caches Firebase App, App Check, and AI instances. Debug mode is guarded by `import.meta.env.DEV`; no debug token is embedded.
- `localAnalyzer.ts` sends bounded synthetic CSV input through Firebase AI Logic `ONLY_ON_DEVICE`. It uses the SDK-supported `onDeviceParams.promptOptions.responseConstraint`, limits input to 16 KiB, treats CSV content as inert untrusted data, validates the returned categorical schema, and rejects every source except the documented `on_device` value.
- `cloudPlanner.ts` sends only a validated, canonical, explicitly approved categorical abstraction through `ONLY_IN_CLOUD`. Structured output is constrained to a bounded mutation DSL; arbitrary JavaScript and unrestricted fixture text are rejected.
- The local search engine applies approved operations, deduplicates candidates, enforces a fixed attempt budget, and uses the existing real PapaParse buggy/patched oracle. AI cannot mark a candidate verified.
- Input or adapter changes synchronously invalidate approval, verification, provenance, export state, and obsolete async results. Cancellation uses `AbortController` plus request generation IDs.
- Capsule export now builds a public allowlist result instead of serializing internal observations. A second pass scans every ZIP member for privacy canaries, email-like identifiers, and Windows user paths.

### Verification

- Automated tests: 17 passed, including stale approval, snapshot cloning, malformed model output, prompt-injection categories, unsupported DSL operations, bounded/deduplicated search, cancellation, and capsule canary rejection. Mocked schema tests are not counted as AI inference evidence.
- Production build: passed with Vite 8.3.8; `index.html` and `diagnostics.html` generated.
- Previously measured Firebase cloud evidence remains valid: `ONLY_IN_CLOUD`, `inferenceSource = in_cloud`, 5368 ms.

### Blocked acceptance

The installed Chrome remained running and was not restarted. Browser automation is not permitted to navigate to `chrome://on-device-internals`. The stable diagnostics page was prepared, but Chrome could not reach the Vite process started inside the sandbox. Starting the server in the host context required an approval that was not executed because the approval service usage limit was reached. Therefore model availability, current download progress, new `ONLY_ON_DEVICE` latency/source, and offline inference remain **BLOCKED / unmeasured**, not failed. No direct Prompt API response or cloud fallback was substituted.

Official implementation basis: Firebase hybrid web structured output uses `responseConstraint` for on-device and `responseMimeType` plus `responseSchema` for cloud. Firebase SDK 13.4.0 reports local inference as `on_device` and cloud inference as `in_cloud`.

## Phase 3.2 real acceptance — 2026-11-27

### Manually observed basic acceptance

These values were observed and supplied by the user; they are not automated test results:

| Check | Result | Source | Latency |
|---|---|---|---:|
| Chrome component | `nano_v3_gpu_component` version `2025.8.8.1141` | Chrome UI | — |
| `LanguageModel.availability()` | `available` | Chrome Prompt API status | — |
| Initial Firebase `ONLY_ON_DEVICE` | `diagnostic ok` | `on_device` | 27060 ms |
| Warm Firebase `ONLY_ON_DEVICE` | `diagnostic ok` | `on_device` | 552 ms |
| Wi-Fi disconnected Firebase `ONLY_ON_DEVICE` | `diagnostic ok` | `on_device` | 571 ms |
| Previously verified `ONLY_IN_CLOUD` | cloud response | `in_cloud` | 5368 ms |

Basic local inference and the manual offline diagnostic are therefore verified. A full application reload while offline was not tested.

### Real product workflow

The formula regression demonstration was run end-to-end in the installed Chrome through Firebase AI Logic. The original buggy behavior was confirmed before AI execution. The first local structured response was schema-valid but semantically invalid: it selected almost every feature for a one-line formula value (55219 ms, `on_device`). This result was not approved or sent to cloud. The prompt was grounded with locally observed candidate categories and a deterministic consistency gate was added.

The retry returned only `formula-prefix` with confidence `1` and no unnecessary constraints (`on_device`, 6911 ms). The exact categorical payload was displayed and explicitly approved. Cloud planning returned a valid bounded strategy (`in_cloud`, 1757 ms). Local generation produced a 12-byte candidate. Real verification returned:

- A original / buggy: FAIL, expected fingerprint;
- B synthetic / buggy: FAIL, matching fingerprint;
- C synthetic / patched: PASS;
- D original / patched: PASS.

The workflow was marked verified only by the deterministic oracle. This validates one real hybrid path, not the full benchmark.

### Clean-room capsule

The exported ZIP contained five public-safe files. It was extracted to a new temporary directory, exact aliased dependencies were installed (`3` packages audited, `0` vulnerabilities), and `npm test` independently printed `Behavior reproduced and resolved by patched version.` The clean-room path was outside the repository and contained no original private fixture.

### Held-out pilot

Twelve development-independent synthetic scenarios cover formula prefixes, Unicode, tabs, custom quote boundaries, repeated quote characters, multiline nested JSON, embedded delimiters, numeric distractors, and three negative controls. With a four-candidate maximum search budget:

| Approach | Verified positives | False positives | Inconclusive negatives | Attempts | Verification executions | Mean fixture bytes |
|---|---:|---:|---:|---:|---:|---:|
| Naive redaction | 8/8 | 0 | 4 controls | 9 | 36 | 65 |
| Adapter-specific deterministic | 8/8 | 0 | 4 controls | 9 | 36 | 46 |
| Generic deterministic search | 8/8 | 0 | 4 controls | 10 | 38 | 40 |
| Cloud-only | 8/8 | 0 | 4 controls | 8 | 32 | 63 |
| Full hybrid | 5/8 | 0 | 4 controls | 5 | 20 | 72 |

Measured wall-clock values in the deterministic in-process pilot were 12 ms, 2 ms, and 4 ms respectively; they are too small and environment-sensitive for product-performance claims.

## Phase 3.3 real evaluation — 2026-11-27

The held-out source was frozen before AI execution (SHA-256 `BC0CEA0E922ECED1DCA2A51959F2973ECC8E7713EB6ECB49A9B4E8BE753A9684`). The formerly unresolved `h-delimiter-distractors` was independently run against both real package versions. Both produced the same fingerprint, so the patched package does not resolve that fixture. This establishes an incorrect expected label, not a difficult reproduction. The CSV remained untouched; the label-only correction produced effective SHA-256 `4A7BC32837DA64A0DAFDFA511ACA25A7CB5A182A95F237CFB611909911507ABA` and yields 8 valid positives plus 4 controls.

Cloud-only verified all 8 positives using 8 real `in_cloud` requests. Full Hybrid verified 5/8. Seven of eight local analyses were accepted first try; one quote-boundary case produced two consistency-gate rejections. Two further quote cases reached cloud but returned truncated invalid JSON. Thus Hybrid showed no measured advantage and was less reliable and slower than Cloud-only and the deterministic baselines. The gate was preserved, retries remain bounded at two, and no deterministic method was weakened.

Local cold initialization measured 29065 ms; accepted warm generations measured 5932–6384 ms in this batch. Successful Cloud-only generation measured 1104–2863 ms. The earlier manual offline acceptance remains valid (`on_device`, 571 ms after Wi-Fi disconnect). Deterministic verification is network-independent. Offline reload is not implemented and is documented rather than presented as passed. The raw sanitized per-scenario rows and dataset freeze record are stored under `docs/results/`.

## Phase 3.4 reliability optimization — 2026-11-27

Cloud structured output was reduced to a bounded categorical array representation. Firebase response metadata is now captured per attempt (`finishReason`, prompt/output token counts when returned, latency, and parse outcome), and only one retry is permitted after an invalid structured response. The optimized real run produced 12 valid first-attempt cloud responses, all with `finishReason=STOP`; no retry was needed. This removes the observed cloud JSON truncation failure mode in this run, although the old failures cannot be conclusively attributed to `MAX_TOKENS` because Phase 3.3 did not retain finish metadata.

Local Nano reliability did not improve overall. A schema-inconsistent development example was detected during testing and corrected, but the final bounded run still accepted only 4/8 positive analyses, with 9 rejected responses across 13 calls. Pure Hybrid therefore verified 4/8. Deterministic fallback independently verified the remaining four and is reported as a separate execution path, producing an operational 8/8 without misrepresenting it as Hybrid inference.

The application exposes distinct Hybrid, cloud, and deterministic states, preserves immutable cloud approval, never sends raw CSV to cloud, and retains the same Spark/App Check configuration. No billing, deploy, or publication occurred. The measured result does not support a Hybrid advantage over Cloud-only or deterministic reproduction; further optimization was stopped under the milestone timebox.

