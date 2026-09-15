// Precomputed road distances (in km) between major Indian cities for instant, offline dynamic pricing calculations

const DISTANCE_MATRIX = {
  // Delhi Connections
  'delhi-agra': 230,
  'delhi-jaipur': 280,
  'delhi-chandigarh': 250,
  'delhi-dehradun': 255,
  'delhi-haridwar': 225,
  'delhi-rishikesh': 245,
  'delhi-shimla': 345,
  'delhi-manali': 535,
  'delhi-amritsar': 450,
  'delhi-lucknow': 550,
  'delhi-varanasi': 820,
  'delhi-kanpur': 490,
  'delhi-gwalior': 350,
  'delhi-mathura': 160,
  'delhi-nainital': 310,
  'delhi-mussoorie': 290,
  'delhi-ludhiana': 315,
  'delhi-gurgaon': 35,
  'delhi-noida': 25,
  'delhi-faridabad': 35,
  'delhi-ghaziabad': 30,

  // Mumbai Connections
  'mumbai-pune': 150,
  'mumbai-nashik': 170,
  'mumbai-shirdi': 245,
  'mumbai-surat': 285,
  'mumbai-ahmedabad': 530,
  'mumbai-vadodara': 415,
  'mumbai-goa': 585,
  'mumbai-lonavala': 85,
  'mumbai-mahabaleshwar': 260,
  'mumbai-aurangabad': 370,
  'mumbai-kolhapur': 380,
  'mumbai-nagpur': 825,
  'mumbai-indore': 590,

  // Bengaluru Connections
  'bengaluru-mysore': 145,
  'bengaluru-coimbatore': 365,
  'bengaluru-chennai': 350,
  'bengaluru-hyderabad': 570,
  'bengaluru-ooty': 275,
  'bengaluru-mangalore': 350,
  'bengaluru-kochi': 535,
  'bengaluru-puducherry': 310,
  'bengaluru-tirupati': 250,
  'bengaluru-hubli': 410,
  'bengaluru-goa': 560,
  'bengaluru-kodaikanal': 465,

  // Chennai Connections
  'chennai-puducherry': 150,
  'chennai-tirupati': 135,
  'chennai-bengaluru': 350,
  'chennai-coimbatore': 505,
  'chennai-madurai': 460,
  'chennai-trichy': 330,
  'chennai-salem': 345,
  'chennai-hyderabad': 630,
  'chennai-vijayawada': 450,

  // Hyderabad Connections
  'hyderabad-vijayawada': 275,
  'hyderabad-warangal': 150,
  'hyderabad-visakhapatnam': 620,
  'hyderabad-tirupati': 555,
  'hyderabad-nagpur': 500,
  'hyderabad-pune': 560,
  'hyderabad-guntur': 270,

  // Kolkata Connections
  'kolkata-durgapur': 170,
  'kolkata-asansol': 215,
  'kolkata-siliguri': 560,
  'kolkata-darjeeling': 625,
  'kolkata-puri': 500,
  'kolkata-bhubaneswar': 440,
  'kolkata-ranchi': 410,
  'kolkata-jamshedpur': 285,
  'kolkata-patna': 585,

  // Dehradun Connections
  'dehradun-mussoorie': 35,
  'dehradun-rishikesh': 45,
  'dehradun-haridwar': 55,
  'dehradun-delhi': 255,
  'dehradun-chandigarh': 170,
  'dehradun-shimla': 230,
  'dehradun-nainital': 285,

  // Chandigarh Connections
  'chandigarh-shimla': 115,
  'chandigarh-manali': 305,
  'chandigarh-dharamshala': 245,
  'chandigarh-amritsar': 230,
  'chandigarh-ludhiana': 100,
  'chandigarh-jalandhar': 155,

  // Jaipur Connections
  'jaipur-udaipur': 395,
  'jaipur-jodhpur': 335,
  'jaipur-agra': 240,
  'jaipur-ajmer': 135,
  'jaipur-delhi': 280,

  // Ahmedabad Connections
  'ahmedabad-vadodara': 110,
  'ahmedabad-surat': 265,
  'ahmedabad-rajkot': 215,
  'ahmedabad-udaipur': 260,
  'ahmedabad-bhavnagar': 175,
  'ahmedabad-jamnagar': 300,

  // Pune Connections
  'pune-shirdi': 205,
  'pune-nashik': 210,
  'pune-mahabaleshwar': 120,
  'pune-lonavala': 65,
  'pune-kolhapur': 235,
  'pune-solapur': 250,
  'pune-goa': 450,

  // Indore Connections
  'indore-bhopal': 195,
  'indore-ujjain': 55,
  'indore-gwalior': 500,
  'indore-jabalpur': 505,

  // Lucknow Connections
  'lucknow-kanpur': 85,
  'lucknow-ayodhya': 135,
  'lucknow-varanasi': 310,
  'lucknow-prayagraj': 200,
  'lucknow-agra': 335,

  // Kochi Connections
  'kochi-trivandrum': 205,
  'kochi-calicut': 180,
  'kochi-thrissur': 80,
  'kochi-kollam': 140,
  'kochi-munnar': 130,
  'kochi-alleppey': 55,
};

