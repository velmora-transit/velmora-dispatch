---
applyTo: "test/**/*.test.js"
---

# Test conventions for velmora-dispatch

- Tests use Jest. Start each file with `const { describe, it, expect } = require('@jest/globals');`.
- Run a single file with `npx jest test/FILE.test.js`.
- Load sample routes from `data/routes.json`; do not copy route data into the test file.
- Each test file starts with `'use strict';`.
- Put edge cases (empty input, wrong types, boundary values) in their own tests.
- Keep every test independent: no shared mutable state between tests.
