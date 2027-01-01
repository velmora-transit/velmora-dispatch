'use strict';

const routes = require('../data/routes.json');
const { estimateArrivals } = require('./timing');
const { validateRoute } = require('./validator');
const { formatArrivalLine } = require('./format');

function findRoute(routeId) {
  return routes.find((route) => route.id === routeId);
}

function printTimetable(routeId, departureIso, delayMinutes = 0) {
  const route = findRoute(routeId);
  if (!route) {
    throw new Error(`Unknown route ${routeId}`);
  }
  const problems = validateRoute(route);
  if (problems.length > 0) {
    throw new Error(`Route ${routeId} is invalid: ${problems.join('; ')}`);
  }
  return estimateArrivals(route, departureIso, 1, delayMinutes).map(formatArrivalLine).join('\n');
}

if (require.main === module) {
  const routeId = process.argv[2] || 'R101';
  const departure = process.argv[3] || '2027-01-11T07:00:00.000Z';
  const delayMinutes = process.argv[4] === undefined ? 0 : Number(process.argv[4]);
  console.log(`Route ${routeId}, departing ${departure}`);
  console.log(printTimetable(routeId, departure, delayMinutes));
}

module.exports = { findRoute, printTimetable };
