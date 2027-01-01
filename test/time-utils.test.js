'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { addMinutes } = require('../src/time-utils');

test('addMinutes adds whole minutes in UTC', () => {
  assert.equal(addMinutes('2027-01-11T07:00:00.000Z', 15), '2027-01-11T07:15:00.000Z');
});

test('addMinutes rejects an invalid time', () => {
  assert.throws(() => addMinutes('not a time', 5), /Invalid time/);
});
