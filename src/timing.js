'use strict';

// Arrival-time helpers for Velmora dispatch.
// All times are ISO 8601 strings in UTC. Travel minutes come from the route data.

const { addMinutes } = require('./time-utils');

const DEFAULT_DWELL_MINUTES = 1;

// Returns one entry per stop: { stopId, name, arrival }.
// dwellMinutes is the time the bus waits at each stop before it leaves.
function estimateArrivals(route, departureIso, dwellMinutes = DEFAULT_DWELL_MINUTES, delayMinutes = 0) {
  if (typeof delayMinutes !== 'number' || !Number.isFinite(delayMinutes) || delayMinutes < 0) {
    throw new Error('delayMinutes must be 0 or more');
  }
  const arrivals = [];
  let clock = delayMinutes === 0 ? departureIso : addMinutes(departureIso, delayMinutes);
  route.stops.forEach((stop, index) => {
    if (index > 0) {
      clock = addMinutes(clock, stop.minutesFromPrevious + dwellMinutes);
    }
    arrivals.push({ stopId: stop.id, name: stop.name, arrival: clock });
  });
  return arrivals;
}

function totalTripMinutes(route, dwellMinutes = DEFAULT_DWELL_MINUTES) {
  const departureIso = '1970-01-01T00:00:00.000Z';
  const arrivals = estimateArrivals(route, departureIso, dwellMinutes);
  if (arrivals.length === 0) {
    return 0;
  }
  const lastArrival = new Date(arrivals[arrivals.length - 1].arrival);
  const departure = new Date(departureIso);
  return (lastArrival.getTime() - departure.getTime()) / 60000;
}

module.exports = { addMinutes, estimateArrivals, totalTripMinutes };
