'use strict';

// Dispatch rules: decide whether a bus may start a route.

const MAX_DRIVER_HOURS = 10;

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

module.exports = { canDispatch, MAX_DRIVER_HOURS };
