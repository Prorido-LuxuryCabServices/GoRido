import mongoose from "mongoose";
import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./configs/db.js";
import Car from "./models/Car.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Comprehensive vehicle image & product url lookup dictionary
const vehicleAssets = {
    "hyundai aura": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/HyundaiAura.png",
        product_url: "https://www.prorido.com/product/hyundai-aura/",
        luggage: "2 medium + 2 small"
    },
    "hyundai amaze": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/HyundaiAmaze.png",
        product_url: "https://www.prorido.com/product/honda-amaze/",
        luggage: "2 medium + 2 small"
    },
    "toyota etios": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/ToyotaEtios_F3VQ.webp",
        product_url: "https://www.prorido.com/product/toyota-etios/",
        luggage: "2 medium + 2 small"
    },
    "swift dzire": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/SwiftDzire.webp",
        product_url: "https://www.prorido.com/product/swift-dzire/",
        luggage: "2 medium + 2 small"
    },
    "hyundai accent": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/HyundaiAccent.png",
        product_url: "https://www.prorido.com/product/hyundai-accent/",
        luggage: "2 medium + 2 small"
    },
    "maruti suzuki ertiga": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MarutiSuzukiErtiga.webp",
        product_url: "https://www.prorido.com/product/maruti-suzuki-ertiga/",
        luggage: "3 medium + 3 small"
    },
    "kia carens": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/KiaCarens.png",
        product_url: "https://www.prorido.com/product/kia-carens/",
        luggage: "3 medium + 3 small"
    },
    "toyota urban crusader": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Toyota-Urban-Crusader_F3QV-1.png",
        product_url: "https://www.prorido.com/product/toyota-urban-crusader/",
        luggage: "3 medium + 2 small"
    },
    "toyota innova": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/ToyotaInnova.webp",
        product_url: "https://www.prorido.com/product/toyota-innova/",
        luggage: "4 medium + 3 small"
    },
    "honda city": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/HondaCity.png",
        product_url: "https://www.prorido.com/product/honda-city/",
        luggage: "3 medium + 2 small"
    },
    "maruti ciaz": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MarutiCiaz.webp",
        product_url: "https://www.prorido.com/product/maruti-ciaz/",
        luggage: "3 medium + 2 small"
    },
    "toyota innova crysta": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/ToyotaInnovaCrysta.webp",
        product_url: "https://www.prorido.com/product/toyota-innova-crysta/",
        luggage: "4 medium + 4 small"
    },
    "mg zs": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MG_ZS.png",
        product_url: "https://www.prorido.com/product/mg-zs/",
        luggage: "3 medium + 2 small"
    },
    "hyundai kona": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/HyundaiKona_F3QV-1.png",
        product_url: "https://www.prorido.com/product/hyundai-kona/",
        luggage: "3 medium + 2 small"
    },
    "byd ev suv": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/BYD_EV_SUV.png",
        product_url: "https://www.prorido.com/product/byd-ev-suv/",
        luggage: "3 medium + 3 small"
    },
    "toyota hycross": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/ToyotaHycross.png",
        product_url: "https://www.prorido.com/product/toyota-hycross/",
        luggage: "4 medium + 3 small"
    },
    "maruti suzuki invicto": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MarutiSuzukiInvicto.webp",
        product_url: "https://www.prorido.com/product/maruti-suzuki-invicto/",
        luggage: "4 medium + 3 small"
    },
    "toyota camry": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/ToyotaCamry_F3VQ.webp",
        product_url: "https://www.prorido.com/product/toyota-camry/",
        luggage: "3 medium + 2 small"
    },
    "toyota fortuner": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/ToyotaCorolla_F3VQ.webp",
        product_url: "https://www.prorido.com/product/toyota-fortuner/",
        luggage: "4 medium + 4 small"
    },
    "kia carnival": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/KiaCarnival.png",
        product_url: "https://www.prorido.com/product/kia-carnival/",
        luggage: "4 medium + 4 small"
    },
    "mini cooper countrymen": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Mini_Cooper_Countrymen.png",
        product_url: "https://www.prorido.com/product/mini-cooper-countrymen/",
        luggage: "2 medium + 2 small"
    },
    "toyota vip commuter": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/ToyotaVipCommuter.webp",
        product_url: "https://www.prorido.com/product/toyota-vip-commuter/",
        luggage: "5 medium + 5 small"
    },
    "mini cooper s convertible": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Mini_Cooper_S_Countrymen_Convertible.png",
        product_url: "https://www.prorido.com/product/mini-cooper-s-countrymen-convertible/",
        luggage: "2 small"
    },
    "bmw 5 series": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/BMW5Series-1.png",
        product_url: "https://www.prorido.com/product/bmw-5-series/",
        luggage: "3 medium + 2 small"
    },
    "audi a4": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/AudiA4-1.png",
        product_url: "https://www.prorido.com/product/audi-a4/",
        luggage: "3 medium + 2 small"
    },
    "jaguar xf": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/JaguarXF-1.png",
        product_url: "https://www.prorido.com/product/jaguar-xf/",
        luggage: "3 medium + 2 small"
    },
    "mercedes e class": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/MercedesEClass-1.png",
        product_url: "https://www.prorido.com/product/mercedes-e-class/",
        luggage: "3 medium + 2 small"
    },
    "lexus es 300h": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Lexus-ES-300H_F3QVView-1.png",
        product_url: "https://www.prorido.com/product/lexus-es-300h/",
        luggage: "3 medium + 2 small"
    },
    "volvo s60": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/VOLVO-S60_F3QV-1.png",
        product_url: "https://www.prorido.com/product/volvo-s60/",
        luggage: "3 medium + 2 small"
    },
    "bmw i4": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/BMW_i4__electric.png",
        product_url: "https://www.prorido.com/product/bmw-i4-electric/",
        luggage: "2 medium + 2 small"
    },
    "bmw ix": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/BMW_iX__electric.png",
        product_url: "https://www.prorido.com/product/bmw-ix-electric/",
        luggage: "4 medium + 3 small"
    },
    "mercedes c 300 cabriolet": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Mercedes-C-300-Cabriolet_F3QV-1.png",
        product_url: "https://www.prorido.com/product/mercedes-c-300-cabriolet/",
        luggage: "2 medium + 1 small"
    },
    "maserati quattroporte": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/MaseratiQuattroporte.png",
        product_url: "https://www.prorido.com/product/maserati-quattroporte/",
        luggage: "3 medium + 2 small"
    },
    "mercedes v class": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/MercedesVClass-1.png",
        product_url: "https://www.prorido.com/product/mercedes-v-class/",
        luggage: "4 medium + 4 small"
    },
    "mercedes s class": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MercedesSclass.webp",
        product_url: "https://www.prorido.com/product/mercedes-s-class/",
        luggage: "3 medium + 3 small"
    },
    "bmw 7 series": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/BMW_7S.png",
        product_url: "https://www.prorido.com/product/bmw-7-series/",
        luggage: "3 medium + 3 small"
    },
    "mercedes gls 350": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MercedesGLS350.webp",
        product_url: "https://www.prorido.com/product/mercedes-gls-suv/",
        luggage: "4 medium + 4 small"
    },
    "bmw x5": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/BMW_X5.png",
        product_url: "https://www.prorido.com/product/bmw-x5/",
        luggage: "4 medium + 3 small"
    },
    "mercedes eqs s": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/MercedesEQS-1.png",
        product_url: "https://www.prorido.com/product/mercedes-eqs-s/",
        luggage: "3 medium + 3 small"
    },
    "bmw i7 ev": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/BMW_i7_EV.png",
        product_url: "https://www.prorido.com/product/bmw-ev/",
        luggage: "3 medium + 3 small"
    },
    "land cruiser v8": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/LandCruiserV8.webp",
        product_url: "https://www.prorido.com/product/land-cruiser-v8/",
        luggage: "5 medium + 5 small"
    },
    "audi q8": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/AudiQ8.png",
        product_url: "https://www.prorido.com/product/audi-q8/",
        luggage: "4 medium + 4 small"
    },
    "bmw x7": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/BMWX7.png",
        product_url: "https://www.prorido.com/product/bmw-x7/",
        luggage: "4 medium + 4 small"
    },
    "mg cyberster": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MGCyberster.png",
        product_url: "https://www.prorido.com/product/mg-cyberster/",
        luggage: "2 small"
    },
    "porshe 718 cayman": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Porshe_718_Cayman.png",
        product_url: "https://www.prorido.com/product/porshe-718-cayman/",
        luggage: "2 small"
    },
    "toyota vellfire": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/ToyotaVellfire.webp",
        product_url: "https://www.prorido.com/product/toyota-vellfire/",
        luggage: "4 medium + 4 small"
    },
    "mg m9": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MGM9_F3QV.png",
        product_url: "https://www.prorido.com/product/mg-m9/",
        luggage: "4 medium + 4 small"
    },
    "mercedes gls 450": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/MercedesGLS450.png",
        product_url: "https://www.prorido.com/product/mercedes-gls-450/",
        luggage: "4 medium + 4 small"
    },
    "mercedes benz maybach": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MercedesBenzMaybach.png",
        product_url: "https://www.prorido.com/product/mercedes-benz-maybach/",
        luggage: "4 medium + 3 small"
    },
    "land rover defender": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/LandRoverDefender.webp",
        product_url: "https://www.prorido.com/product/land-rover-defender/",
        luggage: "5 medium + 4 small"
    },
    "toyota alphard": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/ToyotaAlphard.webp",
        product_url: "https://www.prorido.com/product/toyota-alphard/",
        luggage: "4 medium + 4 small"
    },
    "range rover sport": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/RangeRoverSport.webp",
        product_url: "https://www.prorido.com/product/range-rover-sport/",
        luggage: "4 medium + 4 small"
    },
    "range rover velar": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/RangeRoverVelar.webp",
        product_url: "https://www.prorido.com/product/range-rover-velar/",
        luggage: "4 medium + 4 small"
    },
    "mercedes g 400 wagon": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/MercedesG400Wagon.png",
        product_url: "https://www.prorido.com/product/mercedes-g-wagon-400/",
        luggage: "4 medium + 4 small"
    },
    "range rover evoque": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/RangeRoverEvoque.webp",
        product_url: "https://www.prorido.com/product/range-rover-evoque/",
        luggage: "4 medium + 3 small"
    },
    "rolls royce ghost": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/RollsRoyce.webp",
        product_url: "https://www.prorido.com/product/rolls-royce/",
        luggage: "3 medium + 3 small"
    },
    "tempo traveller": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/TempoTraveller.webp",
        product_url: "https://www.prorido.com/product/tempo-traveller/",
        luggage: "6 medium + 6 small"
    },
    "force urbania": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/ForceUrbania.png",
        product_url: "https://www.prorido.com/product/force-urbania/",
        luggage: "6 medium + 6 small"
    },
    "premium coach": {
        image: "https://www.prorido.com/wp-content/uploads/2025/05/PremiumCoach25Seater.png",
        product_url: "https://www.prorido.com/product/premium-coach-25-seater/",
        luggage: "12+ large total"
    },
    "premium bus 21 seater": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/PremiumBus21seaterwithotilets.webp",
        product_url: "https://www.prorido.com/product/premium-bus-21-seater/",
        luggage: "10+ large total"
    },
    "premium bus 50 seater": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/PremiumBus50Seater.webp",
        product_url: "https://www.prorido.com/product/premium-bus-50-seater/",
        luggage: "18+ large total"
    },
    "premium bus 33 sleeper": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/PremiumBus33sleeper.webp",
        product_url: "https://www.prorido.com/product/premium-bus-33-sleeper/",
        luggage: "15+ large total"
    },
    "sleeper coach 33 seater": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/SleeperCoach33seater.webp",
        product_url: "https://www.prorido.com/product/sleeper-coach-33-seater/",
        luggage: "15+ large total"
    },
    "volvo bus 55 seater": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Volvobus55Seater.webp",
        product_url: "https://www.prorido.com/product/volvo-bus-55-seater/",
        luggage: "20+ large total"
    },
    "volvo bus 52 seater": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Volvobus52Seater.webp",
        product_url: "https://www.prorido.com/product/volvo-bus-52-seater/",
        luggage: "20+ large total"
    },
    "volvo bus 45 seater": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Volvobus45Seater.webp",
        product_url: "https://www.prorido.com/product/volvo-bus-45-seater/",
        luggage: "18+ large total"
    },
    "premium bus 40 seater": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/PremiumBus40Seater.webp",
        product_url: "https://www.prorido.com/product/premium-bus-40-seater/",
        luggage: "16+ large total"
    },
    "premium bus 45 seater": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/PremiumBus45Seater.webp",
        product_url: "https://www.prorido.com/product/premium-bus-45-seater/",
        luggage: "18+ large total"
    },
    "lexus lx570": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Lexus-ES-300H_F3QVView-1.png",
        product_url: "https://www.prorido.com/product/lexus-lx570/",
        luggage: "4 medium + 3 small"
    },
    "bentley": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/RollsRoyce.webp",
        product_url: "https://www.prorido.com/product/bentley-flying-spur/",
        luggage: "3 medium + 3 small"
    },
    "byd": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/BMW_i4__electric.png",
        product_url: "https://www.prorido.com/product/byd-ev/",
        luggage: "3 medium + 2 small"
    },
    "olectra": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/PremiumBus40Seater.webp",
        product_url: "https://www.prorido.com/product/olectra-x2-electric-bus/",
        luggage: "16+ large total"
    },
    "scania": {
        image: "https://www.prorido.com/wp-content/uploads/2026/02/Volvobus55Seater.webp",
        product_url: "https://www.prorido.com/product/scania-luxury-coach/",
        luggage: "20+ large total"
    }
};

