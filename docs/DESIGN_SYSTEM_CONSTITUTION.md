# Monitoring Project — UI Constitution / UMDS v1.1 RC

## Источник стандартов и приоритет

Канонический источник общих UI-стандартов — [Universal Monitoring Design System Kit](https://github.com/eznzz/UMDS-kit/blob/ea6a573fdb9eee6cf306370a18e395a3dcdb7fb2/README.md), зафиксированная ревизия `ea6a573fdb9eee6cf306370a18e395a3dcdb7fb2` (v1.1 RC; ручная приёмка не завершена). Monitoring Project является потребителем дизайн-системы и источником собственных продуктовых и архитектурных решений.

Нормативные документы зафиксированной ревизии: [Universal Monitoring Design System Kit Constitution](upstream-vms/DESIGN_SYSTEM_CONSTITUTION.md), [Foundations](upstream-vms/foundations.md), [Typography](upstream-vms/typography.md), [Components](upstream-vms/components.md), [Roadmap](upstream-vms/ROADMAP.md), [Integration](upstream-vms/integration.md), [QA](upstream-vms/qa.md). Локальные копии документации не являются отдельным стандартом. Обновлять их только при согласованном изменении upstream SHA.

[Локальные правила Monitoring Project](MONITORING_UI_RULES.md) сохраняют прежнюю конституцию, в том числе правила Platform/Tenant, лицензирования, UI-only и базовой оболочки. [Архитектура](PROJECT_ARCHITECTURE.md) и [решения](../architecture/DECISIONS.md) определяют продуктовую логику; общий UI регулируется Universal Monitoring Design System Kit. При конфликте UI-правил применяется утверждённый Universal Monitoring Design System Kit, при конфликте продуктовых требований требуется отдельное согласование.

## Обязательные правила разработки

- Inter, семантические типографические роли, общие токены, Light/Dark и единая геометрия; не вводить конкурирующие токены и локальные копии компонентов.
- Использовать утверждённые компоненты и нативную семантику. Новые общие UI-компоненты сначала согласовывать в upstream. Канонические `umds-*`, `--umds-*`, `UMDS*`, `umds-theme`; прежние `vms-*`, `--vms-*`, `VMS*`, `vms-theme` — совместимость существующих потребителей, не новый стандарт. Сохранять бренд Monitoring Project.
- Data Grid (существующий Data Table) — единственное нормативное семейство структурированных данных, включая key/value, grouped, editable и density. Горизонтальная прокрутка локальна; мобильные карточки не являются стандартом по умолчанию. Существующие карточки не удалять в рамках переноса документации; миграция требует отдельной проверки и PR.
- Сохранять корневой Dashboard, Sidebar/Topbar/Content и штатные обработчики, не создавать параллельную оболочку. Логин до авторизации не требует Sidebar.
- Компоненты получают данные, локализованные строки и обработчики от проекта. Не импортировать catalog.js и *-demo.js в продуктовые модули. Сохранять относительные пути GitHub Pages.
- Доступность: WCAG 2.2 AA как цель; обе темы, фокус, клавиатура, 44px touch targets где применимо, zoom/reflow, reduced motion, текст ошибок и статусов. Матрица: 320/360/375/390/428/600/768/1024/1280/1440/1920 px. Проверять реальные iOS Safari и Android Chrome, включая Date Range.
- Не менять действующие mock-сценарии, архитектуру доступа, лицензирование, доменные форматы или серверные контракты под видом UI-рефакторинга.

## Статус интеграции

UMDS v1.1 RC поставляется локальными файлами в `tokens/`, `components/`, корневых `style.css` и `script.js`. Файл [DESIGN_SYSTEM_VERSION.json](../DESIGN_SYSTEM_VERSION.json) фиксирует утверждённый SHA и контрольные суммы. Обновлять upstream первым, затем переносить согласованный snapshot отдельным PR с consumer QA. Не использовать Git Submodules, внешнюю загрузку VMS CSS/JS или runtime-зависимость от GitHub. Локальные адаптеры сохраняют бренд и специфичные сценарии. Предыдущий consumer main CI: 357/357 browser tests, 33/33 blobs; CI новой ревизии и ручная визуальная и device/AT приёмка не завершены. Сторонние шрифты и иконки пока подключаются по CDN; полная offline-работа не подтверждена. См. [план](VMS_ADOPTION.md).

## Flat UI, typography and scope
Постоянные поверхности без декоративных теней; временные overlays могут использовать общие popover/dialog shadows. Inter 400/500/600/700, Font Awesome Free 6.5.2, spacing 4/8/12/16/20/24/32/40/48/64, control 32/40/48, radius 6/8/12 для control/panel/card. Обе темы используют одну геометрию. [Текущая QA](CORE_QA.md).
