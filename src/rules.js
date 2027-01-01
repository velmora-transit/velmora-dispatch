'use strict';

// Dispatch rules: decide whether a bus may start a route.

const MAX_DRIVER_HOURS = 9;

function canDispatch(bus, route) {
  const reasons = [];
  if (bus.status !== 'ready') {
    reasons.push(`Bus ${bus.id} is ${bus.status}`);
  }
  if (bus.capacity < route.minCapacity) {
    reasons.push(`Bus ${bus.id} seats ${bus.capacity}, route needs ${route.minCapacity}`);
  }
  if (bus.driverHoursToday >= MAX_DRIVER_HOURS) {
    reasons.push(`Driver on bus ${bus.id} has reached ${MAX_DRIVER_HOURS} hours`);
  }
  return { allowed: reasons.length === 0, reasons };
}

function validateOccupancy(bus) {
  if (!Number.isInteger(bus.occupancy) || bus.occupancy < 0 || bus.occupancy > bus.capacity) {
    return [`Occupancy must be a whole number between 0 and bus capacity (${bus.capacity})`];
  }
  return [];
}

module.exports = { canDispatch, MAX_DRIVER_HOURS, validateOccupancy };
