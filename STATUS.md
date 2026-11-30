# ReproRelay status

Обновлено: 2026-12-01.

## Final compliance verification

- Chrome 158.0.8127.37 effective configuration includes `AIApiFoundationalModel:model_version/v4`; Chromium source maps v4 Prompt API configuration to `prompt_api_gemma4`.
- `gemma4_component` 2026.11.3.1140 is Ready, `prompt_api_gemma4` is Available, and `gemma4_gpu_low_tier_model` is installed. No per-request model-generation attestation was exposed, so Nano 4 eligibility remains unresolved.
- The Firebase browser key now accepts only the two production Hosting referrer patterns. The existing 25-API allowlist was preserved; Firebase AI Logic and App Check remain selected, while Generative Language API remains excluded.
- Immediate production cloud verification passed: `source=in_cloud`, 945 ms, response `diagnostic ok`.
- Full evidence and limitations are recorded in `docs/MODEL_VERIFICATION.md`.

## Final V3 demonstration documentation

- Текущий simplified production UI записан в V3 с настоящим Hybrid workflow: `on_device` 25 966 ms, `in_cloud` 1 560 ms, A/B/C/D = FAIL/FAIL/PASS/PASS, `HYBRID-VERIFIED`, затем выполнена настоящая загрузка Capsule ZIP.
- Эти значения обозначены только как **V3 demonstration evidence** и не заменяют исторические acceptance или benchmark measurements.
- Финальная проверка: 23/23 automated tests PASS в пяти test files.
- Исторические 4/8 и 5/8 результаты сохранены; Gemini Nano 4 eligibility остаётся нерешённой без per-request model-generation attestation.

## Phase 7.2 — Final Demonstration Package

Состояние: **публичное V3-видео опубликовано; Devpost не отправлялся**.

- Public V3 demonstration: <https://youtu.be/Ad7XetDc9pg>.

- Новый production capture для PapaParse delimiter consistency (5.5.4 → 5.5.5) завершился настоящим `HYBRID-VERIFIED`: local `on_device` 29,597 ms, cloud `in_cloud` 1,469 ms, A/B/C/D = FAIL/FAIL/PASS/PASS, fingerprint match и patch resolution = true.
- Историческое acceptance 2026-11-28 сохранено отдельно: 7,313 ms / 1,247 ms. Метрики двух запусков не смешиваются.
- Подготовлены семь sanitized content-only PNG, final narration, shot list, subtitles, YouTube description и recording checklist в `submission/`.
- Production Capsule извлечена в чистый каталог; точные PapaParse 5.5.4/5.5.5 установлены; `npm test` завершился exit 0 с `Behavior reproduced and resolved by patched version.`
- Historical November 29 inspection found the 25-API allowlist and no Generative Language API. On December 1, the separately authorized production referrer restriction was applied and verified without changing that allowlist.
- Nano 4 eligibility остаётся нерешённой: правила требуют Gemini Nano 4, но `on_device` и наличие `gemma4_component` не являются per-request attestation.
- Код приложения и production Hosting не изменялись; benchmark повторно не запускался.

## Phase 7.1 — Gemma 4 acceptance and benchmark

Состояние: **production Hybrid подтверждён для delimiter adapter; model-generation attestation остаётся недоступным**.

- Chrome 158.0.8127.37: Gemma 4 flag включён; `gemma4_component` 2026.11.3.1140 и `nano_v3_gpu_component` 2025.8.8.1141 готовы; `prompt_api_gemma4` доступен; Device Capable=true, VRAM 7846 MiB, crash count 0/3.
- Firebase diagnostics: `on_device` 15 163 ms (первый текущий прогрев), затем 3 529 и 3 517 ms; `in_cloud` 1 158 ms; ответы `diagnostic ok`. Offline в этой сессии не проверялся.
- Formula Hybrid: три отклонения consistency gate (`unicode`, `tab`, `unicode`), cloud не запускался.
- Delimiter Hybrid: local `on_device` 7 313 ms; cloud `in_cloud` 1 247 ms; A/B/C/D = FAIL/FAIL/PASS/PASS; fingerprint и patch resolution=true; Capsule экспортирована.
- Custom quote Hybrid: local response отклонён (`tab`); cloud не запускался.
- Повтор frozen benchmark: pure Hybrid 5/8; Hybrid + отдельно маркированный fallback 8/8; Cloud-only 8/8; false positives 0; accepted local 5/11, rejected 6/11.
- Результаты сохранены отдельно в `docs/results/gemma4-enabled-2026-11-28/`; исторические Phase 3.3/3.4 artifacts не изменены.
- Изолированный `npm ci` прошёл; automated tests 21/21 PASS; production build PASS со всеми четырьмя HTML entry points.
- Firebase подтвердил только `on_device`; фактическое использование именно Gemma 4 не аттестовано, поэтому Gemini Nano 4 eligibility не заявляется подтверждённой.

