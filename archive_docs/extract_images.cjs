const fs = require('fs');

// Extract city images
const cityContent = fs.readFileSync('client/src/data/citiesData.js', 'utf8');
const cityMatches = [...cityContent.matchAll(/"id":\s*"([^"]+)"[\s\S]*?"name":\s*"([^"]+)"[\s\S]*?"image":\s*"([^"]+)"/g)];
const cities = cityMatches.map(m => ({ id: m[1], name: m[2], image: m[3] }));
fs.writeFileSync('cities_images.json', JSON.stringify(cities, null, 2));
console.log('Total cities:', cities.length);

// Extract airport images
const airportContent = fs.readFileSync('client/src/data/airportsData.js', 'utf8');
const airportMatches = [...airportContent.matchAll(/"id":\s*"([^"]+)"[\s\S]*?"name":\s*"([^"]+)"[\s\S]*?"city":\s*"([^"]+)"[\s\S]*?"image":\s*"([^"]+)"/g)];
const airports = airportMatches.map(m => ({ id: m[1], name: m[2], city: m[3], image: m[4] }));
fs.writeFileSync('airports_images.json', JSON.stringify(airports, null, 2));
console.log('Total airports:', airports.length);
