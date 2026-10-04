// Flight-number lookup for airport bookings: type "AI 102" and a date, get the scheduled
// departure/arrival so the booking form can fill in the arrival date and time by itself.
// Uses AeroDataBox (via RapidAPI). Without FLIGHT_API_KEY the endpoint answers "not configured"
// and the form simply stays manual.
const CACHE_MS = 10 * 60 * 1000;
const cache = new Map();

export const normaliseFlight = (raw = "") => String(raw).toUpperCase().replace(/[^A-Z0-9]/g, "");
export const isFlightNumber = (n) => /^[A-Z0-9]{2}\d{1,4}[A-Z]?$/.test(n);

/** "2026-10-12 18:45+05:30" → { date: "2026-10-12", time: "18:45" } (airport local time) */
export const splitLocal = (value) => {
    const m = String(value || "").match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})/);
    return m ? { date: m[1], time: m[2] } : null;
};

export const pickLeg = (leg) => {
    if (!leg) return null;
    const local = splitLocal(leg.scheduledTime?.local || leg.scheduledTimeLocal);
    if (!local) return null;
    const revised = splitLocal(leg.revisedTime?.local || leg.predictedTime?.local);
    return {
        airport: leg.airport?.iata || "",
        name: leg.airport?.name || "",
        terminal: leg.terminal || "",
        ...local,
        revised,
    };
};

export const parseFlights = (data) => {
    const list = Array.isArray(data) ? data : [];
    const f = list.find((x) => x?.arrival || x?.departure);
    if (!f) return null;
    return { departure: pickLeg(f.departure), arrival: pickLeg(f.arrival), status: f.status || "" };
};

export const lookupFlight = async (req, res, fetchImpl = fetch) => {
    try {
        const flight = normaliseFlight(req.query.flight);
        const date = String(req.query.date || "");
        if (!isFlightNumber(flight)) return res.json({ success: false, message: "Enter a flight number like AI 102." });
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.json({ success: false, message: "Choose the travel date first." });

        const key = process.env.FLIGHT_API_KEY || process.env.RAPIDAPI_KEY;
        if (!key) return res.json({ success: false, configured: false, message: "Flight lookup is not switched on yet." });

        const cacheKey = `${flight}:${date}`;
        const hit = cache.get(cacheKey);
        if (hit && Date.now() - hit.at < CACHE_MS) return res.json({ success: true, ...hit.body });

        const url = `https://aerodatabox.p.rapidapi.com/flights/number/${flight}/${date}?dateLocalRole=Both`;
        const r = await fetchImpl(url, { headers: { "X-RapidAPI-Key": key, "X-RapidAPI-Host": "aerodatabox.p.rapidapi.com" } });
        if (r.status === 204 || r.status === 404) return res.json({ success: false, message: "We could not find that flight on that date. Please enter the time yourself." });
        if (!r.ok) return res.json({ success: false, message: "Flight lookup is busy right now. Please enter the time yourself." });
        const parsed = parseFlights(await r.json());
        if (!parsed || (!parsed.arrival && !parsed.departure)) {
            return res.json({ success: false, message: "We could not find that flight on that date. Please enter the time yourself." });
        }
        const body = { flight, date, ...parsed };
        cache.set(cacheKey, { at: Date.now(), body });
        res.json({ success: true, ...body });
    } catch (error) {
        res.json({ success: false, message: "Flight lookup is not available right now. Please enter the time yourself." });
    }
};
