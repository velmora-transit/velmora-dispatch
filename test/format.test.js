'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const routes = require('../data/routes.json');
const { formatTime, formatArrivalLine, formatRouteSummary, stopNames, formatOccupancy } = require('../src/format');

test('formatTime shows hours and minutes', () => {
  assert.equal(formatTime('2027-01-11T07:05:00.000Z'), '07:05');
});

test('formatTime shows midnight as 00:00', () => {
  assert.equal(formatTime('2027-01-11T00:00:00.000Z'), '00:00');
});

test('formatTime shows noon as 12:00', () => {
  assert.equal(formatTime('2027-01-11T12:00:00.000Z'), '12:00');
});

test('formatArrivalLine puts the time before the stop name', () => {
  const line = formatArrivalLine({ name: 'Market Square', arrival: '2027-01-11T07:07:00.000Z' });
  assert.equal(line, '07:07  Market Square');
});

test('formatRouteSummary includes the R101 stop count and trip time', () => {
  assert.equal(formatRouteSummary(routes.find((route) => route.id === 'R101')), 'R101 Harbor Loop: 4 stops, 22 min');
});

test('formatRouteSummary includes the R310 stop count and trip time', () => {
  assert.equal(formatRouteSummary(routes.find((route) => route.id === 'R310')), 'R310 Hillside Shuttle: 5 stops, 33 min');
});

test('stopNames lists the R205 stop names in route order', () => {
  assert.deepEqual(stopNames(routes.find((route) => route.id === 'R205')), [
    'Central Depot',
    'Library Lane',
    'Science Park'
  ]);
});

test('formatOccupancy rounds passenger load to a whole percentage', () => {
  assert.equal(formatOccupancy({ id: 'B12', passengers: 28, capacity: 45 }), 'B12 62% full');
});

test('formatOccupancy shows a full bus as 100 percent', () => {
  assert.equal(formatOccupancy({ id: 'B12', passengers: 45, capacity: 45 }), 'B12 100% full');
});
