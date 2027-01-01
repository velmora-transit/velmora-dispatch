'use strict';

// Arrival-time helpers for Velmora dispatch.
// All times are ISO 8601 strings in UTC. Travel minutes come from the route data.

const DEFAULT_DWELL_MINUTES = 1;

function addMinutes(isoTime, minutes) {
  const start = new Date(isoTime);
  if (Number.isNaN(start.getTime())) {
    throw new Error(`Invalid time: ${isoTime}`);
  }
  return new Date(start.getTime() + minutes * 60000).toISOString();
}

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
  return route.stops
    .slice(1)
    .reduce((sum, stop) => sum + stop.minutesFromPrevious + dwellMinutes, 0);
}

module.exports = { addMinutes, estimateArrivals, totalTripMinutes };
