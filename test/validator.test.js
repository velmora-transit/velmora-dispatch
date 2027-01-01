'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { validateRoute } = require('../src/validator');
const routes = require('../data/routes.json');

test('all sample routes are valid', () => {
  for (const route of routes) {
    assert.deepEqual(validateRoute(route), [], route.id);
  }
});

test('a route id must look like R123', () => {
  const errors = validateRoute({ id: 'X1', stops: routes[0].stops });
  assert.ok(errors.includes('Route id must look like R123'));
});

test('a route needs at least two stops', () => {
  const errors = validateRoute({ id: 'R999', stops: [routes[0].stops[0]] });
  assert.deepEqual(errors, ['Route needs at least two stops']);
});
