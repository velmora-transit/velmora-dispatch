'use strict';

// Shared formatting helpers used by the command line and future endpoints.
const { totalTripMinutes } = require('./timing');

function formatTime(isoTime) {
  return isoTime.slice(11, 16);
}

function formatArrivalLine(entry) {
  return `${formatTime(entry.arrival)}  ${entry.name}`;
}

function formatRouteSummary(route) {
  return `${route.id} ${route.name}: ${route.stops.length} stops, ${totalTripMinutes(route)} min`;
}

module.exports = { formatTime, formatArrivalLine, formatRouteSummary };
