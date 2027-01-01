'use strict';

// Shared formatting helpers used by the command line and future endpoints.
const { totalTripMinutes } = require('./timing');

function formatTime(isoTime) {
  return isoTime.slice(11, 16);
}

function formatArrivalLine(entry) {
  return `${formatTime(entry.arrival)}  ${entry.name}`;
}

function formatDelayedArrival(entry, delayMinutes) {
  const arrivalLine = formatArrivalLine(entry);
  return delayMinutes === 0 ? arrivalLine : `${arrivalLine} (+${delayMinutes} min)`;
}

function formatRouteSummary(route) {
  return `${route.id} ${route.name}: ${route.stops.length} stops, ${totalTripMinutes(route)} min`;
}

function stopNames(route) {
  return route.stops.map((stop) => stop.name);
}

function formatOccupancy(bus) {
  const percent = Math.round((bus.occupancy / bus.capacity) * 100);
  return `${bus.id} ${percent}% full`;
}

module.exports = { formatTime, formatArrivalLine, formatDelayedArrival, formatRouteSummary, stopNames, formatOccupancy };
