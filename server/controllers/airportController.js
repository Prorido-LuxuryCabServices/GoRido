import Airport from "../models/Airport.js";

// GET /api/airports - Get all active airports
export const getAllAirports = async (req, res) => {
    try {
        const query = req.query.all === "true" ? {} : { isActive: true };
        const airports = await Airport.find(query).sort({ city: 1, name: 1 });
        res.json({ success: true, count: airports.length, airports });
    } catch (error) {
        console.error("getAllAirports error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// GET /api/airports/:identifier - Find by ID, IATA code or city
export const getAirportByIdOrCode = async (req, res) => {
    try {
        const { identifier } = req.params;
        let airport = null;

        if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
            airport = await Airport.findById(identifier);
        }

        if (!airport) {
            airport = await Airport.findOne({
                $or: [
                    { iata_code: identifier.toUpperCase().trim() },
                    { name: new RegExp(identifier.trim(), "i") },
                    { city: new RegExp(identifier.trim(), "i") }
                ]
            });
        }

        if (!airport) {
            return res.status(404).json({ success: false, message: "Airport not found" });
        }

        res.json({ success: true, airport });
    } catch (error) {
        console.error("getAirportByIdOrCode error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST /api/airports/save - Admin create or update airport
export const saveAirport = async (req, res) => {
    try {
        const {
            id,
            csvId,
            name,
            city,
            state,
            terminal,
            iata_code,
            parking_charge_30,
            parking_charge_1,
            parking_charge_2,
            parking_charge_4,
            entry_fee,
            free_wait,
            overstay_penalty,
            toll_bus_30m,
            toll_car,
            isActive
        } = req.body;

        if (!name || !city) {
            return res.status(400).json({ success: false, message: "Name and city are required" });
        }

        let airport;
        if (id) {
            airport = await Airport.findByIdAndUpdate(
                id,
                {
                    csvId,
                    name,
                    city,
                    state,
                    terminal: terminal || "Main",
                    iata_code: iata_code ? iata_code.toUpperCase().trim() : undefined,
                    parking_charge_30: Number(parking_charge_30) || 0,
                    parking_charge_1: Number(parking_charge_1) || 0,
                    parking_charge_2: Number(parking_charge_2) || 0,
                    parking_charge_4: Number(parking_charge_4) || 0,
                    entry_fee: Number(entry_fee) || 0,
                    free_wait: Number(free_wait) || 30,
                    overstay_penalty: String(overstay_penalty || "0"),
                    toll_bus_30m: Number(toll_bus_30m) || 0,
                    toll_car: Number(toll_car) || 0,
                    isActive: isActive !== undefined ? isActive : true
                },
                { new: true }
            );
        } else {
            airport = await Airport.create({
                csvId,
                name,
                city,
                state,
                terminal: terminal || "Main",
                iata_code: iata_code ? iata_code.toUpperCase().trim() : undefined,
                parking_charge_30: Number(parking_charge_30) || 0,
                parking_charge_1: Number(parking_charge_1) || 0,
                parking_charge_2: Number(parking_charge_2) || 0,
                parking_charge_4: Number(parking_charge_4) || 0,
                entry_fee: Number(entry_fee) || 0,
                free_wait: Number(free_wait) || 30,
                overstay_penalty: String(overstay_penalty || "0"),
                toll_bus_30m: Number(toll_bus_30m) || 0,
                toll_car: Number(toll_car) || 0,
                isActive: isActive !== undefined ? isActive : true
            });
        }

        res.json({ success: true, message: "Airport pricing saved successfully", airport });
    } catch (error) {
        console.error("saveAirport error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE /api/airports/:id - Admin delete airport
export const deleteAirport = async (req, res) => {
    try {
        const { id } = req.params;
        await Airport.findByIdAndDelete(id);
        res.json({ success: true, message: "Airport deleted successfully" });
    } catch (error) {
        console.error("deleteAirport error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
