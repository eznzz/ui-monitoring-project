# Monitoring Project — instructions for contributors and AI agents

Before editing UI, read [local constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md), [pinned Universal Monitoring Design System Kit constitution](docs/upstream-vms/DESIGN_SYSTEM_CONSTITUTION.md), [foundations](docs/upstream-vms/foundations.md), [typography](docs/upstream-vms/typography.md), [components](docs/upstream-vms/components.md), [integration](docs/upstream-vms/integration.md), [QA](docs/upstream-vms/qa.md) and [project rules](docs/MONITORING_UI_RULES.md).

Read applicable architecture decisions in architecture/ and module documentation before changing product screens. Preserve frontend-only scope, access/licensing rules, existing mock data, relative GitHub Pages paths and existing shell. No production backend, API or authorization changes without explicit scope.

Use canonical Universal Monitoring Design System Kit standards for new UI; do not introduce duplicate components or hard-coded visual values. Do not assume upstream components are locally installed: check actual imports and implementation. Do not import catalog-only demos, overwrite mobile.css, remove existing mobile card behavior or replace shared adapters without a reviewed migration. Preserve native date control fixes. Document exceptions, affected modules, tests and limitations. Never claim upstream tests establish consumer compatibility or WCAG compliance.

Core pilot pinned upstream: 3fa101acfcae1b292bea5e927e359d6a90fe6b51. Map excluded; no release approval. See [adoption plan](docs/VMS_ADOPTION.md).

Sync approved upstream snapshots into local paths; verify DESIGN_SYSTEM_VERSION.json with tests/check_vms_snapshot.py. Keep consumer adapters separate; do not edit exact snapshot files locally without an upstream update. Catalog mobile table mode now follows canonical horizontal scrolling; existing product mobile cards remain until reviewed migration.
