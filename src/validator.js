'use strict';

// Route validator: returns a list of problems. An empty list means the route is valid.

const ROUTE_ID = /^R\d{3}$/;

function validateRoute(route) {
  const errors = [];
  if (!route || typeof route !== 'object') {
    return ['Route must be an object'];
  }
  if (!ROUTE_ID.test(route.id || '')) {
    errors.push('Route id must look like R123');
  }
  if (!Array.isArray(route.stops) || route.stops.length < 2) {
    errors.push('Route needs at least two stops');
    return errors;
  }
  if (route.stops.length > 30) {
    errors.push('Route has more than 30 stops');
  }
  const seen = new Set();
  route.stops.forEach((stop, index) => {
    if (!stop.id || !stop.name) {
      errors.push(`Stop ${index + 1} needs an id and a name`);
    }
    if (seen.has(stop.id)) {
      errors.push(`Stop id ${stop.id} is used twice`);
    }
    seen.add(stop.id);
    if (index > 0 && !(stop.minutesFromPrevious > 0)) {
      errors.push(`Stop ${stop.id} needs minutesFromPrevious greater than 0`);
    }
  });
  return errors;
}

function stopCount(route) {
  return Array.isArray(route?.stops) ? route.stops.length : 0;
}

function closedStopWarnings(route, closedStops) {
  const routeStopIds = new Set(route.stops.map((stop) => stop.id));
  return closedStops.closedStops
    .filter((stop) => routeStopIds.has(stop.id))
    .map((stop) => `Route ${route.id} uses closed stop ${stop.id} (${stop.name})`);
}

module.exports = { validateRoute, stopCount, closedStopWarnings };
