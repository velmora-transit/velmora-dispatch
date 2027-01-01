# Agent cost log

One row per agent run. Read the AI Credits from `/usage` in the Copilot CLI, or from the summary at the end of a `copilot -p` run.

| Date | Task | Surface (CLI local, CLI in Actions, VS Code agent mode) | Agent | Model | AI Credits used | Notes |
| --- | --- | --- | --- | --- | ---: | --- |
| 2027-01-01 | Add route summary | CLI local | default | Auto (Copilot Fusion) | 0.52 | Issue #1, under a minute |
| 2027-01-01 | Validator edge-case tests | CLI local | default | Auto (Copilot Fusion) | 0.35 | Issue #3, run A, not merged |
| 2027-01-01 | Validator edge-case tests | CLI local | test-writer | Auto (Copilot Fusion) | 0.31 | Issue #3, run B, merged |
| 2027-01-01 | Plan for delayed departures | CLI local | planner | Auto (Copilot Fusion) | not shown | Issue #5, silent run (-s) |
| 2027-01-01 | Delayed departures | CLI local | default | Auto (Copilot Fusion) | 0.77 | Issue #5, after approval |
| 2027-01-01 | Stop count helper | CLI in Actions | default | Auto (Copilot Fusion) | 0.31 | Issue #8, run 1, could not read its task |
| 2027-01-01 | Stop count helper | CLI in Actions | default | Auto (Copilot Fusion) | 0.27 | Issue #8, run 2, merged |
| 2027-01-02 | Closed stop warnings | CLI local | default | Auto (Copilot Fusion) | 0.78 | Issue #11, two MCP tools allowed |
| 2027-01-02 | Denied MCP tool test | CLI local | default | Auto (Copilot Fusion) | 0.19 | No change, tool refused |
| 2027-01-02 | Timing refactor, session 1 | CLI local | default | Auto (Copilot Fusion) | 0.76 | Issue #13, stopped after step 2 |
| 2027-01-02 | Timing refactor, session 2 | CLI local | default | Auto (Copilot Fusion) | 0.82 | Resumed from PROGRESS.md |
| 2027-01-02 | Drift check | CLI local | default | Auto (Copilot Fusion) | 0.69 | Reverted src/rules.js |
| 2027-01-02 | 30-stop limit | CLI local | default | Auto (Copilot Fusion) | 0.38 | Issue #15, score 6 of 6, merged |
| 2027-01-02 | Rush-hour factor | CLI local | default | Auto (Copilot Fusion) | 0.59 | Issue #16, score 4 of 6, closed |
| 2027-01-02 | Stop names helper | CLI in Actions | default | Auto (Copilot Fusion) | 0.30 | Issue #21, run 1b, merged |
| 2027-01-02 | Driver hours tests | CLI local | test-writer | Auto (Copilot Fusion) | 0.29 | Issue #23, run 2, old test rule |
| 2027-01-02 | Driver hours tests | CLI local | test-writer | Auto (Copilot Fusion) | 0.25 | Issue #23, run 2b, merged |
| 2027-01-02 | Midnight and noon tests | CLI local | test-writer | Auto (Copilot Fusion) | 0.26 | Issue #25, version 1, merged |
| 2027-01-02 | Trip minutes tests | CLI local | test-writer-v2 | Auto (Copilot Fusion) | 0.31 | Issue #26, version 2, merged |
| 2027-01-02 | Occupancy check | CLI local | default | Auto (Copilot Fusion) | 0.51 | Issue #32, in parallel, merged |
| 2027-01-02 | Arrival with delay | CLI local | default | Auto (Copilot Fusion) | 0.26 | Issue #33, in parallel, merged |
| 2027-01-02 | Occupancy text | CLI local | default | Auto (Copilot Fusion) | 0.30 | Issue #34, in parallel, conflict solved by hand |
