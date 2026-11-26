# ReproRelay status

Обновлено: 2026-11-27.

## Phase 3.2 — Real Hybrid Workflow Validation

Состояние: **базовый local/offline acceptance и один полный hybrid scenario подтверждены; широкая AI evaluation ещё не выполнена**.

- Ручное acceptance-свидетельство пользователя: Chrome component `nano_v3_gpu_component` version `2025.8.8.1141`; `LanguageModel.availability() = available`.
- Firebase SDK `ONLY_ON_DEVICE`: cold 27060 ms, warm 552 ms, offline warm 571 ms; во всех случаях `source=on_device`, response `diagnostic ok`. Это ручные наблюдения, не автоматические тесты.
- Реальный product workflow, formula regression: local structured analysis `on_device`, 6911 ms; cloud planner `in_cloud`, 1757 ms; synthetic candidate 12 bytes; A/B/C/D = FAIL/FAIL/PASS/PASS; fingerprint match и patch resolution = true.
- Первый product structured response (55219 ms) был schema-valid, но семантически неверно перечислил почти все features. Prompt усилен, добавлен deterministic consistency gate; повторный результат содержал только `formula-prefix` с confidence 1.
- Reproduction Capsule экспортирована и независимо проверена в чистой temp-директории: exact dependencies установлены, `npm test` завершился сообщением `Behavior reproduced and resolved by patched version.`
- Добавлен held-out pilot из 12 новых сценариев. Локальные подходы: naive 8/9 positives, adapter-specific 8/9, generic 8/9; false positives 0; три negative controls inconclusive. Cloud-only и full-hybrid batch evaluation пока `not-run`.
- Автотесты: 19/19 PASS. Production build: PASS.

Полный hybrid workflow пока подтверждён только для одного synthetic formula scenario; это не считается завершённой сравнительной AI evaluation.

## Firebase AI integration milestone — 2026-11-27

Состояние: **функциональная интеграция реализована; новый local/offline acceptance заблокирован доступом Chrome к тестовому серверу**.

- Workspace и diagnostics используют единый singleton-модуль Firebase/App Check.
- Private analyzer использует только `ONLY_ON_DEVICE`, structured response constraint и отклоняет любой `inferenceSource`, кроме `on_device`.
- Cloud planner использует только `ONLY_IN_CLOUD`, ранее проверенную модель `gemini-3.5-flash-lite`, immutable approval snapshot и ограниченный mutation DSL.
- Cloud получает только категориальный payload; synthetic CSV строится локально и проверяется реальным buggy/patched oracle.
- Любое изменение input/adapter отменяет текущий запрос, отзывает approval и очищает candidate, provenance, verification и export eligibility.
- ZIP больше не сериализует внутренний `DifferentialResult`; экспортируются только allowlist-поля synthetic verification. Все файлы ZIP проверяются на canary/email/path.
- Автотесты: 17/17 PASS. Production build: PASS, две страницы.
- Реальный cloud inference ранее подтверждён: `in_cloud`. Новый `ONLY_ON_DEVICE` и offline test не выполнены: автоматизированный Chrome не получил доступ к sandbox Vite server, а запрос host-server approval не был исполнен из-за лимита approval service. Это инфраструктурный `BLOCKED`, не отрицательный результат модели.

## Phase 2 — Core Engineering

Состояние: **детерминированное ядро завершено; реальные local/hybrid AI acceptance ожидают Gemini Nano**.

- Реализованы 3 адаптера реальных PapaParse-регрессий с опубликованными buggy/patched npm-версиями.
- Реализованы A/B/C/D verification, устойчивые fingerprints, синтез, line-based delta debugging, строгая cloud abstraction и canary tests.
- ZIP capsule содержит синтетическую фикстуру, точные aliased зависимости buggy/patched и исполняемый assertion test.
- Benchmark: 12 сценариев; измеряется deterministic baseline. AI-бейзлайны не симулируются.
- Рабочая UI доступна в `/`, сохранённая Firebase/Nano diagnostics — `/diagnostics.html`.
- Автотесты и production build проходят. Billing/deploy/publish не выполнялись.

## Phase 1.1

Состояние: **частично завершено; ожидается загрузка Gemini Nano**.

Готово:

- npm install диагностирован, зависимости установлены, build проходит;
- Gemini Developer API включён на Spark-тарифе;
- Firebase AI Logic onboarding завершён;
- App Check enforcement сохранён;
- production Fraud Defense provider и локальный debug token зарегистрированы;
- реальный `ONLY_IN_CLOUD` тест прошёл с `inferenceSource = in_cloud`;
- billing не подключён, другой Firebase-проект не изменён.

Ожидается:

- завершение `initializeDeviceModel()`;
- завершение `ONLY_ON_DEVICE` с источником `on_device`;
- повторный `PREFER_ON_DEVICE` после загрузки для подтверждения источника `on_device` (cloud fallback уже проверен);
- offline local inference.

Не начато намеренно: Hosting deploy и платные ресурсы.