// 8 Fleet Segments Classifier
const determineSegment = (fullName = '', category = '', fuel_type = '', brand = '') => {
    const nameLower = (fullName || '').toLowerCase();
    const catLower = (category || '').toLowerCase();
    const brandLower = (brand || '').toLowerCase();
    const fuelLower = (fuel_type || '').toLowerCase();

    // 8. Electric Sedan / SUV / Bus
    if (
        fuelLower.includes("electric") ||
        nameLower.includes("electric") ||
        nameLower.includes("ev") ||
        nameLower.includes("eqs") ||
        nameLower.includes("i4") ||
        nameLower.includes("i7") ||
        nameLower.includes("ix") ||
        nameLower.includes("byd") ||
        nameLower.includes("olectra") ||
        nameLower.includes("cyberster")
    ) {
        return {
            id: 'electric-ev',
            name: 'Electric Sedan / SUV / Bus'
        };
    }

    // 1. Ultra Luxury Sedan / SUV (Rolls Royce, Lexus LX570, Bentley)
    if (
        nameLower.includes("rolls royce") ||
        nameLower.includes("ghost") ||
        nameLower.includes("phantom") ||
        nameLower.includes("bentley") ||
        nameLower.includes("flying spur") ||
        nameLower.includes("bentayga") ||
        nameLower.includes("lx570") ||
        nameLower.includes("lx600") ||
        (brandLower.includes("lexus") && (nameLower.includes("lx") || nameLower.includes("570")))
    ) {
        return {
            id: 'ultra-luxury',
            name: 'Ultra Luxury Sedan / SUV'
        };
    }

    // 2. Mid-Range Luxury Sedan / SUV (Maybach, Range Rovers, G Wagon, Defender)
    if (
        nameLower.includes("maybach") ||
        nameLower.includes("defender") ||
        nameLower.includes("g 400") ||
        nameLower.includes("g wagon") ||
        nameLower.includes("g-wagon") ||
        nameLower.includes("range rover") ||
        nameLower.includes("velar") ||
        nameLower.includes("evoque") ||
        nameLower.includes("land cruiser")
    ) {
        return {
            id: 'mid-luxury',
            name: 'Mid-Range Luxury Sedan / SUV'
        };
    }

    // 4. Luxury Coaches / Bus (Mercedes, Scania, Volvo)
    if (
        catLower.includes("bus") ||
        catLower.includes("coach") ||
        nameLower.includes("volvo bus") ||
        nameLower.includes("premium bus") ||
        nameLower.includes("coach") ||
        nameLower.includes("scania") ||
        nameLower.includes("seater bus") ||
        nameLower.includes("sleeper")
    ) {
        return {
            id: 'luxury-coach',
            name: 'Luxury Coaches / Bus'
        };
    }

    // 3. Luxury Van & Commuters (Mercedes V Class, Toyota Vellfire, MG M9)
    if (
        nameLower.includes("v class") ||
        nameLower.includes("v-class") ||
        nameLower.includes("vellfire") ||
        nameLower.includes("mg m9") ||
        nameLower.includes("alphard") ||
        nameLower.includes("urbania") ||
        nameLower.includes("vip commuter") ||
        nameLower.includes("tempo traveller") ||
        catLower.includes("van") ||
        catLower.includes("tempo")
    ) {
        return {
            id: 'luxury-van',
            name: 'Luxury Van & Commuters'
        };
    }

    // 5. Executive Luxury Sedan / SUV (Mercedes S Class/ E Class, GLE / GLS, BMW X7 / X5)
    if (
        nameLower.includes("s class") ||
        nameLower.includes("s-class") ||
        nameLower.includes("e class") ||
        nameLower.includes("e-class") ||
        nameLower.includes("c class") ||
        nameLower.includes("c 300") ||
        nameLower.includes("gls") ||
        nameLower.includes("gle") ||
        nameLower.includes("bmw 7") ||
        nameLower.includes("bmw 5") ||
        nameLower.includes("bmw x5") ||
        nameLower.includes("bmw x7") ||
        nameLower.includes("audi a8") ||
        nameLower.includes("audi a6") ||
        nameLower.includes("audi a4") ||
        nameLower.includes("audi q7") ||
        nameLower.includes("audi q8") ||
        nameLower.includes("jaguar") ||
        nameLower.includes("lexus es") ||
        nameLower.includes("volvo s60") ||
        nameLower.includes("maserati") ||
        nameLower.includes("porshe") ||
        nameLower.includes("porsche") ||
        catLower.includes("luxury")
    ) {
        return {
            id: 'executive-luxury',
            name: 'Executive Luxury Sedan / SUV'
        };
    }

    // 6. Premium Sedan / SUV (Fortuner, Camry, Kia Carnival, Hycross)
    if (
        nameLower.includes("fortuner") ||
        nameLower.includes("camry") ||
        nameLower.includes("carnival") ||
        nameLower.includes("hycross") ||
        nameLower.includes("innova crysta") ||
        nameLower.includes("innova") ||
        nameLower.includes("invicto") ||
        nameLower.includes("xuv700") ||
        nameLower.includes("mini cooper")
    ) {
        return {
            id: 'premium',
            name: 'Premium Sedan / SUV'
        };
    }

    // 7. Standard Sedan / SUV (Amaze, City, Ciaz - fallback)
    return {
        id: 'standard',
        name: 'Standard Sedan / SUV'
    };
};

