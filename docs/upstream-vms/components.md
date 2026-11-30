> Upstream reference at `3fa101acfcae1b292bea5e927e359d6a90fe6b51`. Core-only consumer scope; Map references are upstream context, not installed or approved here. Relative links adapted to this repository. See [local constitution](../DESIGN_SYSTEM_CONSTITUTION.md) and [consumer QA](../CORE_QA.md).

# Component Standards — Universal Monitoring Design System Kit v1.1 RC

All interactive components must support visible keyboard focus, semantic HTML, and readable text in both themes. The demos are examples, not production-certified accessibility implementations.

## Buttons
- Variants: **Primary**, **Secondary**, **Ghost**. Use Primary for the main action; avoid competing primary buttons.
- Sizes: S **32px**, M **40px** (default), L **48px**.
- States: default, hover, active, focus-visible, disabled, loading.
- Loading actions must be temporarily unavailable for re-submission and show progress via text, not just a spinner.
- Prefer short verb-based action labels.

## Text Fields
- Variant: **Outlined**. Sizes: default **40px**; radius **6px**; font **14px**; horizontal padding **12px**.
- States: default, filled, focus, error, success, disabled, read-only, required.
- Always use a visible label. Connect help/error text with `aria-describedby`. Set `aria-invalid="true"` for invalid controls.
- Success is a demonstration of validated content; do not infer success merely from non-empty input.

## Select
- Use a native HTML `select` while options fit a simple list.
- States: default, selected, focus, disabled, error.
- Avoid placeholder options with indistinguishable styling when a real choice is required.
- Errors require visible explanatory text.

## Checkbox
- Use a native checkbox with an associated label.
- States: checked, unchecked, disabled, focus, and indeterminate (for mixed nested choices).
- Set the mixed state via `HTMLInputElement.indeterminate`; clicking resolves it to a binary value.

## Global rules
- Shared colors and input sizes: [`tokens/tokens.css`](../../tokens/tokens.css).
- Mouse and keyboard interactions should preserve semantic focus behavior.
- Validate contrast combinations and target sizes before claiming WCAG conformance.
- Check both light and dark modes and reduced-motion preferences.

## Remaining work
Component and browser smoke tests are implemented; coverage is not exhaustive. Touch targets, validation edge cases and screen-reader QA still require review.


## Data Table — v0.6
- Columns: selection, object name, identifier, status, last update.
- Supported: client-side search, status filter, ascending/descending sort, selection and pagination (four rows per page).
- Accessible table semantics: headers, caption, live result count, labeled checkboxes, selected sort direction.
- The horizontal scroll area is keyboard-focusable on narrow layouts.
- Empty filtered results display an explicit empty state.
- All records are fictional demonstration data, not a live monitoring feed.
- Selection persists when filters or pages change; select-all applies only to the current visible page.
- Out of scope: server-side fetching, bulk action execution, virtualization, persisted sorting and data export.


## Tabs — v0.6.3
- Use tabs for parallel views at the same level; not for a sequence of steps.
- Automatic activation, with Left/Right/Home/End navigation and visible keyboard focus.
- `role=tablist/tab/tabpanel` with associated controls and `aria-selected`.

## Modal Dialog — v0.6.3
- Native `<dialog>` using `showModal()`; browser manages modal focus, inert background and Escape close.
- Do not open a modal for information that fits directly into the page.
- The current confirmation is a demonstration: no backend actions.

## Toast — v0.6.3
- Success, error, info with semantic color and explanatory text.
- Accessible polite live region for noncritical messages; dismiss button and 7-second automatic timeout.
- Critical failures requiring immediate intervention should use an alert or inline message rather than a short-lived toast.

## Essential Components — v0.6.4
- Search & Filters: independent input, native select, reset button, live filter summary. This is a reusable UI demo; it does not alter the Data Table filters.
- Date Range: native date controls with mutually restricted date bounds. Date validation should also happen on form submission.
- Status Badge: semantic colored dots plus descriptive labels; demo object states reuse the Data Table tokens.
- Switch & Radio: labeled native inputs, keyboard operation and live state description.
- Alert & Inline Validation: persistent information/warning messages and a minimal code-length demonstration; validate again on the backend in real products.
- Tooltip: hover and keyboard focus support; use for supplementary explanation only.
- Skeleton & Empty State: loading placeholder and explicit no-results explanation.

More standalone patterns such as uploads, breadcrumbs and dedicated pagination will be addressed as v0.7 page needs are established. Data visualization components (Line, Bar, Donut, Area, KPI/Sparkline) are scheduled for v0.6.5.

## Data Visualization — v0.6.5
- **Line**: monthly trend; **Bar**: categorical comparison; **Donut**: part-to-whole; **Area**: accumulated/continuous trend; **KPI/Sparkline**: compact metric summary.
- Implemented with self-contained responsive SVG; no external chart library or network data feed.
- All charts derive colors from shared semantic CSS tokens at render time and redraw when the light/dark theme changes.
- Every chart has a descriptive accessible label; detailed chart values are provided as adjacent expandable HTML tables (sparkline uses a compact description).
- Donut categories also have a textual color legend; information is never conveyed by color alone.
- Demo data are fictional. No chart should be interpreted as real fleet or port operational statistics.
- Next QA: cross-browser rendering, screen-reader testing, threshold contrast, localization and integration with real data APIs.

## Planned expansion
See [Roadmap](ROADMAP.md) for the 17 approved additions. Use [Typography](typography.md) and the [Constitution](DESIGN_SYSTEM_CONSTITUTION.md) for new work. The approved expansion is implemented in the candidate; historical version labels below identify increments.