## Phase 6 — Final Production Release

Состояние: **Firebase Hosting и публичный GitHub release опубликованы; production acceptance выполнен**.

- Live site: <https://reprorelay-buildhybridai-2026.web.app>; все четыре entry point возвращают HTTP 200, навигация и mobile layout проверены.
- Public source: <https://github.com/karatarassul4-max/reprorelay>; существующая Git history сохранена.
- Production App Check инициализирован с Enterprise provider; ранее раскрытый debug token удалён и повторный список debug tokens пуст. Enforcement не отключался.
- Реальные production diagnostics: `ONLY_ON_DEVICE` → `source=on_device`, 19 729 ms, `diagnostic ok`; `ONLY_IN_CLOUD` → `source=in_cloud`, 1 303 ms, `diagnostic ok`.
- Полный production Hybrid workflow не прошёл: две ограниченные local structured attempts отклонены consistency gate из-за неподдерживаемой категории `embedded-plus`; cloud payload не был одобрен и cloud planner не запускался.
- Отдельный deterministic fallback прошёл: A/B/C/D = FAIL/FAIL/PASS/PASS, `DETERMINISTIC-FALLBACK-VERIFIED`; Capsule export проверен в production UI. Этот результат не считается pure Hybrid success.
- Чистый `npm ci`, 21/21 тестов и production build прошли; credential scan дерева, истории, artifacts, screenshots и bundle не выявил приватных секретов.
- Добавлена лицензия Apache-2.0; `THIRD_PARTY_NOTICES.md` сохранён. Genuine production screenshots находятся в `docs/screenshots/`.

## Phase 4.1 — Frontend Redesign and Visual QA

Состояние: **премиальный frontend redesign реализован и визуально проверен на реальном локальном приложении**.

- Причина предыдущего визуального сбоя устранена: JSX class names, CSS selectors и shell теперь согласованы во всех четырёх entry points.
- Workspace перестроен в responsive engineering dashboard с guided deterministic demo, side-by-side fixture panes, live pipeline, provenance, explicit cloud approval, A/B/C/D matrix и Capsule state.
- Evaluation показывает фактическое сравнение 8/8, 8/8, 8/8, 8/8, Pure Hybrid 4/8 и Hybrid + fallback 8/8; неблагоприятный результат не скрыт.
- Diagnostics различает browser API presence и model availability, показывает Firebase/App Check/connectivity state и отделяет live session от historical manual evidence.
- How it works содержит непрерывную device/consent/cloud/device/export архитектурную цепочку и явную privacy boundary.
- Visual QA выполнен в Chrome через Playwright при 1440×900, 1920×1080 и mobile 390×844. После первого прохода исправлены architecture whitespace, compact metric wrapping и production App Check rendering.
- Скриншоты сохранены в `docs/screenshots/`. Deterministic demo честно помечен как `deterministic-fallback-verified`; AI activity не фабриковалась.

## Phase 6 — Pre-release audit (historical)

Состояние: **локальный pre-release аудит пройден; публичные действия и production acceptance ожидают явных разрешений**.

- Чистый `npm ci` выполнен в изолированном checkout; 21/21 тестов и production build прошли.
- Все четыре HTML entry point собраны; Evaluation и Diagnostics получили полную навигацию.
- Firebase Hosting default site подтверждён: `reprorelay-buildhybridai-2026`; deploy не выполнялся.
- GitHub CLI авторизован как `karatarassul4-max`; репозиторий `reprorelay` не существует и не создавался.
- Проверка текущего дерева, истории, benchmark artifacts и bundle не выявила приватных credentials или token values.
- Production App Check public site key подготовлен; enforcement не менялся. Статус старого Console debug token требует отдельной production-console проверки.
- Project LICENSE отсутствует; Apache-2.0 рекомендован, но не добавлен без разрешения. Third-party notices подготовлены.
- Browser/Computer Use после предыдущей отмены не возобновлялся. Screenshots и hosted acceptance не заявляются выполненными.

## Phase 4 — Competition-Grade Product Design

Состояние: **реализован новый product shell и визуальный язык; измеренная Phase 3.4 логика сохранена без переоценки результатов**.

- Добавлены фирменный знак, адаптивная тёмная дизайн-система, единая навигация Workspace / Evaluation / Diagnostics / How it works.
- Workspace показывает privacy boundary, реальные состояния pipeline, inference provenance, A/B/C/D oracle и содержимое Reproduction Capsule.
- Добавлены страницы объяснения архитектуры и judge quick start; evaluation остаётся честной: pure Hybrid 4/8, fallback маркируется отдельно.
- Firebase, App Check, Spark plan, frozen datasets и benchmark artifacts не изменялись. Deploy/publish не выполнялись.

## Phase 3.4 — Hybrid Reliability Optimization

Состояние: **cloud structured output стабилизирован; local Nano остаётся менее надёжным, чем deterministic approaches; дальнейшая оптимизация остановлена по timebox**.

