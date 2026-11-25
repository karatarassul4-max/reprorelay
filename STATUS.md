# ReproRelay status

Обновлено: 2026-11-26.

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
