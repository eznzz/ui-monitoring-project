# Monitoring Project Design System

**UI standard:** [UMDS v1.1 RC](docs/DESIGN_SYSTEM_CONSTITUTION.md). UMDS v1.1 RC, installed as `1.1-rc` in DESIGN_SYSTEM_VERSION.json; source `ea6a573fdb9eee6cf306370a18e395a3dcdb7fb2`. Upstream CI passed ([run 46482697729](https://github.com/eznzz/UMDS-kit/actions/runs/46482697729)). Previous consumer main baseline passed 357/357 browser tests and 33/33 pinned blobs ([run 46432846867](https://github.com/eznzz/ui-monitoring-project/actions/runs/46432846867)); new snapshot CI and manual visual/device acceptance remain pending. See [adoption](docs/VMS_ADOPTION.md) and [QA status](docs/CORE_QA.md).

A lightweight, framework-free dashboard template and a growing design system for enterprise interfaces.

## Preview

The live demo can be deployed with GitHub Pages from the repository root (`main` / `/`).

## Component catalog

[Open interactive component catalog](components/index.html) — Buttons, Text Fields, Select, Checkbox, light/dark preview and usage guidelines.

When GitHub Pages is enabled, visit `/components/` on the published site.

## Included

- Responsive sidebar and topbar
- Profile dropdown and persisted light/dark theme
- Primary action button and outlined text input
- Foundations and component documentation

## Shared palette (retained from v0.4)

| Token | Light | Dark |
| --- | --- | --- |
| Primary | `#24518F` | `#81B4F1` |
| Primary hover | `#1B4074` | `#A4CAFA` |
| Input background | `#FFFFFF` | `#111827` |
| Input border | `#CBD5E1` | `#4B5563` |
| Input focus | `#24518F` | `#81B4F1` |

Outlined input: 40px minimum height, 6px radius, 14px text. See the current component catalog for supported states and variants.

## Data Visualization (v0.6.5)

Responsive Line, Bar, Donut, Area and KPI/Sparkline examples are now included in the [catalog](components/index.html#charts). The charts use standalone SVG, shared light/dark tokens and accompanying accessible data summaries; all values are demo data.

## Essential Components (v0.6.4)

Search/Filters, Date Range, Status Badge, Switch/Radio, Alert/Validation, Tooltip, Skeleton and Empty State are documented in [Component Catalog](components/index.html). Charts and standalone components are already installed.

## Advanced Components (v0.6)

Interactive Data Table, Tabs, Modal Dialog and Toast notifications; the table provides search, sorting, status filtering, row selection and pagination in the [catalog](components/index.html). Demo data only. See [component documentation](docs/components.md).

## Component standards (v0.5)

Documented variants, sizes and states for Button, Text Field, Select and Checkbox, including loading, success, error and mixed checkbox states. See [Component standards](docs/components.md).

## Shared token architecture

Both the Dashboard and the component catalog import [`tokens/tokens.css`](tokens/tokens.css) as the current local runtime source for light/dark colors, focus, and input dimensions. Component-specific CSS remains separate. See [Foundations](docs/foundations.md) for the currently installed token table.

## Run locally

Open `index.html` in a browser. Fonts and Font Awesome icons load from third-party CDNs when online.

## Documentation

- [Foundations](docs/foundations.md)
- [Components](docs/components.md)

## Текущее проектирование frontend-архитектуры

Новая работа по архитектуре **ведётся отдельно от дизайн-системы и демонстрационных экранов**: [`architecture/`](architecture/README.md).

- [Согласованные правила Platform/Tenant и границы frontend](architecture/DECISIONS.md).
- [Единый Login, маршрутизация, роли и черновик API-взаимодействия](architecture/AUTH_AND_ROUTING.md).

**UI-прототип в `modules/` временно зафиксирован.** Мы не перестраиваем существующую mock-логику и не интегрируемся с БД до согласования API-контрактов с другим отделом. Дизайн-система в корневых файлах и `docs/` остаётся независимой.

## Project status

Early work in progress. This is a UI demo, not a production-ready component library or completed accessibility audit.

## License

MIT — see [LICENSE](LICENSE).

## Monitoring Project — единый UI стандарт

Проект официально использует название **Monitoring Project**. Правила разработки закреплены в [UI Constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md). Обязательная поддержка Light/Dark, единых компонентов и мобильных экранов. Адаптивные корректировки объединены в [mobile.css](mobile.css), а предварительный обзор каждого семейства компонентов — в [Mobile UI Audit](docs/mobile-qa.md).

Канонические идентификаторы — `umds-*`, `--umds-*`, `UMDS*`. Прежние VMS-идентификаторы сохранены только для совместимости.

## Архитектура модулей

[PROJECT_ARCHITECTURE.md](docs/PROJECT_ARCHITECTURE.md) — планируемая структура независимых UI-модулей (`modules/`), общих шаблонов (`shared/`), отдельной визуализации данных (`data-visualization/`) и список компонентов, необходимых перед масштабированием. Пока это архитектурное решение: структура будет создаваться по мере реализации, действующее демо не перемещено.

## Начальные экраны Monitoring Project

[Открыть интерфейс входа](modules/) · [Platform Admin (platform_db)](modules/platform/index.html) · [Company Admin (tenant_db_000001)](modules/tenant/index.html).

Все новые экраны расположены отдельно в каталоге [`modules/`](modules/README.md); каталог и Dashboard используют обновлённый Core; продуктовая mock-логика сохранена. В Platform Admin при создании компании выбирается **тип объектов** из централизованного mock-справочника (пока только Vessels). В Company Admin создаются пользователи с ролями **office / vessel**, а карточка судна заполняется в [отдельном редакторе Ship Particulars](modules/tenant/vessel.html), основанном на загруженном двухстраничном документе. **Все девять полноценных модулей оплачиваются отдельно и включаются исключительно через интерфейс платформы**. Это статический UI-прототип на mock-данных, не настоящая авторизация или обработка платежей.

## Embedded UMDS distribution
UMDS v1.1 RC is vendored locally (tokens, components, dashboard shell CSS/JS). [Version manifest](DESIGN_SYSTEM_VERSION.json) records the upstream commit and exact files. No runtime dependency on the upstream repository; third-party fonts/icons still use CDN. Consumer module behavior is retained. See [adoption plan](docs/VMS_ADOPTION.md).
