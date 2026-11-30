> Upstream reference at `ea6a573fdb9eee6cf306370a18e395a3dcdb7fb2` (UMDS v1.1 RC). Relative asset links adapted to the local repository. See [local constitution](../DESIGN_SYSTEM_CONSTITUTION.md) and [consumer QA](../CORE_QA.md).

# v1.1 release candidate QA

The static and browser CI jobs remain strict. Manual visual and accessibility approval is required before stable release.

Core: python3 tests/check_foundations.py; node tests/basic.test.cjs; node tests/advanced.test.cjs; node tests/files.test.cjs; syntax check Core JS.
Local browser setup: npm install --no-save --no-package-lock @playwright/test@1.51.1; npx playwright install chromium firefox webkit.
Core: npx playwright test tests/browser.spec.cjs --retries=0.
Full suite: npx playwright test --retries=0. All Core assertions are retained.

## Visual acceptance gate
Review actual screenshots from the exact candidate commit, both themes, desktop 1280 and mobile 390. Core: dashboard, foundations, picker, accordion, notification/context overlays. Verify real font/icon delivery (not just link declarations), spacing, clipping, contrast, flat surfaces and focus. HTML artifacts are published. Screenshots are not approved merely because CI passed.

Manual matrix: both themes, 320/360/375/390/428/600/768/1024/1280/1440/1920 widths, 200% zoom, keyboard-only, reduced motion, localized long strings, popup clipping, native dates, file preview fallback, focus restoration, actual iOS Safari and Android Chrome, screen reader. No approved screenshot baseline yet. WCAG 2.2 AA is a target, not certification. Consumers may synchronize only a reviewed pinned snapshot after visual approval.
