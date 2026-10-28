// Car-specific selling points shared by the fleet page and the car cards

/** "Toyota VIP Commuter (HYD)" → "Toyota Commuter": no duplicate brand names, city tags or sales words */
export const cleanCarName = (car) => {
  if (!car) return '';
  const brand = (car?.brand || '').trim();
  let rawModel = (car?.model || car?.name || '').trim();

  // Strip city tags e.g. (HYD), (DEL), marketing words, and seating counts (e.g. 10 Seater, 19 Seater)
  rawModel = rawModel
    .replace(/\s*\([A-Z0-9]{3,4}\)/gi, '')
    .replace(/\bVIP\s+/gi, '')
    .replace(/\b\d+\s*seaters?\b/gi, '')
    .replace(/\b\d+\s*str\b/gi, '')
    .trim();

  // If the model already begins with the brand name (case-insensitive), strip it
  if (brand && rawModel.toLowerCase().startsWith(brand.toLowerCase())) {
    rawModel = rawModel.slice(brand.length).trim();
  }

  // Combine brand and model
  let rawCombined = `${brand} ${rawModel}`.trim() || car?.name || '';
  rawCombined = rawCombined.replace(/\b\d+\s*seaters?\b/gi, '').trim();

  // Enforce clean names for group vehicles
  if (rawCombined.toLowerCase().includes('urbania')) {
    return 'Force Urbania';
  }
  if (rawCombined.toLowerCase().includes('traveller') && rawCombined.toLowerCase().includes('tempo')) {
    rawCombined = rawCombined.replace(/traveller\s+tempo\s+traveller/gi, 'Tempo Traveller');
  }

  // Deduplicate consecutive identical words (e.g. "Swift Swift Dzire" -> "Swift Dzire")
  const tokens = rawCombined.split(/\s+/).filter(Boolean);
  const deduped = [];
  for (let i = 0; i < tokens.length; i++) {
    if (i === 0 || tokens[i].toLowerCase() !== tokens[i - 1].toLowerCase()) {
      deduped.push(tokens[i]);
    }
  }

  return deduped.join(' ');
};

export const getCarComfortUsp = (car) => {
  if (car.comfortUsp) return car.comfortUsp;
  const name = `${car.brand || ''} ${car.model || ''} ${car.name || ''}`.toLowerCase();
  const cat = (car.category || '').toLowerCase();
  const seats = car.seating_capacity || 4;

  if (seats >= 12) return 'Recliner seats and a high roof';
  if (seats >= 9) return 'Room for the whole group and their bags';
  if (name.includes('innova hycross')) return 'Captain seats and AC for every row';
  if (name.includes('crysta') || name.includes('innova')) return 'Captain seats and a smooth highway ride';
  if (name.includes('fortuner')) return 'High Ground Clearance & Command Seating';
  if (name.includes('mercedes') || name.includes('bmw') || name.includes('audi')) return 'Extra comfort for special trips';
  if (name.includes('camry')) return 'Quiet hybrid with a roomy back seat';
  if (name.includes('ertiga') || name.includes('carens') || name.includes('rumion')) return 'Seats 6+1 with room for 3 bags';
  if (name.includes('city') || name.includes('ciaz') || name.includes('verna')) return 'Roomy back seat and big boot';
  if (name.includes('dzire') || name.includes('amaze') || name.includes('aura')) return 'Budget option · upto 4 Passengers and 2 bags';
  if (cat.includes('sedan')) return 'Comfortable back seat for 3';
  if (cat.includes('suv')) return 'High seating and a big boot';
  return 'Everyday value for city and highway';
};

export const getCarIdealFor = (car) => {
  if (car.idealFor) return car.idealFor;
  const name = `${car.brand || ''} ${car.model || ''} ${car.name || ''}`.toLowerCase();
  const cat = (car.category || '').toLowerCase();
  const seats = car.seating_capacity || 4;

  if (seats >= 12) return 'Groups, wedding guests and pilgrimages';
  if (name.includes('crysta') || name.includes('innova') || name.includes('hycross') || name.includes('invicto')) {
    return 'Comfort, big families and outstation trips';
  }
  if (seats >= 7) return 'Big families and hill trips (up to 4 bags)';
  if (name.includes('ertiga') || name.includes('carens') || name.includes('rumion') || seats === 6) {
    return 'Budget travel with more bags (up to 3 bags)';
  }
  if (name.includes('mercedes') || name.includes('bmw') || name.includes('audi') || name.includes('camry')) {
    return 'Weddings, business guests and special occasions';
  }
  if (name.includes('dzire') || name.includes('amaze') || name.includes('aura') || name.includes('etios')) {
    return '2-person rides, budget trips and short trips';
  }
  if (cat.includes('sedan')) return 'Couples, small families and airport runs';
  return 'City rides and budget outstation trips';
};

export const getCarLuggageBags = (car) => {
  if (car.luggage_capacity) return car.luggage_capacity;
  const seats = car.seating_capacity || 4;
  if (seats >= 12) return 10;
  if (seats >= 7) return 4;
  if (seats >= 6) return 3;
  return 2;
};

/** Seats as customers read them: passengers + the driver, e.g. "4+1", "6+1", "7+1" */
export const getSeatLabel = (car) => `${car?.seating_capacity || 4}+1`;
