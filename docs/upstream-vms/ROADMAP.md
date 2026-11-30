> Upstream reference at `3fa101acfcae1b292bea5e927e359d6a90fe6b51`. Core-only consumer scope; Map references are upstream context, not installed or approved here. Relative links adapted to this repository. See [local constitution](../DESIGN_SYSTEM_CONSTITUTION.md) and [consumer QA](../CORE_QA.md).

# Universal Monitoring Design System Kit — roadmap

The approved expansion includes exactly 17 new components. No domain-specific data formats; Data Table remains the data presentation family. Versions below are planning labels, not released tags.

| Increment | Scope | Status |
| --- | --- | --- |
| 0.6.6–0.6.8 | Typography, shared foundations, constitution | Initial candidate; further token migration and QA pending |
| 0.7.0 | Breadcrumbs, Textarea, Tag / Chip, Progress Bar, Pagination | Implemented in candidate; browser smoke suite available |
| 0.7.1 | Dropdown Menu, Autocomplete, Combobox, MultiSelect | Candidate implemented; browser smoke suite available |
| 0.7.2 | Accordion, Stepper, Tree View | Candidate implemented; browser QA pending |
| 0.8.0 | File Upload, File Preview | Candidate implemented; browser QA pending |
| 0.8.1 | Notification Center, Context Menu | Candidate implemented; browser QA pending |
| 0.8.2 | Error Page | Candidate implemented; browser QA pending |
| 0.8.3 | Data Grid consolidation, Page Header, App Shell, Confirmation Dialog | Candidate implemented; browser QA pending |
| 0.9 | Browser/AT QA, regression tests, integration | Static and browser test suite in candidate; review results before release |
| 1.0 | Release candidate | Not stable; approval and QA required |

Reference sources: original VMS catalog; Monitoring Project constitution, mobile QA and confirmation pattern; VMS Custom typography/spacing/control-size experience. Consumer migration is a separate step after canonical review. Do not copy business logic or project-specific CSS wholesale.

## v1.1 candidate — Map Visualization
23 approved components and patterns in [map standard](https://github.com/eznzz/UMDS-kit/blob/3fa101acfcae1b292bea5e927e359d6a90fe6b51/docs/maps.md). Foundations, markers, controls, fullscreen, overlays, spatial visualization and layout specimens are in the candidate; optional Leaflet adapter contract included. Real engine integration, anchored popup placement, rich tooltip and heading behavior, visual/AT/mobile QA remain open. No stable release tag.

## v1.1 RC — Core acceptance
Independent Core static/browser gates and visual review before consumer adoption. Map continues independently; full-kit release remains RC.
