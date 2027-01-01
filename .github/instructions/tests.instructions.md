---
applyTo: "test/**/*.test.js"
---

# Test conventions for velmora-dispatch

- Use `const test = require('node:test');` and `const assert = require('node:assert/strict');`.
- Do not use Jest, Mocha or any other test library.
- Load sample routes from `data/routes.json`; do not copy route data into the test file.
- Each test file starts with `'use strict';`.
- Put edge cases (empty input, wrong types, boundary values) in their own tests.
- Keep every test independent: no shared mutable state between tests.
