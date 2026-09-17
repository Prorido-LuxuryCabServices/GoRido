import mongoose from "mongoose";
import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "../configs/db.js";
import Airport from "../models/Airport.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const airportCsvRaw = `id,name,city,state,terminal,parking_charge_30,parking_charge_1,parking_charge_2,parking_charge_4,entry_fee,free_wait,overstay_penalty,toll_bus_30m,toll_car
1,Delhi IGI T1,Delhi,New Delhi,T1,200,250,350,450,150,30,0,250,170
2,Delhi IGI T2,Delhi,New Delhi,T2,250,250,350,450,150,30,0,250,170
3,Delhi IGI T3,Delhi,New Delhi,T3,270,400,500,600,150,30,0,250,170
4,Mumbai CSMIA T1,Mumbai,Maharashtra,T1,250,400,500,600,0,30,0,400,310
5,Mumbai CSMIA T2,Mumbai,Maharashtra,T2,300,500,650,800,0,30,0,500,310
6,Bengaluru KIA T1,Bengaluru,Karnataka,T1,0,100,200,300,0,30,150-300,200,120
7,Bengaluru KIA T2,Bengaluru,Karnataka,T2,0,100,200,300,0,30,150-300,200,120
8,Hyderabad RGIA,Hyderabad,Telangana,Main,200,200,400,600,0,30,0,400,200
9,Kolkata NSC Bose,Kolkata,West Bengal,Main,100,100,100,200,0,30,0,200,150
10,Chennai MAA,Chennai,Tamil Nadu,Main,150,150,150,300,0,30,0,350,110
11,Pune PNQ,Pune,Maharashtra,Main,90,100,200,300,0,30,0,200,140
12,Jaipur JAI,Jaipur,Rajasthan,Main,90,100,180,250,0,30,0,180,150
13,Ahmedabad AMD,Ahmedabad,Gujarat,Main,90,100,200,300,0,30,0,200,130
14,Chandigarh IXC,Chandigarh,Chandigarh,Main,100,100,200,300,0,30,0,400,135
15,Lucknow LKO,Lucknow,Uttar Pradesh,Main,90,100,200,300,0,30,0,180,175
16,Indore IDR,Indore,Madhya Pradesh,Main,80,90,150,200,0,30,0,150,145
17,Nagpur NAG,Nagpur,Maharashtra,Main,90,100,160,220,0,30,0,160,155
18,Surat STV,Surat,Gujarat,Main,80,90,140,180,0,30,0,150,140
19,Vadodara BDQ,Vadodara,Gujarat,Main,80,90,135,180,0,30,0,150,135
20,Coimbatore CJB,Coimbatore,Tamil Nadu,Main,90,100,150,220,0,30,0,180,110
21,Dehradun DED,Dehradun,Uttarakhand,Main,35,35,35,50,0,30,500,50,145
22,Visakhapatnam VTZ,Visakhapatnam,Andhra Pradesh,Main,90,100,155,220,0,30,0,170,145
23,Patna PAT,Patna,Bihar,Main,80,90,140,180,0,30,0,150,140
24,Ranchi IXR,Ranchi,Jharkhand,Main,90,100,145,200,0,30,0,160,145
25,Agra AGR,Agra,Uttar Pradesh,Main,80,90,130,170,0,30,0,140,130
26,Goa GOI,Vasco da Gama,Goa,Main,90,100,155,220,0,30,0,170,155
27,Goa MOA,Pernem,Goa,Main,90,100,155,220,0,30,0,170,155
28,Kochi COK,Kochi,Kerala,Main,90,100,145,200,0,30,0,180,145
29,Udaipur UDR,Udaipur,Rajasthan,Main,80,90,130,170,0,30,0,140,130
30,Varanasi VNS,Varanasi,Uttar Pradesh,Main,80,90,145,190,0,30,0,140,145
31,Bhopal BHO,Bhopal,Madhya Pradesh,Main,90,100,150,220,0,30,0,160,150
32,Kanpur KNU,Kanpur,Uttar Pradesh,Main,80,90,140,180,0,30,0,140,155
33,Mysore MYQ,Mysore,Karnataka,Main,80,90,125,180,0,30,0,150,125
34,Thiruvananthapuram TRV,Thiruvananthapuram,Kerala,Main,90,100,140,200,0,30,0,180,140
35,Puducherry PY,Puducherry,Puducherry,Main,75,85,115,150,0,30,0,130,115
36,Guwahati GAU,Guwahati,Assam,Main,90,100,155,220,0,30,0,170,155
37,Bhubaneswar BBI,Bhubaneswar,Odisha,Main,90,100,150,220,0,30,0,170,150`;

const iataMap = {
    "delhi igi t1": "DEL",
    "delhi igi t2": "DEL",
    "delhi igi t3": "DEL",
    "mumbai csmia t1": "BOM",
    "mumbai csmia t2": "BOM",
    "bengaluru kia t1": "BLR",
    "bengaluru kia t2": "BLR",
    "hyderabad rgia": "HYD",
    "kolkata nsc bose": "CCU",
    "chennai maa": "MAA",
    "pune pnq": "PNQ",
    "jaipur jai": "JAI",
    "ahmedabad amd": "AMD",
    "chandigarh ixc": "IXC",
    "lucknow lko": "LKO",
    "indore idr": "IDR",
    "nagpur nag": "NAG",
    "surat stv": "STV",
    "vadodara bdq": "BDQ",
    "coimbatore cjb": "CJB",
    "dehradun ded": "DED",
    "visakhapatnam vtz": "VTZ",
    "patna pat": "PAT",
    "ranchi ixr": "IXR",
    "agra agr": "AGR",
    "goa goi": "GOI",
    "goa moa": "GOX",
    "kochi cok": "COK",
    "udaipur udr": "UDR",
    "varanasi vns": "VNS",
    "bhopal bho": "BHO",
    "kanpur knu": "KNU",
    "mysore myq": "MYQ",
    "thiruvananthapuram trv": "TRV",
    "puducherry py": "PNY",
    "guwahati gau": "GAU",
    "bhubaneswar bbi": "BBI"
};

const parseCsv = (csvText) => {
    const lines = csvText.trim().split("\n");
    const headers = lines[0].split(",").map((h) => h.trim());
    const rows = [];

    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const values = line.split(",").map((v) => v.trim());
        const row = {};
        headers.forEach((h, idx) => {
            row[h] = values[idx] !== undefined ? values[idx] : "";
        });
        rows.push(row);
    }
    return rows;
};

export const seedAllAirports = async (shouldExit = true) => {
    try {
        await connectDB();
        console.log("Connected to MongoDB for airport seeding...");

        // Check if file exists on disk, otherwise use embedded string
        let content = airportCsvRaw;
        const diskPath = path.resolve(__dirname, "../Pricing Details GoRido_Final v1_11092026_Printable-airports.csv");
        if (fs.existsSync(diskPath)) {
            content = fs.readFileSync(diskPath, "utf-8");
            console.log("Loaded airports CSV from disk file:", diskPath);
        } else {
            console.log("Using embedded airports CSV dataset.");
        }

        const rows = parseCsv(content);
        console.log(`Parsed ${rows.length} airports from CSV.`);

        let upsertedCount = 0;
        for (const r of rows) {
            const name = r.name;
            const city = r.city;
            const state = r.state;
            const terminal = r.terminal || "Main";
            const nameLower = name.toLowerCase();

            // Extract or lookup IATA code
            let iata = iataMap[nameLower];
            if (!iata) {
                const words = name.split(/\s+/);
                const codeCandidate = words.find(w => w.length === 3 && /^[A-Z]{3}$/.test(w) && !["DEL", "BOM", "BLR"].includes(w));
                iata = codeCandidate || name.slice(0, 3).toUpperCase();
            }

            const doc = {
                csvId: parseInt(r.id, 10) || undefined,
                name: name,
                city: city,
                state: state,
                terminal: terminal,
                iata_code: iata,
                parking_charge_30: parseFloat(r.parking_charge_30) || 0,
                parking_charge_1: parseFloat(r.parking_charge_1) || 0,
                parking_charge_2: parseFloat(r.parking_charge_2) || 0,
                parking_charge_4: parseFloat(r.parking_charge_4) || 0,
                entry_fee: parseFloat(r.entry_fee) || 0,
                free_wait: parseInt(r.free_wait, 10) || 30,
                overstay_penalty: r.overstay_penalty ? String(r.overstay_penalty).trim() : "0",
                toll_bus_30m: parseFloat(r.toll_bus_30m) || 0,
                toll_car: parseFloat(r.toll_car) || 0,
                isActive: true
            };

            await Airport.findOneAndUpdate(
                { name: doc.name },
                { $set: doc },
                { upsert: true, new: true }
            );
            upsertedCount++;
        }

        console.log(`Successfully seeded/upserted ${upsertedCount} airports in database.`);
        if (shouldExit) process.exit(0);
        return upsertedCount;
    } catch (error) {
        console.error("Airport seeding error:", error);
        if (shouldExit) process.exit(1);
        throw error;
    }
};

// If run directly from command line
if (process.argv[1] && process.argv[1].endsWith("seedAirports.js")) {
    seedAllAirports();
}
