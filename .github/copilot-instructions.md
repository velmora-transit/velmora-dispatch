# Velmora Dispatch - instructions for Copilot

This repository is a small route and arrival-time service for Velmora Transit Software. All data is synthetic.

- Language: JavaScript (CommonJS) on Node.js 22. No runtime dependencies. Do not add packages unless the issue asks for it.
- Tests use the built-in Node.js test runner (`node:test` and `node:assert/strict`). Run them with `npm test`.
- Source files are in `src/`, tests in `test/`, sample data in `data/routes.json`.
- Keep changes small and inside the scope named in the issue. If the issue lists files, change only those files and their tests.
- Every new function needs at least one test.
- Times are ISO 8601 strings in UTC.
- Write plain English in comments and pull request descriptions.