function normalizeCity(cityStr) {
  if (!cityStr) return '';
  const s = cityStr.toLowerCase().trim();
  if (s.includes('delhi') || s.includes('ncr')) return 'delhi';
  if (s.includes('mumbai') || s.includes('bombay')) return 'mumbai';
  if (s.includes('bengaluru') || s.includes('bangalore')) return 'bengaluru';
  if (s.includes('chennai') || s.includes('madras')) return 'chennai';
  if (s.includes('hyderabad')) return 'hyderabad';
  if (s.includes('kolkata') || s.includes('calcutta')) return 'kolkata';
  if (s.includes('pune')) return 'pune';
  if (s.includes('ahmedabad')) return 'ahmedabad';
  if (s.includes('jaipur')) return 'jaipur';
  if (s.includes('chandigarh')) return 'chandigarh';
  if (s.includes('dehradun')) return 'dehradun';
  if (s.includes('lucknow')) return 'lucknow';
  if (s.includes('kanpur')) return 'kanpur';
  if (s.includes('indore')) return 'indore';
  if (s.includes('bhopal')) return 'bhopal';
  if (s.includes('surat')) return 'surat';
  if (s.includes('vadodara') || s.includes('baroda')) return 'vadodara';
  if (s.includes('agra')) return 'agra';
  if (s.includes('varanasi') || s.includes('kashi') || s.includes('banaras')) return 'varanasi';
  if (s.includes('amritsar')) return 'amritsar';
  if (s.includes('udaipur')) return 'udaipur';
  if (s.includes('jodhpur')) return 'jodhpur';
  if (s.includes('kochi') || s.includes('cochin')) return 'kochi';
  if (s.includes('thiruvananthapuram') || s.includes('trivandrum')) return 'trivandrum';
  if (s.includes('coimbatore')) return 'coimbatore';
  if (s.includes('goa')) return 'goa';
  if (s.includes('rishikesh')) return 'rishikesh';
  if (s.includes('haridwar')) return 'haridwar';
  if (s.includes('shimla')) return 'shimla';
  if (s.includes('manali')) return 'manali';
  if (s.includes('mysore') || s.includes('mysuru')) return 'mysore';
  if (s.includes('puducherry') || s.includes('pondicherry')) return 'puducherry';
  if (s.includes('visakhapatnam') || s.includes('vizag')) return 'visakhapatnam';
  if (s.includes('patna')) return 'patna';
  if (s.includes('bhubaneswar')) return 'bhubaneswar';
  if (s.includes('guwahati')) return 'guwahati';
  if (s.includes('ranchi')) return 'ranchi';
  if (s.includes('ayodhya')) return 'ayodhya';
  if (s.includes('prayagraj') || s.includes('allahabad')) return 'prayagraj';
  if (s.includes('gurgaon') || s.includes('gurugram')) return 'gurgaon';
  if (s.includes('noida')) return 'noida';
  return s.split(' ')[0].replace(/[^a-z]/g, '');
}

/**
 * Returns estimated highway road distance between two locations in km.
 * Falls back to 200 km if route is not in precomputed table.
 */
export function getEstimatedDistance(fromLocation, toLocation) {
  const from = normalizeCity(fromLocation);
  const to = normalizeCity(toLocation);

  if (!from || !to || from === to) {
    return 40; // Default local / intra-city km
  }

  const key1 = `${from}-${to}`;
  const key2 = `${to}-${from}`;

  if (DISTANCE_MATRIX[key1]) return DISTANCE_MATRIX[key1];
  if (DISTANCE_MATRIX[key2]) return DISTANCE_MATRIX[key2];

  // Reasonable fallback for intercity routes not specifically paired
  return 220;
}

export default {
  DISTANCE_MATRIX,
  getEstimatedDistance
};
