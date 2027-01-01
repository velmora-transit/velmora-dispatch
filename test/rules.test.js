'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { canDispatch } = require('../src/rules');

const route = { id: 'R101', minCapacity: 40 };

test('a ready bus with enough seats may be dispatched', () => {
  const bus = { id: 'B12', status: 'ready', capacity: 45, driverHoursToday: 3 };
  assert.deepEqual(canDispatch(bus, route), { allowed: true, reasons: [] });
});

test('a bus in maintenance is not dispatched', () => {
  const bus = { id: 'B07', status: 'maintenance', capacity: 45, driverHoursToday: 0 };
  assert.equal(canDispatch(bus, route).allowed, false);
});

test('a driver with nine hours today cannot be dispatched', () => {
  const bus = { id: 'B12', status: 'ready', capacity: 45, driverHoursToday: 9 };
  const result = canDispatch(bus, route);

  assert.equal(result.allowed, false);
  assert.match(result.reasons.join(' '), /9 hours/);
});

test('a driver with eight and a half hours today may be dispatched', () => {
  const bus = { id: 'B12', status: 'ready', capacity: 45, driverHoursToday: 8.5 };

  assert.equal(canDispatch(bus, route).allowed, true);
});
