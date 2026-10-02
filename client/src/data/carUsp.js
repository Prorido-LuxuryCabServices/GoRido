// Car-specific selling points shared by the fleet page and the car cards

/** "Toyota VIP Commuter (HYD)" → "Toyota Commuter": no city tags or sales words in car names */
export const cleanCarName = (car) =>
  `${car?.brand || ''} ${car?.model || ''}`
    .replace(/\s*\([A-Z]{3}\)/g, '')
    .replace(/\bVIP\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();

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
  if (name.includes('ertiga') || name.includes('carens') || name.includes('rumion')) return 'Seats 6 with room for bags';
  if (name.includes('city') || name.includes('ciaz') || name.includes('verna')) return 'Roomy back seat and big boot';
  if (name.includes('dzire') || name.includes('amaze') || name.includes('aura')) return 'Lowest fare · fits 4 people and 2 bags';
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
  if (seats >= 7) return 'Big families, hill trips and lots of luggage';
  if (seats === 6) return 'Small groups and airport runs with bags';
  if (name.includes('mercedes') || name.includes('bmw') || name.includes('audi') || name.includes('camry')) {
    return 'Weddings, business guests and special occasions';
  }
  if (cat.includes('sedan')) return 'Airport runs, couples and small families';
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
