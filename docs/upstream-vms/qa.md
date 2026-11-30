> Upstream reference at `3fa101acfcae1b292bea5e927e359d6a90fe6b51`. Core-only consumer scope; Map references are upstream context, not installed or approved here. Relative links adapted to this repository. See [local constitution](../DESIGN_SYSTEM_CONSTITUTION.md) and [consumer QA](../CORE_QA.md).

# v1.1 release candidate QA

Core and Map have independent CI jobs. Both remain strict: no skipped failures or pixel tolerances. Core acceptance is independent of Map acceptance; full-kit stable release still requires both. Existing job IDs static/browser are retained for Core; map-static/map-browser report Map separately.

Core: python3 tests/check_foundations.py --core; node tests/basic.test.cjs; node tests/advanced.test.cjs; node tests/files.test.cjs; syntax check Core JS. Map: python3 tests/check_foundations.py (full repository); node tests/maps.test.cjs; syntax check Map JS.
Local browser setup: npm install --no-save --no-package-lock @playwright/test@1.51.1; npx playwright install chromium firefox webkit.
Core: npx playwright test tests/browser.spec.cjs --retries=0.
Map: npx playwright test tests/maps.browser.spec.cjs --retries=0; npx playwright test tests/maps.browser.spec.cjs --grep "SVG layer" --repeat-each=5 --retries=0.
Full suite: npx playwright test --retries=0. No assertion is removed. Map repeat job step runs even if the first map browser suite fails.

## Visual acceptance gate
Review actual screenshots from the exact candidate commit, both themes, desktop 1280 and mobile 390. Core: dashboard, foundations, picker, accordion, notification/context overlays. Map: workspace, selected object, fullscreen separately. Verify real font/icon delivery (not just link declarations), spacing, clipping, contrast, flat surfaces and focus. Separate HTML artifacts are published. Screenshots are not approved merely because CI passed.

Manual matrix: both themes, 320/360/375/390/428/600/768/1024/1280/1440/1920 widths, 200% zoom, keyboard-only, reduced motion, localized long strings, popup clipping, native dates, file preview fallback, focus restoration, actual iOS Safari and Android Chrome, screen reader. No approved screenshot baseline yet. WCAG 2.2 AA is a target, not certification. Core-only consumers may synchronize only a reviewed pinned Core snapshot after visual approval; Map is not implicitly approved. See [Map QA](https://github.com/eznzz/UMDS-kit/blob/3fa101acfcae1b292bea5e927e359d6a90fe6b51/docs/map-qa.md).
