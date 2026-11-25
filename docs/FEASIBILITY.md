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

