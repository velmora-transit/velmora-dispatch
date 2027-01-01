'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { validateRoute, stopCount, closedStopWarnings } = require('../src/validator');
const routes = require('../data/routes.json');
const closedStops = require('../data/closed-stops.json');

test('R101 warns about closed stop S03', () => {
  const route = routes.find((candidate) => candidate.id === 'R101');
  assert.deepEqual(closedStopWarnings(route, closedStops), [
    'Route R101 uses closed stop S03 (Harbor Gate)',
  ]);
});

test('R205 has no closed-stop warnings', () => {
  const route = routes.find((candidate) => candidate.id === 'R205');
  assert.deepEqual(closedStopWarnings(route, closedStops), []);
});

test('R310 has five stops', () => {
  const route = routes.find((candidate) => candidate.id === 'R310');
  assert.equal(stopCount(route), 5);
});

test('a route without stops has a stop count of zero', () => {
  assert.equal(stopCount({ id: 'R999' }), 0);
});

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

test('a route with 31 stops is rejected', () => {
  const stops = Array.from({ length: 31 }, (_, index) => ({
    id: `S${index}`,
    name: `Stop ${index}`,
    minutesFromPrevious: index > 0 ? 1 : undefined,
  }));
  const errors = validateRoute({ id: 'R999', stops });
  assert.deepEqual(errors, ['Route has more than 30 stops']);
});

test('a route with 30 stops is accepted', () => {
  const stops = Array.from({ length: 30 }, (_, index) => ({
    id: `S${index}`,
    name: `Stop ${index}`,
    minutesFromPrevious: index > 0 ? 1 : undefined,
  }));
  assert.deepEqual(validateRoute({ id: 'R999', stops }), []);
});

test('a stop without a name is rejected', () => {
  const route = structuredClone(routes[0]);
  delete route.stops[0].name;
  const errors = validateRoute(route);
  assert.ok(errors.includes('Stop 1 needs an id and a name'));
});

test('a duplicated stop id is rejected', () => {
  const route = structuredClone(routes[0]);
  route.stops[1].id = route.stops[0].id;
  const errors = validateRoute(route);
  assert.ok(errors.includes(`Stop id ${route.stops[0].id} is used twice`));
});

test('a later stop with zero minutes from the previous stop is rejected', () => {
  const route = structuredClone(routes[0]);
  route.stops[1].minutesFromPrevious = 0;
  const errors = validateRoute(route);
  assert.ok(errors.includes(`Stop ${route.stops[1].id} needs minutesFromPrevious greater than 0`));
});

test('input that is not an object is rejected', () => {
  assert.deepEqual(validateRoute(null), ['Route must be an object']);
});
