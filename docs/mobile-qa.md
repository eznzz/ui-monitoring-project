# Monitoring Project — Mobile UI Audit

Проверка исходной реализации по HTML/CSS/JS и добавленный адаптивный слой `mobile.css`.

**Статус на 2026-11-30:** main CI 78/78; каталог проверен на 11 ширинах, продуктовые маршруты — smoke при 390 px в обеих настройках темы. Скриншоты создавались в тестах, но ручная визуальная приёмка не выполнена. Полноценные тесты в реальных мобильных браузерах, проверка скриншотов и assistive technology **пока не проводились**, поэтому это не сертификат бездефектной адаптивности.

| Компонент | Обнаруженный риск | Исправление / текущее поведение |
| --- | --- | --- |
| Dashboard sidebar | Панель шириной 260px на мобильном экране | Уже существующий off-canvas до 900px; дополнено контролем прокрутки |
| Dashboard topbar / user menu | Недостаток места при 320–360px | Более компактные заголовок, кнопки, выпадающее меню |
| Dashboard карточки / формы | Мелкие отступы / переполнение | Адаптивные отступы и max-width |
| Catalog header / theme switch | Название и действия не помещаются | Скрытие второстепенного имени бренда, компактный переключатель |
| Catalog navigation | Много разделов и горизонтальное переполнение | Горизонтальная прокрутка меню, несклеиваемые пункты |
| Foundations / swatches | Четыре колонки на узких экранах | 2 колонки, уменьшение минимальной ширины |
| Buttons | Длинные тексты, малые touch-targets | Перенос подписей; на touch-устройствах мин. 44px |
| Text Fields | Непомещающиеся формы | Одна колонка на мобильных; контроли в пределах контейнера |
| Select | Переполнение контейнера | Ограничение max-width, адаптивная сетка |
| Checkbox | Мелкая область для нажатия | Строка не меньше 44px на touch |
| Data Table | Широкие столбцы на телефоне | Горизонтально прокручиваемый контейнер без потери столбцов |
| Search & Filters | Две колонки при узком экране | Полная ширина и вертикальное расположение |
| Sort / selection | Узкие ячейки | Таблица сохраняет min-width и скроллируется |
| Pagination | Кнопки и счётчик не помещаются | Вертикальное размещение футера, гибкий ряд кнопок |
| Tabs | Все вкладки могут не помещаться | Горизонтальная прокрутка с доступным фокусом |
| Modal Dialog | Длинное содержимое/низкий viewport | Max-height относительно `dvh`, внутренняя прокрутка |
| Toast | Выход за правую границу | Ширина ограничена viewport и отступами |
| Date Picker / Range | Пара полей не помещается | Адаптивная grid-form |
| Badge & Status | Длинные подписи | Перенос внутри доступной ширины, wrap контейнеров |
| Switch / Radio Group | Недостаточная высота области | Увеличенный touch-target, сохранены нативные inputs |
| Alert / Inline Validation | Длинное сообщение | Перенос текста, ширина ограничена контейнером |
| Tooltip | Может выходить за края экрана | **Требует последующего браузерного теста**; CSS не гарантирует управление позиционированием всплывающего слоя |
| Skeleton / Empty State | Фиксированные размеры | Контроль max-width и перенос |
| Charts: Line, Bar, Donut, Area | Графики не помещаются | Одноколоночная сетка, SVG масштабируется по ширине |
| KPI / Sparkline | Превышение размеров карточки | Ограничение ширины SVG и адаптивная сетка |

## Матрица ручного тестирования

Проверить страницы `/index.html` и `/components/index.html` в светлой и тёмной темах при ширинах **320, 360, 375, 390, 428, 600, 768, 1024, 1280, 1440, 1920px**.

