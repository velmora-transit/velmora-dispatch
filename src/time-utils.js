'use strict';

function addMinutes(isoTime, minutes) {
  const start = new Date(isoTime);
  if (Number.isNaN(start.getTime())) {
    throw new Error(`Invalid time: ${isoTime}`);
  }
  return new Date(start.getTime() + minutes * 60000).toISOString();
}

module.exports = { addMinutes };
