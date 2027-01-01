# Agent runs: before and after

One change per rerun. Classify each failure before you fix it.

| Run | Issue | What failed | Where it showed | Class (environment, context, tool access, model, task) | One change made | Rerun result | AI Credits |
| --- | --- | --- | --- | --- | --- | --- | ---: |
| 1 | #21 | `npm ci` stopped: no lock file | Actions log, step "Install project dependencies" | environment | added package-lock.json | see 1b | 0 |
| 1b (rerun) | #21 | nothing | all steps green | | the lock file only | pull request merged, 28 tests | 0.30 |
| 2 | #23 | tests passed, but the agent read an old Jest rule and did not report it | session export, tests.instructions.md | context | restored the node:test rule | see 2b | 0.29 |
| 2b (rerun) | #23 | nothing | npm test, 30 tests | | the instruction file only | pull request merged | 0.25 |
