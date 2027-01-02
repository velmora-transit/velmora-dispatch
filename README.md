# velmora-dispatch

Route and arrival-time service for **Velmora Transit Software**, a fictional bus-dispatch software maker. This repository is a training sample: all routes, stops and buses are synthetic.

## What is inside

| Path | Purpose |
| --- | --- |
| `src/timing.js` | Arrival-time estimates for each stop on a route |
| `src/time-utils.js` | Shared time conversion helpers |
| `src/validator.js` | Route validator (id format, stops, travel minutes) |
| `src/rules.js` | Dispatch rules (bus status, seats, driver hours) |
| `src/format.js` | Shared formatting helpers |
| `data/routes.json` | Three sample routes |
| `test/` | Unit tests (Node.js built-in test runner) |
| `.github/workflows/ci.yml` | Runs the tests on every push to main and every pull request |
| `.github/workflows/deploy.yml` | Simulated deploy to a `production` environment |

## Run it

```
npm test
npm start
```

Requires Node.js 22 or later. There are no dependencies to install.

Releases wait for the production approval. This is on purpose.
