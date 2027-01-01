'use strict';

const test = require('node:test');
const { describe, it } = test;
const assert = require('node:assert/strict');
const { estimateArrivals, totalTripMinutes } = require('../src/timing');
const routes = require('../data/routes.json');

const harborLoop = routes.find((route) => route.id === 'R101');

test('estimateArrivals gives one arrival per stop, first stop at departure', () => {
  const arrivals = estimateArrivals(harborLoop, '2027-01-11T07:00:00.000Z');
  assert.equal(arrivals.length, 4);
  assert.equal(arrivals[0].arrival, '2027-01-11T07:00:00.000Z');
  assert.equal(arrivals[1].arrival, '2027-01-11T07:07:00.000Z');
});

test('estimateArrivals defaults to zero delay', () => {
  const arrivals = estimateArrivals(harborLoop, '2027-01-11T07:00:00.000Z');
  assert.deepEqual(
    arrivals.map((arrival) => arrival.arrival),
    [
      '2027-01-11T07:00:00.000Z',
      '2027-01-11T07:07:00.000Z',
      '2027-01-11T07:17:00.000Z',
      '2027-01-11T07:22:00.000Z',
    ],
  );
});

test('estimateArrivals applies delay to every stop', () => {
  const arrivals = estimateArrivals(harborLoop, '2027-01-11T07:00:00.000Z', 1, 12);
  assert.deepEqual(
    arrivals.map((arrival) => arrival.arrival),
    [
      '2027-01-11T07:12:00.000Z',
      '2027-01-11T07:19:00.000Z',
      '2027-01-11T07:29:00.000Z',
      '2027-01-11T07:34:00.000Z',
    ],
  );
});

test('estimateArrivals rejects negative delay', () => {
  assert.throws(
    () => estimateArrivals(harborLoop, '2027-01-11T07:00:00.000Z', 1, -1),
    /delayMinutes must be 0 or more/,
  );
});

test('estimateArrivals rejects non-number delay', () => {
  assert.throws(
    () => estimateArrivals(harborLoop, '2027-01-11T07:00:00.000Z', 1, '12'),
    /delayMinutes must be 0 or more/,
  );
});

describe('totalTripMinutes', () => {
  const cases = [
    { routeId: 'R101', expectedMinutes: 22 },
    { routeId: 'R205', expectedMinutes: 20 },
    { routeId: 'R310', expectedMinutes: 33 },
  ];

  for (const { routeId, expectedMinutes } of cases) {
    it(`includes dwell time at each later stop for ${routeId}`, () => {
      const route = routes.find((candidate) => candidate.id === routeId);
      assert.equal(totalTripMinutes(route), expectedMinutes);
    });
  }
});