## Basic components — v0.7.0
Load tokens/tokens.css then components/basic.css; optionally load basic.js for interactive helpers (window.UMDSBasic). basic-demo.js is catalog-only. No backend or framework dependency.

- Breadcrumbs: labeled nav, ordered list, real links, aria-current=page on final item; wrap long labels. No invented links in production.
- Textarea: native textarea, visible label, optional maxlength/counter, readonly/disabled/error states; associate help/error via aria-describedby. textareaCounter(input, output) returns cleanup. Host validates content; counter uses native UTF-16 length matching maxlength.
- Tag / Chip: static span, toggle button with aria-pressed, removable span with a separately labeled button. toggleChip(button, callback) and removableChip(chip, button, {onRemove, fallback}) return cleanup. Supply a focusable fallback when the last chip is removed. Status Badge remains distinct from selectable tags.
- Progress Bar: native progress, labeled, value/max for determinate and no value for indeterminate. Host updates values and reports completion/error separately. Do not use as an input control.
- Pagination: labeled nav; UMDSBasic.pagination(container, {total,pageSize,page,labels,onChange}) returns update(page,total,pageSize) and page getter. 1-based pages, clamped boundaries, zero results, compact ellipsis, localized labels, native buttons and focus on current page after navigation. Caller supplies data fetching and announces new content. Standalone; existing Data Table paging remains unchanged until consolidation.

Verify Light/Dark, long labels, keyboard, touch and narrow viewports. Browser smoke coverage exists; full manual and AT QA remain pending.

## Advanced controls — v0.7.1 candidate
Load advanced.css and advanced.js after tokens and basic.css. UMDSAdvanced.picker takes options ({value,label,disabled}), mode auto/combo/multi, initial value, localized labels and onChange; use unique listbox IDs and labeled inputs. Autocomplete uses a magnifying-glass prefix and emits free text (including selected suggestion labels); Combobox uses an explicit chevron toggle to show all choices, emits option IDs, and clears unmatched text on leaving. MultiSelect uses removable chips. Arrow keys, Enter, Escape and outside dismissal are supported. UMDSAdvanced.menu(trigger,list,{onAction}) uses menuitem buttons and restores focus on action/Escape. Host owns destructive confirmation and async data. Popup collision, screen readers and touch require browser QA.

## Structural components — v0.7.2 candidate
Load structural.css and structural.js. Accordion uses native details/summary; UMDSStructural.accordion(root,{single}) defaults to multiple open panels; single:true remains an explicit host option. Stepper uses ordered list, aria-current=step and completed status, with go(index) and current getter; host controls validation and navigation. Tree View uses tree/treeitem/group semantics, roving tabindex, Up/Down/Home/End, Right/Left expansion, Enter/Space selection. Provide localized accessible names, unique values, and onSelect callback. Browser smoke coverage exists; full manual and AT QA remain pending.

## File components — v0.8.0 candidate
Load files.css and files.js. File Upload supports native selection, drag/drop, maximum byte/count and MIME/extension rules, removal and preview callbacks. UMDSFiles.upload(root, options) returns files getter and destroy. It does not upload files; host supplies server-side validation, transport, progress and security checks. File Preview accepts local File objects; UMDSFiles.preview(root).show(file) supports raster images, sandboxed browser PDF and bounded plain text, with download fallback. Object URLs are revoked on replacement/clear/destroy. No HTML or SVG execution. Test PDF and mobile browser support; client-side MIME and extension checks are not security boundaries.

## Interaction components — v0.8.1 candidate
Notification Center uses Font Awesome Free fa-bell; Context Menu uses fa-ellipsis-vertical, with accessible button names. Notification Center: UMDSInteraction.notifications(root,{items,labels,onChange,onOpen}), items carry id/title/message/time/read; update and destroy methods. Read state, mark all, accessible disclosure and Escape dismissal; host persists state. Context Menu: UMDSInteraction.contextMenu(target,trigger,list,{onAction}) reuses advanced menu keyboard support and supports right-click, Shift+F10 and visible button. Host supplies actions; destructive actions require confirmation. Viewport placement is bounded; test clipping, focus and touch in browsers.

## Error Page — v0.8.2 candidate
Load system.css. Use umds-error-page with a semantic heading, human-readable message, optional error code, and real recovery actions. 403, 404, 500 and 503 examples are catalog-only. Host supplies localized content, real HTTP status, retry logic and routing; never expose stack traces or secrets. No JS dependency for the reusable template.

## Shared patterns — v1.0 RC
The original Data Table now uses UMDSBasic.pagination; individual selection does not replace the focused checkbox. Density selector is live. Data Grid is the only catalog family for structured tabular data. Separate Key / Value, Grouped and Editable Table specimens are retired; existing umds-data-grid CSS and editableTable helper remain compatibility primitives, not separate normative components. Host owns validation and saving. Page Header composes breadcrumbs, title, description and actions. Confirmation uses a native dialog/form method=dialog, cancel autofocus, Promise<boolean> and focus restoration; the host executes destructive actions only on true. Dashboard shell retains existing classes and adds inert closed mobile sidebar. No domain format or backend behavior is added.

## Map Visualization
See [Map standard](https://github.com/eznzz/UMDS-kit/blob/3fa101acfcae1b292bea5e927e359d6a90fe6b51/docs/maps.md) and [interactive catalog](https://github.com/eznzz/UMDS-kit/blob/3fa101acfcae1b292bea5e927e359d6a90fe6b51/maps/index.html). The 23 map components and patterns reuse existing controls and data presentation. Engine-neutral mock catalog, no backend.

Combobox disclosure uses Font Awesome Free `fa-chevron-down` when closed and `fa-chevron-up` when open, synchronized with aria-expanded. Autocomplete uses `fa-magnifying-glass`.
