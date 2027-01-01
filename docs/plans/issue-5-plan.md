## Plan for the issue
### Understanding
Dispatchers should be able to request a timetable shifted later than its planned departure, while existing calls continue to behave as if the delay were zero. The CLI should accept an optional delay in minutes and pass it through to arrival estimation.

### Steps
1. `src/timing.js`: Add an optional `delayMinutes` parameter after `dwellMinutes`, defaulting to `0`. Reject delays that are negative or not numbers with the required error, and shift every arrival—including the first stop—by the delay.
2. `src/index.js`: Accept an optional delay as the third positional argument after the route ID and departure time, and pass it to `estimateArrivals` via `printTimetable` while preserving current defaults.
3. `test/timing.test.js`: Add independent tests for default zero delay, a 12-minute delay shifting every stop, and negative or non-number delays throwing the required error.

### Tests
- Verify `estimateArrivals` without a delay retains the existing arrival times.
- Verify a 12-minute delay shifts every stop, including the first, by 12 minutes.
- Verify negative and non-number delays throw an error containing `delayMinutes must be 0 or more`.
- Run `npm test` to confirm the full test suite passes.

### Risks and questions
The CLI receives arguments as strings, so it must convert the optional delay to a number before calling the estimator. Non-finite numeric values should also be rejected to ensure a delay is a valid number of minutes.

### Out of scope
Do not change the route validator, dispatch rules, or sample data.

