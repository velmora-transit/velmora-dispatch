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

function applyRushHourFactor(arrivals, factor) {
  if (typeof factor !== 'number' || !Number.isFinite(factor) || factor <= 0) {
    throw new Error('factor must be greater than 0');
  }

  const adjusted = arrivals.slice();
  for (let index = 1; index < arrivals.length; index += 1) {
    const previous = new Date(arrivals[index - 1].arrival);
    const current = new Date(arrivals[index].arrival);
    const adjustedPrevious = adjusted[index - 1].arrival;
    const hour = new Date(adjustedPrevious).getUTCHours();
    const isRushHour = (hour >= 7 && hour < 9) || (hour >= 16 && hour < 18);
    const intervalMinutes = (current.getTime() - previous.getTime()) / 60000;
    adjusted[index] = {
      ...arrivals[index],
      arrival: addMinutes(
        adjustedPrevious,
        intervalMinutes * (isRushHour ? factor : 1),
      ),
    };
  }
  return adjusted;
}

module.exports = { addMinutes, estimateArrivals, totalTripMinutes, applyRushHourFactor };
