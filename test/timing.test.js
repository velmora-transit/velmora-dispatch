'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { addMinutes, estimateArrivals, totalTripMinutes } = require('../src/timing');
const routes = require('../data/routes.json');

const harborLoop = routes.find((route) => route.id === 'R101');

test('addMinutes adds whole minutes in UTC', () => {
  assert.equal(addMinutes('2027-01-11T07:00:00.000Z', 15), '2027-01-11T07:15:00.000Z');
});

test('addMinutes rejects an invalid time', () => {
  assert.throws(() => addMinutes('not a time', 5), /Invalid time/);
});

test('estimateArrivals gives one arrival per stop, first stop at departure', () => {
  const arrivals = estimateArrivals(harborLoop, '2027-01-11T07:00:00.000Z');
  assert.equal(arrivals.length, 4);
  assert.equal(arrivals[0].arrival, '2027-01-11T07:00:00.000Z');
  assert.equal(arrivals[1].arrival, '2027-01-11T07:07:00.000Z');
});

test('totalTripMinutes includes dwell time at each later stop', () => {
  assert.equal(totalTripMinutes(harborLoop), 22);
});
