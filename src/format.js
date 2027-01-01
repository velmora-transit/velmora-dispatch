'use strict';

// Shared formatting helpers used by the command line and future endpoints.

function formatTime(isoTime) {
  return isoTime.slice(11, 16);
}

function formatArrivalLine(entry) {
  return `${formatTime(entry.arrival)}  ${entry.name}`;
}

module.exports = { formatTime, formatArrivalLine };
