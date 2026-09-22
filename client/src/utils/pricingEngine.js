/**
 * GoRido Unified Pricing Engine (Single Source of Truth)
 * 
 * Strict Audio Rules Applied:
 * 1. Outstation is STRICTLY 2-Way (Both ways) - No one-way in India.
 * 2. Operational Garage Buffer: +30 km (15 km pickup + 15 km drop).
 * 3. Operational Garage Duty Window: +2 hours buffer (totalDays * 12h + 2h).
 * 4. Standard Base: 300 km/day (e.g. ₹5,400/day for Sedan @ ₹18/km).
 * 5. Driver Allowance: Separate Day DA & Night DA (10 PM - 6 AM).
 * 6. Airport Flat Base: ₹2,985 (Prime Sedan 50 km / 2 hrs) + transparent tolls/entry.
 * 7. Transparent itemized breakdown instead of misleading "all-inclusive flat package".
 */

export const parseDateTime = (dateStr, timeStr) => {
  if (!dateStr) return new Date();
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return new Date();
  if (!timeStr) return d;

  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
  if (match) {
    let hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const meridiem = match[3]?.toUpperCase();

    if (meridiem === 'PM' && hours < 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;

    d.setHours(hours, minutes, 0, 0);
  }
  return d;
};

/**
 * Calculate Outstation 2-Way Round-Trip Fare
 */
export const calculateOutstationFare = ({
  car,
  distanceKm = 0,
  days = 1,
  pickupDate,
  pickupTime = '09:00 AM',
  returnDate,
  dropTime = '08:00 PM',
}) => {
  const totalDays = Math.max(1, Number(days) || 1);
  const oneWayKm = Number(distanceKm) || 0;
  const roundTripRoadKm = oneWayKm * 2;
  const totalKmWithGarage = roundTripRoadKm + 30; // 30 km operational garage-to-garage travel

  const dailyIncludedKm = car?.outstation_included_km || 300;
  const minChargedKm = totalDays * dailyIncludedKm;
  const billableKm = Math.max(totalKmWithGarage, minChargedKm);

  const perKmRate = car?.extra_km_rate || car?.pricePerKm || 18;
  const perHourRate = car?.extra_hour_rate || 240;
  const driverAllowanceDay = car?.driver_allowance_day || 500;
  const driverAllowanceNight = car?.driver_allowance_night || 500;

  const basePrice = (car?.outstation_base_price || (dailyIncludedKm * perKmRate) || 5400) * totalDays;
  const extraKm = Math.max(0, billableKm - minChargedKm);
  const extraKmCharges = extraKm * perKmRate;
  const dayDA = driverAllowanceDay * totalDays;

  // 2-Hour Garage Buffer Duration Calculation
  const dutyHoursAllowed = (totalDays * 12) + 2;
  let tripHours = 0;
  let extraHours = 0;
  let durationCharges = 0;

  if (pickupDate && pickupTime) {
    try {
      const startDt = parseDateTime(pickupDate, pickupTime);
      const endDt = parseDateTime(returnDate || pickupDate, dropTime);
      const diffHrs = Math.max(0, (endDt.getTime() - startDt.getTime()) / (1000 * 60 * 60));
      tripHours = Math.round(diffHrs * 10) / 10;
      if (tripHours > dutyHoursAllowed) {
        extraHours = Math.ceil(tripHours - dutyHoursAllowed);
        durationCharges = extraHours * perHourRate;
      }
    } catch {
      // ignore
    }
  }

  const subtotal = basePrice + extraKmCharges + dayDA + durationCharges;

  return {
    serviceType: 'outstation_roundtrip',
    totalDays,
    oneWayKm,
    roundTripRoadKm,
    garageBufferKm: 30,
    totalKmWithGarage,
    includedKm: minChargedKm,
    billableKm,
    extraKm,
    perKmRate,
    basePrice,
    extraKmCharges,
    dutyHoursAllowed,
    tripHours,
    extraHours,
    durationCharges,
    dayDA,
    nightDA: driverAllowanceNight,
    subtotal: Math.round(subtotal),
    totalPrice: Math.round(subtotal),
  };
};

/**
 * Calculate Airport Transfer Fare
 */
export const calculateAirportFare = ({
  car,
  airportToll = 0,
  airportEntry = 0,
  extraKm = 0,
}) => {
  const baseFare = car?.airport_base_price || 2985;
  const perKmRate = car?.extra_km_rate || car?.pricePerKm || 18;
  const perHourRate = car?.extra_hour_rate || 240;
  const requestedExtraKm = Math.max(0, Number(extraKm) || 0);
  const extraKmCharges = requestedExtraKm * perKmRate;
  const toll = Number(airportToll) || 0;
  const entry = Number(airportEntry) || 0;

  const subtotal = baseFare + toll + entry + extraKmCharges;

  return {
    serviceType: 'airport_transfer',
    baseFare,
    includedKm: car?.airport_included_km || 50,
    includedHours: car?.airport_included_hours || 2,
    perKmRate,
    perHourRate,
    extraKm: requestedExtraKm,
    extraKmCharges,
    airportToll: toll,
    airportEntryFee: entry,
    subtotal: Math.round(subtotal),
    totalPrice: Math.round(subtotal),
  };
};

/**
 * Calculate Local Hourly Fare
 */
export const calculateHourlyFare = ({
  car,
  packageHours = 8,
  extraKm = 0,
  extraHours = 0,
}) => {
  const h = Number(packageHours) || 8;
  let baseFare = car?.city_base_price_1 || 2800;
  let includedKm = 80;
  let includedHours = 8;

  if (h <= 4) {
    baseFare = Math.round((car?.city_base_price_1 || 2800) * 0.65);
    includedKm = 40;
    includedHours = 4;
  } else if (h <= 8) {
    baseFare = car?.city_base_price_1 || 2800;
    includedKm = car?.city_included_km_1 || 80;
    includedHours = car?.city_included_hours_1 || 8;
  } else if (h <= 10) {
    baseFare = car?.city_base_price_2 || 3640;
    includedKm = car?.city_included_km_2 || 100;
    includedHours = car?.city_included_hours_2 || 10;
  } else if (h <= 12) {
    baseFare = car?.city_base_price_3 || 4480;
    includedKm = car?.city_included_km_3 || 120;
    includedHours = car?.city_included_hours_3 || 12;
  } else {
    baseFare = car?.city_full_day_price || 5400;
    includedKm = car?.city_full_day_km || 300;
    includedHours = 24;
  }

  const perKmRate = car?.extra_km_rate || 18;
  const perHourRate = car?.extra_hour_rate || 240;
  const extraKmCharges = Math.max(0, Number(extraKm) || 0) * perKmRate;
  const durationCharges = Math.max(0, Number(extraHours) || 0) * perHourRate;

  const subtotal = baseFare + extraKmCharges + durationCharges;

  return {
    serviceType: 'local_hourly',
    baseFare,
    packageHours: h,
    includedKm,
    includedHours,
    perKmRate,
    perHourRate,
    extraKmCharges,
    durationCharges,
    subtotal: Math.round(subtotal),
    totalPrice: Math.round(subtotal),
  };
};
