# Monitoring Project — UMDS acceptance record

Date: 2026-11-30. UMDS v1.1 RC, installed as `1.1-rc` in DESIGN_SYSTEM_VERSION.json; source `ea6a573fdb9eee6cf306370a18e395a3dcdb7fb2`. Upstream CI passed ([run 46482697729](https://github.com/eznzz/UMDS-kit/actions/runs/46482697729)). Previous consumer main baseline passed 357/357 browser tests and 33/33 pinned blobs ([run 46432846867](https://github.com/eznzz/ui-monitoring-project/actions/runs/46432846867)); new snapshot CI and manual visual/device acceptance remain pending.

## Evidence
- Previous [consumer main CI](https://github.com/eznzz/ui-monitoring-project/actions/runs/46432846867): static and browser jobs passed; 33 pinned blobs verified, 357 browser tests passed across Chromium, Firefox and WebKit (expanded suite from merged PR #23).
- Current upstream [CI](https://github.com/eznzz/UMDS-kit/actions/runs/46482697729) passed. All 33 exact consumer code/test blobs match the new upstream tree. Existing product tests, adapted catalog pages, native date frames, branding and local mobile adapters retained.
- Candidate synchronization updates the version manifest and normative documentation; no product behavior changes. New CI must confirm the manifest and regression suite.
- Historical [PR #21](https://github.com/eznzz/ui-monitoring-project/pull/21) and [CI](https://github.com/eznzz/ui-monitoring-project/actions/runs/46430295727): 78 browser tests and 34 pinned blobs before expanded QA.

## Open acceptance
Review actual screenshots at 390 and 1280 in both themes; verify typography, icons, contrast, clipping, flat surfaces and focus. Physical iOS Safari and Android Chrome, native dates, keyboard/touch, 200% zoom, reduced motion and screen readers remain open. WCAG 2.2 AA is a target, not certification. Automated smoke and mock flow coverage does not establish production readiness.

## Scope
UMDS-kit is canonical; local adapters, permissions, licensing, mock logic, architecture and branding remain consumer-owned. No runtime upstream dependency. Third-party fonts/icons still use CDN. No stable release claim.
