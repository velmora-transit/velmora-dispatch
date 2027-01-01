'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { formatTime, formatArrivalLine } = require('../src/format');

test('formatTime shows hours and minutes', () => {
  assert.equal(formatTime('2027-01-11T07:05:00.000Z'), '07:05');
});

test('formatArrivalLine puts the time before the stop name', () => {
  const line = formatArrivalLine({ name: 'Market Square', arrival: '2027-01-11T07:07:00.000Z' });
  assert.equal(line, '07:07  Market Square');
});
