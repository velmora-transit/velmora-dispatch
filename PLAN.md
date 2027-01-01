# Refactor timing module

- [x] Step 1: Add DEFAULT_DWELL_MINUTES = 1 in src/timing.js and use it for both default parameters.
- [x] Step 2: Move addMinutes to src/time-utils.js and import/export it from src/timing.js.
- [x] Step 3: Move the two addMinutes tests to test/time-utils.test.js.
- [x] Step 4: Make totalTripMinutes use estimateArrivals and the last arrival minus departure.
- [ ] Step 5: Update the README table and add the 1.1.0 changelog entry.