Минимальные сценарии:
1. Открыть закрыть sidebar, dropdown и переключить тему.
2. Проверить все состояния Buttons, Inputs, Select и Checkbox.
3. В Data Table выполнить поиск, сортировку, фильтрацию, выбор, перелистывание.
4. В Tabs проверить click и стрелки с клавиатуры.
5. Открыть Modal и закрыть Escape / Отмена.
6. Показать success/error/info Toast и закрыть вручную.
7. Проверить Date Range, Switch/Radio и inline validation.
8. Проверить все типы графиков и разворачивание таблиц данных.
9. Проверить горизонтальное движение вкладок и таблицы без горизонтальной прокрутки **всей** страницы.
10. Повторить с увеличенным текстом и Reduced Motion.

## Открытые задачи

- Браузерная визуальная регрессия в реальных viewport.
- Позиционирование Tooltip вблизи границ экрана.
- Сравнение тап-зон и контраста отдельных состояний с WCAG 2.2.
- Подтверждение работы mobile Safari, Chrome Android и экранной клавиатуры.

## История: исправление Date Range и режим карточек (2026-10-12)

Исторический режим карточек ниже не является текущим стандартом каталога. После PR #21 каталог использует горизонтальную прокрутку Data Grid; существующие продуктовые адаптеры сохраняются.

- Для нативных `input[type=date]` задаём `min-width:0`, `max-width:100%` и `box-sizing:border-box`; для сетки `.grid-form` на небольших экранах принудительно используем `minmax(0,1fr)`. Это устраняет типичный intrinsic-size overflow мобильных date-input.
- Data Table остаётся семантической таблицей на desktop и tablet; на экранах **до 600px** строки превращаются в карточки. Названия полей добавляются через `data-label`, формируются существующим рендерером таблицы.
- Поиск, фильтры, выбор отдельных записей и пагинация сохраняются. Для мобильного режима добавлен отдельный select сортировки, поскольку табличные заголовки в карточном режиме скрыты.
- Переключение вида на мобильных выполнено через CSS media query; отдельный источник данных для карточек не используется.
- **Нужна браузерная проверка** iOS Safari и Android Chrome, особенно native Date Picker, 320px ширины и озвучивания карточного представления экранными дикторами.

## Уточнение для iOS Date Range и радиуса карточек

- Карточки Data Table теперь используют общий `--vms-input-radius` (6px) вместо собственного скругления 12px.
- Date Range получил собственные классы `date-range-panel` / `date-range-grid`; на мобильных применяется вертикальный flex вместо CSS Grid, чтобы избежать intrinsic/min-content переполнения нативного date-input в WebKit.
- Нативный `input[type=date]` дополнительно ограничен `inline-size:100%`, `min-inline-size:0`, `box-sizing:border-box`; внутренний wrapper предотвращает визуальный выход за границу, а шрифт 16px исключает автоматический zoom iOS при фокусе.
- Следует повторно проверить Safari iOS на 320–390px и интерактивность системного календаря: статическая проверка CSS не подтверждает полное поведение на устройстве.

## Date Range — structural fix after iPhone screenshot (2026-10-12)

The iPhone screenshot showed both native date controls extending beyond the white panel's right edge. Repeated CSS-only width overrides on the native input were insufficient.

**Resolution:** each `input[type=date]` is now positioned inside an explicit `.date-input-frame`. The frame owns the visible border, border radius and width; the native input uses `position:absolute; inset:0; width:100%`, preventing WebKit's intrinsic date-control width from affecting layout. Previous conflicting Date Range overrides were replaced by one scoped block in `mobile.css`.

**Local verification:** in Chromium with the relevant page and layout rules, geometry assertions passed at 320, 360, 375, 390, 428, 600, 760, 768 and 1024 CSS pixels; the two input frames remained within panel content bounds and a date value was accepted. This is not a physical-iPhone/Safari confirmation; retest on the device that produced the screenshot.

## Текущая матрица
См. [CORE_QA.md](CORE_QA.md): автоматические и ручные проверки разделены; карта отсутствует. Расширенные сценарии продуктовых экранов и физические устройства пока не приняты.
