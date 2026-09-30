// Car-specific selling points shared by the fleet page and the car cards

export const getCarComfortUsp = (car) => {
  if (car.comfortUsp) return car.comfortUsp;
  const name = `${car.brand || ''} ${car.model || ''} ${car.name || ''}`.toLowerCase();
  const cat = (car.category || '').toLowerCase();
  const seats = car.seating_capacity || 4;

  if (seats >= 12) return 'Executive Recliner Captain Seats & High Roof';
  if (seats >= 9) return 'Room for the whole group and their bags';
  if (name.includes('innova hycross')) return 'Ottoman Recliners & Panoramic Dual AC';
  if (name.includes('crysta') || name.includes('innova')) return 'Ultra-Smooth Highway Suspension & Captain Seats';
  if (name.includes('fortuner')) return 'High Ground Clearance & Command Seating';
  if (name.includes('mercedes') || name.includes('bmw') || name.includes('audi')) return 'Extra comfort for special trips';
  if (name.includes('camry')) return 'Executive Hybrid Ride & Rear Armrest Controls';
  if (name.includes('ertiga') || name.includes('carens') || name.includes('rumion')) return 'Efficient Family Touring & Generous Legroom';
  if (name.includes('city') || name.includes('ciaz') || name.includes('verna')) return 'Spacious Rear Sofa & Executive Legroom';
  if (name.includes('dzire') || name.includes('amaze') || name.includes('aura')) return 'Lowest fare · fits 4 people and 2 bags';
  if (cat.includes('sedan')) return 'Plush Rear Bench & Smooth Ride';
  if (cat.includes('suv')) return 'Elevated Road View & Large Boot Capacity';
  return 'Everyday value for city and highway';
};

export const getCarIdealFor = (car) => {
  if (car.idealFor) return car.idealFor;
  const name = `${car.brand || ''} ${car.model || ''} ${car.name || ''}`.toLowerCase();
  const cat = (car.category || '').toLowerCase();
  const seats = car.seating_capacity || 4;

  if (seats >= 12) return 'Corporate Groups, Wedding Guests & Pilgrimages';
  if (seats >= 7) return 'Big Families, Hill Station Getaways & Heavy Luggage';
  if (seats === 6) return 'Executive Team Outings & Airport Group Transfers';
  if (name.includes('mercedes') || name.includes('bmw') || name.includes('audi') || name.includes('camry')) {
    return 'Weddings, business guests and special occasions';
  }
  if (cat.includes('sedan')) return 'Airport Runs, Couple Trips & Business Commutes';
  return 'City Rides, Quick Outstation Trips & Budget Travel';
};

export const getCarLuggageBags = (car) => {
  if (car.luggage_capacity) return car.luggage_capacity;
  const seats = car.seating_capacity || 4;
  if (seats >= 12) return 10;
  if (seats >= 7) return 4;
  if (seats >= 6) return 3;
  return 2;
};
