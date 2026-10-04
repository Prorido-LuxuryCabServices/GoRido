// Ask the server for a flight's scheduled times so the booking form can fill in the date and time.
// Returns null when the flight cannot be looked up (not switched on, not found, offline): the form
// then just stays manual.
export const looksLikeFlight = (raw = '') => /^[A-Z0-9]{2}\d{1,4}[A-Z]?$/.test(String(raw).toUpperCase().replace(/[^A-Z0-9]/g, ''));

/**
 * @param {'pickup'|'drop'} tripType pickup = the customer lands (use arrival), drop = the customer departs
 * @returns {Promise<{date: string, time: string, airport: string, label: string} | null>}
 */
export const lookupFlightTimes = async (axios, flight, date, tripType = 'pickup') => {
  if (!looksLikeFlight(flight) || !/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return null;
  try {
    const { data } = await axios.get('/api/flights/lookup', { params: { flight, date } });
    if (!data?.success) return null;
    const leg = tripType === 'drop' ? data.departure : data.arrival;
    if (!leg) return null;
    const use = leg.revised || leg;
    return {
      date: use.date,
      time: use.time,
      airport: leg.airport || '',
      label: `${tripType === 'drop' ? 'Departs' : 'Lands'} ${use.time}${leg.revised ? ' (revised)' : ''} on ${use.date}`,
    };
  } catch {
    return null;
  }
};