// Robust CSV Line Parser
const parseCsv = (csv) => {
    const lines = csv.trim().split("\n");
    let headers = null;
    const rows = [];

    for (let i = 0; i < lines.length; i++) {
        const rawLine = lines[i].trim();
        if (!rawLine) continue;

        const values = [];
        let current = "";
        let inQuotes = false;

        for (let j = 0; j < rawLine.length; j++) {
            const char = rawLine[j];
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                values.push(current.trim());
                current = "";
            } else {
                current += char;
            }
        }
        values.push(current.trim());

        // Header detection
        if (values[0] === "id" && values[1] === "name") {
            headers = values.map(h => h.trim());
            continue;
        }

        if (!headers) continue;

        // Skip rows without valid numeric id or vehicle name
        if (!values[0] || isNaN(values[0]) || !values[1]) continue;

        const row = {};
        headers.forEach((h, idx) => {
            if (h) row[h] = values[idx] || "";
        });
        rows.push(row);
    }
    return rows;
};

const parseNum = (val, defaultVal = 0) => {
    if (!val || val === "#REF!" || val === "null" || isNaN(val)) return defaultVal;
    const cleaned = String(val).replace(/[^0-9.]/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? defaultVal : parsed;
};

const formatCarDocument = (item) => {
    let brand = item.brand ? item.brand.trim() : "GoRido";
    let fullName = item.name ? item.name.trim() : "";
    let cleanName = fullName.replace(/\s*\([^)]*\)/g, '').trim(); // Strip city tag like (HYD), (BLR)
    let model = fullName;

    if (brand && cleanName.toLowerCase().startsWith(brand.toLowerCase())) {
        model = cleanName.slice(brand.length).trim();
    } else {
        model = cleanName;
    }
    if (!model) model = fullName || brand;

    let category = item.category ? item.category.trim() : "Sedan";

    // Seating capacity
    let seatingCapacity = 4;
    let seatingStr = item.seating ? String(item.seating).trim() : "4";
    if (seatingStr) {
        const seatMatches = seatingStr.match(/\d+/g);
        if (seatMatches && seatMatches.length > 0) {
            seatingCapacity = parseInt(seatMatches[seatMatches.length - 1], 10);
        }
    }

    // Match image and metadata from asset dictionary
    const lookupKey = cleanName.toLowerCase();
    const matchedAssetKey = Object.keys(vehicleAssets).find(k => lookupKey.includes(k) || k.includes(lookupKey));
    const assetMeta = matchedAssetKey ? vehicleAssets[matchedAssetKey] : null;

    let image = assetMeta?.image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800";
    let productUrl = assetMeta?.product_url || "";
    let luggageStr = assetMeta?.luggage || (category === "Sedan" ? "2 medium + 2 small" : category === "SUV" ? "4 medium + 3 small" : "6+ large");
    
    let baggageCapacity = 2;
    const luggageMatch = luggageStr.match(/\d+/);
    if (luggageMatch) {
        baggageCapacity = parseInt(luggageMatch[0], 10);
    }

    // Fuel Type & Transmission
    let fuel_type = "Petrol";
    let transmission = "Automatic";

    const nameLower = fullName.toLowerCase();
    const catLower = category.toLowerCase();
    if (nameLower.includes("electric") || nameLower.includes("ev") || catLower.includes("electric")) {
        fuel_type = "Electric";
    } else if (nameLower.includes("diesel") || catLower.includes("bus") || catLower.includes("van") || brand.toLowerCase() === "volvo") {
        fuel_type = "Diesel";
    } else if (nameLower.includes("hybrid") || nameLower.includes("h")) {
        fuel_type = "Hybrid";
    } else if (nameLower.includes("cng")) {
        fuel_type = "CNG / Petrol";
    }

    if (catLower.includes("bus") || catLower.includes("tempo")) {
        transmission = "Manual";
    }

    // Pricing Fields from CSV
    const airportBasePrice = parseNum(item.airport, 2985);
    const cityBasePrice1 = parseNum(item['city_8/80'], 2800);
    const cityBasePrice2 = parseNum(item['city_10/100'], 3640);
    const cityBasePrice3 = parseNum(item['city_12/120'], 4480);
    const cityFullDayPrice = parseNum(item.city_FD, 5400);
    const outstationBasePrice = parseNum(item.outstation, 5400);

    const driverAllowanceDay = parseNum(item['Day DA'], 500);
    const driverAllowanceNight = parseNum(item['Night DA'], 500);
    const extraHourRate = parseNum(item['extra/hr'], 240);
    const extraKmRate = parseNum(item['extra/km'], 18);
    const waitingPerHour = parseNum(item.waiting_per_hour, 240);

    const airportIncludedKm = parseNum(item.airport_included_km, 50);
    const airportIncludedHours = parseNum(item.airport_included_hours, 2);
    const cityIncludedKm1 = parseNum(item.city_included_km_1, 80);
    const cityIncludedHours1 = parseNum(item.city_included_hours_1, 8);
    const cityIncludedKm2 = parseNum(item.city_included_km_2, 100);
    const cityIncludedHours2 = parseNum(item.city_included_hours_2, 10);
    const cityIncludedKm3 = parseNum(item.city_included_km_3, 120);
    const cityIncludedHours3 = parseNum(item.city_included_hours_3, 12);
    const cityFullDayKm = parseNum(item.city_full_day_km, 300);
    const outstationIncludedKm = parseNum(item.outstation_included_km, 300);
    const outstationIncludedHours = parseNum(item.outstation_included_hours, 24);

    const startingFrom = Math.min(airportBasePrice, cityBasePrice1) || airportBasePrice;
    const pricePerDay = cityFullDayPrice || outstationBasePrice || startingFrom;

    // Includes & Excludes
    const includes = item.includes ? item.includes.split(",").map(f => f.replace(/"/g, '').trim()).filter(Boolean) : ["Driver Charges", "Fuel"];
    const excludes = item.excludes ? item.excludes.split(",").map(f => f.replace(/"/g, '').trim()).filter(Boolean) : ["Toll", "Parking Charges", "State Permit", "Taxes"];

    const features = Array.from(new Set([
        ...includes,
        "Air Conditioning",
        "Verified Professional Chauffeur",
        "24/7 Support & Roadside Assistance",
        "Sanitized Premium Interiors"
    ])).filter(Boolean);

    const locations = ["Delhi", "Mumbai", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad", "Pune"];
    const location = locations[parseInt(item.id || "0", 10) % locations.length];

    const segmentInfo = determineSegment(fullName, category, fuel_type, brand);

    return {
        brand: brand,
        model: model,
        name: fullName,
        image: image,
        year: 2024,
        category: category,
        segment: segmentInfo.id,
        segment_name: segmentInfo.name,
        seating: seatingStr,
        seating_capacity: seatingCapacity,
        luggage: luggageStr,
        baggage_capacity: baggageCapacity,
        fuel_type: fuel_type,
        transmission: transmission,
        
        pricePerDay: pricePerDay,
        pricePerKm: extraKmRate,
        baseFare: airportBasePrice,
        starting_from: startingFrom,
        product_url: productUrl,

        airport_base_price: airportBasePrice,
        city_base_price_1: cityBasePrice1,
        city_base_price_2: cityBasePrice2,
        city_base_price_3: cityBasePrice3,
        city_full_day_price: cityFullDayPrice,
        outstation_base_price: outstationBasePrice,

        extra_km_rate: extraKmRate,
        extra_hour_rate: extraHourRate,
        waiting_per_hour: waitingPerHour,
        driver_allowance_day: driverAllowanceDay,
        driver_allowance_night: driverAllowanceNight,

        airport_included_km: airportIncludedKm,
        airport_included_hours: airportIncludedHours,
        city_included_km_1: cityIncludedKm1,
        city_included_hours_1: cityIncludedHours1,
        city_included_km_2: cityIncludedKm2,
        city_included_hours_2: cityIncludedHours2,
        city_included_km_3: cityIncludedKm3,
        city_included_hours_3: cityIncludedHours3,
        city_full_day_km: cityFullDayKm,
        outstation_included_km: outstationIncludedKm,
        outstation_included_hours: outstationIncludedHours,

        includes: includes,
        excludes: excludes,
        location: location,
        description: `Experience luxury and peace of mind with our chauffeur-driven ${fullName} (${category}, Seating: ${seatingStr}) across India. Fixed transparent tariffs, airport transfers, city packages and outstation journeys.`,
        features: features,
        isAvailable: true,
        isAvaliable: true
    };
};

export const seedAllFleet = async (shouldExit = true) => {
    try {
        await connectDB();
        console.log("Connected to MongoDB for fleet seeding...");

        // Load CSV content from disk file
        const diskPath = path.resolve(__dirname, "../Pricing Details GoRido_Final v1_11092026_Printable-fleet.csv");
        if (!fs.existsSync(diskPath)) {
            throw new Error(`Fleet CSV file not found at: ${diskPath}`);
        }

        const csvContent = fs.readFileSync(diskPath, "utf-8");
        console.log("Loaded fleet CSV from disk:", diskPath);

        const parsedRows = parseCsv(csvContent);
        console.log(`Parsed ${parsedRows.length} vehicles from CSV.`);

        if (parsedRows.length === 0) {
            throw new Error("No vehicle rows parsed from CSV!");
        }

        // 1. Delete all previous cars (as user confirmed: "replaced entirely")
        const deleted = await Car.deleteMany({});
        console.log(`Deleted ${deleted.deletedCount} previous car documents from database.`);

        // 2. Format into Car documents
        const carDocuments = parsedRows.map(formatCarDocument);

        // 3. Insert new fleet
        const inserted = await Car.insertMany(carDocuments);
        console.log(`Successfully inserted all ${inserted.length} vehicles into GoRido fleet!`);

        if (shouldExit) process.exit(0);
        return inserted.length;
    } catch (error) {
        console.error("Fleet seeding error:", error);
        if (shouldExit) process.exit(1);
        throw error;
    }
};

// If executed directly from CLI
if (process.argv[1] && process.argv[1].endsWith("seedFleet.js")) {
    seedAllFleet();
}