- Phase 3.3 и commit `608c503` сохранены без изменения; новый run помечен как post-optimization на ранее наблюдавшемся dataset.
- Cloud response сокращён до 1–4 массивов enum operation IDs без generated IDs, targets и explanations. `maxOutputTokens` увеличен 500→768; сохраняются `finishReason`, token metadata и latency; разрешён максимум один retry только после invalid response.
- Фактический post-optimization cloud result: 12/12 executed calls завершились `STOP`, valid JSON с первой попытки; cloud invalid responses = 0, retries = 0. Cloud-only сохранил 8/8.
- Local result: 4/8 accepted (3 first-attempt, 1 corrected by retry), 4/8 unavailable after two attempts; 9 invalid local responses из 13 requests. Quote-boundary, ранее unresolved, теперь принят с первой попытки. Общая надёжность хуже Phase 3.3 (7/8 accepted).
- Pure Hybrid: 4/8. Hybrid + отдельно маркированный deterministic fallback: 8/8. Fallback не считается successful Hybrid inference.
- UI/runtime различают `hybrid-verified`, `deterministic-fallback-verified`, `inconclusive` и `failed`; cloud approval и App Check сохранены.
- Sanitized raw results: `docs/results/post-optimization-ai-evaluation-2026-11-27.csv`.
- Независимый дополнительный evaluation set не запускался: timebox использован на три диагностических local batches, а основная модель осталась менее надёжной детерминированных baseline.

## Phase 3.3 — Real Evaluation and Reliability

Состояние: **реальная пятисторонняя evaluation выполнена; Hybrid не показал преимущества на текущем held-out наборе**.

- Датасет заморожен до запуска AI. Исходный SHA-256: `BC0CEA0E922ECED1DCA2A51959F2973ECC8E7713EB6ECB49A9B4E8BE753A9684`.
- Независимая buggy/patched проверка выявила ошибку разметки `h-delimiter-distractors`: обе версии дают одинаковый failure. CSV не изменён; label исправлен positive→negative, effective SHA-256: `4A7BC32837DA64A0DAFDFA511ACA25A7CB5A182A95F237CFB611909911507ABA`.
- Валидных positives: 8; controls: 4. Naive, adapter-specific, generic и Cloud-only: `8/8`; Full Hybrid: `5/8`. False positives: `0` у всех подходов.
- Local reliability: 7/8 analyses приняты с первой попытки; 1/8 не принят за 2 попытки; 2 invalid local responses; corrected-by-retry: 0.
- Cloud-only: 8 запросов, 8 valid responses, `in_cloud`, 8/8 verified. Full Hybrid: 7 cloud requests; два ответа были обрезанным invalid JSON, один сценарий не дошёл до cloud из-за local consistency gate.
- Cold local initialization: 29065 ms; принятые warm generations: 5932–6384 ms в batch. Cloud generation: 1104–2863 ms для успешных Cloud-only вызовов.
- Добавлен `/evaluation.html`: реальные per-scenario данные, provenance, latency, attempts/executions, JSON/CSV export, approval и cancellation.
- Offline: ручной `ONLY_ON_DEVICE` pass 571 ms сохранён; детерминированный oracle не требует сети; offline reload не реализован; cloud теперь выдаёт явную ошибку при отсутствии сети.
- Billing/deploy/publish не выполнялись. Firebase/App Check/Spark configuration сохранены.

## Phase 3.2 — Real Hybrid Workflow Validation

Состояние: **завершено; базовый local/offline acceptance и один полный hybrid scenario подтверждены. Широкая evaluation выполнена в Phase 3.3 выше**.

- Ручное acceptance-свидетельство пользователя: Chrome component `nano_v3_gpu_component` version `2025.8.8.1141`; `LanguageModel.availability() = available`.
- Firebase SDK `ONLY_ON_DEVICE`: cold 27060 ms, warm 552 ms, offline warm 571 ms; во всех случаях `source=on_device`, response `diagnostic ok`. Это ручные наблюдения, не автоматические тесты.
- Реальный product workflow, formula regression: local structured analysis `on_device`, 6911 ms; cloud planner `in_cloud`, 1757 ms; synthetic candidate 12 bytes; A/B/C/D = FAIL/FAIL/PASS/PASS; fingerprint match и patch resolution = true.
- Первый product structured response (55219 ms) был schema-valid, но семантически неверно перечислил почти все features. Prompt усилен, добавлен deterministic consistency gate; повторный результат содержал только `formula-prefix` с confidence 1.
- Reproduction Capsule экспортирована и независимо проверена в чистой temp-директории: exact dependencies установлены, `npm test` завершился сообщением `Behavior reproduced and resolved by patched version.`
- Добавлен held-out pilot из 12 новых сценариев. После независимо подтверждённой коррекции ошибочного label: naive 8/8 positives, adapter-specific 8/8, generic 8/8; false positives 0; четыре controls.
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
