# ReproRelay real bug dataset

Дата исследования: 2026-11-26. Все три адаптера исполняются в браузере и используют опубликованные npm-версии. PapaParse распространяется по MIT License.

## 1. `escapeFormulae:false` ошибочно включает escaping

- Источник/fix: https://github.com/mholt/PapaParse/issues/1025
- Buggy: `papaparse@5.4.1`; patched: `papaparse@5.5.0`.
- В 5.4.1 любое boolean-значение опции превращалось в RegExp, поэтому даже `false` экранировал значения, начинающиеся с `=`, `+`, `-`, `@`, tab или CR. В 5.5.0 RegExp устанавливается только при `true`.
- Privacy relevance: обычная замена формулоподобного значения на нейтральный текст уничтожает триггер.

## 2. Custom quoteChar не экранируется при unparse

- Issue: https://github.com/mholt/PapaParse/issues/1068
- Fix/тест: https://github.com/mholt/PapaParse/commit/a51bdc7
- Buggy: `5.5.3`; patched: `5.5.4`.
- Официальный тест: `[['a','x+y']]` с `quoteChar:'+'` должен сериализоваться как `a,+x++y+`.
- Privacy relevance: обычная замена значения на текст без `+` устраняет структурный триггер.

## 3. Автоопределение delimiter выбирает менее стабильный вариант

- Issue: https://github.com/mholt/PapaParse/issues/1077
- Fix/тест: https://github.com/mholt/PapaParse/commit/4eb7eaf
- Buggy: `5.5.4`; patched: `5.5.5`.
- Регрессия возникает для semicolon CSV с multiline quoted JSON: ложный delimiter может иметь больше среднее число полей, но нестабильную форму строк.
- Privacy relevance: flatten/redaction multiline JSON или явное указание delimiter уничтожает исходное поведение.

## Лицензия и provenance

- Repository: https://github.com/mholt/PapaParse
- License: https://github.com/mholt/PapaParse/blob/master/LICENSE (MIT).
- Release evidence: `CHANGELOG.md` фиксирует BOM/custom quote fixes в 5.5.4 и delimiter consistency fix в 5.5.5.

Фикстуры адаптированы из upstream regression tests. ReproRelay сравнивает наблюдаемое поведение опубликованных buggy и patched npm-версий; это подтверждает behavioral reproduction, но само по себе не является доказательством идентичного root cause.
