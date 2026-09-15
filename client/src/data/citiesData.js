// Structured data for all 100 cities served by GoRido Pan-India Chauffeur Network
// Includes verified airports, key business/leisure corridors, base transfer fares, regional categories (North, South, East, West, Central), and authentic landmark imagery.

export const allCitiesData = [
  {
    "id": "delhi",
    "name": "Delhi NCR",
    "displayName": "Delhi NCR",
    "state": "National Capital",
    "region": [
      "north",
      "metro",
      "tier1"
    ],
    "badge": "National Capital",
    "airportName": "Indira Gandhi Intl Airport",
    "airportCode": "DEL T1/T2/T3",
    "corridors": "CyberHub Gurugram, Diplomatic Enclave, Noida Expressway",
    "fleet": "BMW 740Li, Mercedes GLS, Audi A6, Fortuner",
    "startingFare": 2985,
    "featured": true,
    "tag": "Metro Hub",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuA4bOkiTubxn70cSoplOMDqza2Oh49Nlz5EATBwX-LQuRnViAHp8m32hkc0aKejpC-kNR2QesJn4UtXetDxK_fYsE-uSl3AyuY89-rQO8SCRCc58xcPIAZY3-R3IPKpik-sGudg9ZX75pruxPhOAIQg77wdOHXIol--5TjlHcurWCfl_wiNn6b3kTUwpypxago9clAwmJFbYC4fwKLb-zL5wa7xhqtLR6DSi6Nb_WT6YLRNXUAWhfs",
    "description": "Flagship executive fleet catering to embassy delegations, multinational HQs, and Delhi-NCR."
  },
  {
    "id": "gurgaon",
    "name": "Gurugram",
    "displayName": "Gurugram",
    "state": "Haryana",
    "region": [
      "north",
      "metro",
      "business"
    ],
    "badge": "Cyber City",
    "airportName": "Indira Gandhi Intl (DEL)",
    "airportCode": "DEL",
    "corridors": "Golf Course Rd, DLF CyberCity, Sohna Rd, Manesar",
    "fleet": "Mercedes E-Class, BMW 5 Series, Innova Hycross",
    "startingFare": 2985,
    "featured": false,
    "tag": "Metro Hub",
    "image": "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=1200&h=800&fit=crop",
    "description": "Executive mobility for Fortune 500 tech hubs, financial centres and luxury condominiums."
  },
  {
    "id": "noida",
    "name": "Noida",
    "displayName": "Noida & Greater Noida",
    "state": "Uttar Pradesh",
    "region": [
      "north",
      "business"
    ],
    "badge": "IT & Tech Hub",
    "airportName": "Noida Intl (Jewar) / DEL",
    "airportCode": "DEL/DXN",
    "corridors": "Noida Expressway, Sector 62, Pari Chowk Greater Noida",
    "fleet": "Toyota Camry, Innova Crysta, Mercedes C-Class",
    "startingFare": 2985,
    "featured": false,
    "tag": "Metro Hub",
    "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&h=800&fit=crop",
    "description": "Seamless transit across media city, industrial zones, and corporate IT parks."
  },
  {
    "id": "chandigarh",
    "name": "Chandigarh",
    "displayName": "Chandigarh Tri-City",
    "state": "Punjab & Haryana",
    "region": [
      "north",
      "tier1",
      "metro"
    ],
    "badge": "The City Beautiful",
    "airportName": "Shaheed Bhagat Singh Intl",
    "airportCode": "IXC",
    "corridors": "IT Park, Mohali Stadium, Panchkula, Himalayan Expressway",
    "fleet": "Mercedes E-Class, Audi A4, Fortuner",
    "startingFare": 2985,
    "featured": true,
    "tag": "Clean City",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuC8xKGIfcWrwNpk10MuVc0dr3GqAp6eY6eEF3z6pw644M2IbW1zrMs_iFYTt4Ig8bMQ6HTiMwYVKK_l03UbGcxrjVEA0uF6bnPc3z1XFvKesF8IinQuP99vvZG1GqnHAy87ew_YUuDjJ1ZjhB1MTCjXiU8LGZHQcKdL81EtVsotxhd4_07K5D7Wk_WepyD8INSfGtLo261bjaJCvIkxMQ0eoKx2jCLdtqFRN4BUWb-2kcNrlLcBs4o",
    "description": "Gatekeeper to Himachal hill retreats and premier tri-city corporate executive mobility."
  },
  {
    "id": "jaipur",
    "name": "Jaipur",
    "displayName": "Jaipur",
    "state": "Rajasthan",
    "region": [
      "north",
      "heritage",
      "tier1"
    ],
    "badge": "The Pink City",
    "airportName": "Jaipur Intl Airport",
    "airportCode": "JAI T1/T2",
    "corridors": "Amer Fort Highway, C-Scheme, Sitapura Industrial Area",
    "fleet": "Rolls Royce Ghost, Mercedes S-Class, Fortuner",
    "startingFare": 2985,
    "featured": true,
    "tag": "Heritage",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCEqRZBu5KKhD4mexBrBIJqZf34t-RGjl0s0x7NGWvfFuWpu77S-rqqj16XbTdFJgvd1QcqPGhsfCDmR9HLA0uzPHoASfrZoHhMboR1iQi_pL7colqFiFtKdPVAwXsjvqT0QPD-09vQU-p1lIYjb8bogJRKwljOeiZZtEBAKChwKPMNJ6LFlWsDa2ejRxa9nNgWvLcBFGOrEpgTvBkxX-fwX0N6XdV1M8eo1t8pONqbQHIXn8XxaRI",
    "description": "Regal convoys for royal destination weddings, international tourists, and luxury palaces."
  },
  {
    "id": "udaipur",
    "name": "Udaipur",
    "displayName": "Udaipur",
    "state": "Rajasthan",
    "region": [
      "north",
      "heritage",
      "leisure"
    ],
    "badge": "City of Lakes",
    "airportName": "Maharana Pratap Airport",
    "airportCode": "UDR",
    "corridors": "Lake Pichola, Fatehsagar Lake, Jagmandir Island Jetty",
    "fleet": "Rolls-Royce Ghost, Mercedes S-Class, Fortuner",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1200&h=800&fit=crop",
    "description": "Elite wedding fleets and lake palace chauffeurs for sovereign celebrations and luxury getaways."
  },
  {
    "id": "jodhpur",
    "name": "Jodhpur",
    "displayName": "Jodhpur",
    "state": "Rajasthan",
    "region": [
      "north",
      "heritage"
    ],
    "badge": "The Blue City",
    "airportName": "Jodhpur Civil Enclave",
    "airportCode": "JDH",
    "corridors": "Umaid Bhawan Palace, Mehrangarh Fort, Mandore",
    "fleet": "Mercedes E-Class, Fortuner, Innova Crysta",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/6a/45/05/6a45055c32104790c13eb7a902436b44.jpg",
    "description": "Historic palace transit and desert safaris backed by vetted, polite royal chauffeurs."
  },
  {
    "id": "amritsar",
    "name": "Amritsar",
    "displayName": "Amritsar",
    "state": "Punjab",
    "region": [
      "north",
      "heritage"
    ],
    "badge": "Golden City",
    "airportName": "Sri Guru Ram Dass Jee Intl",
    "airportCode": "ATQ",
    "corridors": "Golden Temple Heritage Walk, Attari-Wagah Border, Ranjit Avenue",
    "fleet": "Mercedes E-Class, Innova Crysta, Fortuner",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=1200&h=800&fit=crop",
    "description": "Pilgrimage VIP handling, Wagah border protocol escorts, and airport transfers."
  },
  {
    "id": "dehradun",
    "name": "Dehradun",
    "displayName": "Dehradun",
    "state": "Uttarakhand",
    "region": [
      "north",
      "heritage",
      "leisure"
    ],
    "badge": "Doon Valley Hub",
    "airportName": "Jolly Grant Airport",
    "airportCode": "DED",
    "corridors": "Rajpur Road, FRI Heritage, Mussoorie Diversion, Sahastradhara",
    "fleet": "Defender 110, Innova Crysta, Fortuner 4x4",
    "startingFare": 2985,
    "featured": true,
    "tag": "HQ Hub",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBr3Pj6INmykzpd3zNkkMt3ZytXUqVg3BbiBs-KyshtmwCtfXnzboG9j27qyD-42mWKc-qOG38TddSAZ6CQsD7HawKzVqaCskBZ95OE7w2Pmgnn8ThnRjlN3gJ7UBrVxq_gdcWhoD4KC--zUiZgtaW-GO5IJNu0aW_iuExeD7cEWHeFDviOBIVTG6l5dBqayfm-79mSc48AMBv57d4jEs3vRw0FBtDAGaGwVeSLx3j2x0-vOx--XTo",
    "description": "GoRido operating headquarters. Mountain-trained drivers serving Mussoorie, Rishikesh, and Char Dham."
  },
  {
    "id": "haridwar",
    "name": "Haridwar",
    "displayName": "Haridwar",
    "state": "Uttarakhand",
    "region": [
      "north",
      "heritage"
    ],
    "badge": "Gateway to the Gods",
    "airportName": "Jolly Grant Dehradun (DED)",
    "airportCode": "DED",
    "corridors": "Har Ki Pauri, SIDCUL Industrial Area, Delhi-Haridwar Highway",
    "fleet": "Innova Hycross, Ertiga, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?q=80&w=1200&h=800&fit=crop",
    "description": "Sacred Ganges pilgrimage transfers and SIDCUL industrial corporate travel."
  },
  {
    "id": "rishikesh",
    "name": "Rishikesh",
    "displayName": "Rishikesh",
    "state": "Uttarakhand",
    "region": [
      "north",
      "leisure"
    ],
    "badge": "Yoga Capital",
    "airportName": "Jolly Grant Dehradun (DED)",
    "airportCode": "DED",
    "corridors": "Tapovan Luxury Ashrams, Shivpuri Rafting Camps, Neelkanth Highway",
    "fleet": "Innova Crysta, Fortuner 4x4, Force Urbania",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://i.pinimg.com/originals/49/a1/09/49a109f02bb7494834ee155fc09f57f9.jpg",
    "description": "Luxury wellness retreats, Himalayan expeditions, and adventure resort transfers."
  },
  {
    "id": "shimla",
    "name": "Shimla",
    "displayName": "Shimla",
    "state": "Himachal Pradesh",
    "region": [
      "north",
      "leisure"
    ],
    "badge": "Queen of Hills",
    "airportName": "Jubbarhatti Airport / IXC Link",
    "airportCode": "SLV/IXC",
    "corridors": "The Mall Road, Kufri Luxury Resorts, Mashobra Woods",
    "fleet": "Toyota Fortuner 4x4, Innova Crysta, Scorpio-N",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1597074866923-dc0589150358?q=80&w=1200&h=800&fit=crop",
    "description": "All-weather mountain chauffeurs for luxury Himalayan retreats and Chandigarh corridors."
  },
  {
    "id": "manali",
    "name": "Manali",
    "displayName": "Manali & Solang",
    "state": "Himachal Pradesh",
    "region": [
      "north",
      "leisure"
    ],
    "badge": "Himalayan Gateway",
    "airportName": "Bhuntar Kullu (KUU)",
    "airportCode": "KUU",
    "corridors": "Solang Valley, Atal Tunnel Highway, Old Manali",
    "fleet": "Fortuner 4x4, Innova Crysta, Force Urbania 4x4",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&h=800&fit=crop",
    "description": "Snow-equipped 4x4 luxury SUVs traversing Atal Tunnel and Rohtang Pass."
  },
  {
    "id": "dharamshala",
    "name": "Dharamshala",
    "displayName": "Dharamshala & McLeodganj",
    "state": "Himachal Pradesh",
    "region": [
      "north",
      "leisure"
    ],
    "badge": "Little Lhasa",
    "airportName": "Gaggal Kangra Airport",
    "airportCode": "DHM",
    "corridors": "McLeodganj Temple Road, HPCA Stadium, Kangra Valley",
    "fleet": "Innova Crysta, Fortuner, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1200&h=800&fit=crop",
    "description": "Tibetan spiritual retreat transfers and international cricket stadium transit."
  },
  {
    "id": "agra",
    "name": "Agra",
    "displayName": "Agra",
    "state": "Uttar Pradesh",
    "region": [
      "north",
      "heritage"
    ],
    "badge": "Taj Heritage Hub",
    "airportName": "Kheria Air Force Station",
    "airportCode": "AGR",
    "corridors": "Taj Mahal VIP Gate, Yamuna Expressway, Fatehabad Road",
    "fleet": "Mercedes E-Class, BMW 5 Series, Innova Crysta",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&h=800&fit=crop",
    "description": "Seamless Golden Triangle day tours from Delhi with verified heritage chauffeurs."
  },
  {
    "id": "varanasi",
    "name": "Varanasi",
    "displayName": "Varanasi (Kashi)",
    "state": "Uttar Pradesh",
    "region": [
      "north",
      "heritage"
    ],
    "badge": "Eternal Spiritual Capital",
    "airportName": "Lal Bahadur Shastri Intl",
    "airportCode": "VNS",
    "corridors": "Dashashwamedh Ghat, Kashi Vishwanath Corridor, Sarnath",
    "fleet": "Innova Crysta, Fortuner, Toyota Camry",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/1b/28/55/1b2855bff1078edc3cb9de4174675a96.jpg",
    "description": "VIP temple corridors, Ganga Aarti protocol transit, and airport transfers."
  },
  {
    "id": "lucknow",
    "name": "Lucknow",
    "displayName": "Lucknow",
    "state": "Uttar Pradesh",
    "region": [
      "north",
      "tier1",
      "metro"
    ],
    "badge": "City of Nawabs",
    "airportName": "Chaudhary Charan Singh Intl",
    "airportCode": "LKO T1/T2",
    "corridors": "Gomti Nagar Extension, Hazratganj, Shaheed Path, IT City",
    "fleet": "Mercedes E-Class, Innova Crysta, Fortuner",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBOxqot0zIytpNS4wmlB_6eHbWgHODFU8PZ8vJYd7wmgTZ67uKbf0LFTVf_NXcmA4Rcsv7CVqcy1ltaW3LuovolahVkZznxE3G48HjMWbmmyCTL0SXDsWN7fiH9353RdRl7z4JOQIQvLtj469gacmslyHS7JsCsWQOjwqVz24aCiiqZxj0mhcW8ESSlT6H4pVFFtJGt57DYmZcp5GDl7hA0SxeNq3-nzutl_p653Ar5GO_LFDFui2Y",
    "description": "State secretariat transit, administrative convoys, and nawabi culinary trails."
  },
  {
    "id": "kanpur",
    "name": "Kanpur",
    "displayName": "Kanpur",
    "state": "Uttar Pradesh",
    "region": [
      "north",
      "business"
    ],
    "badge": "Industrial Hub",
    "airportName": "Kanpur Chakeri Airport",
    "airportCode": "KNU",
    "corridors": "Civil Lines, Mall Road, GT Road, Leather Tech Parks",
    "fleet": "Innova Hycross, Ciaz, City",
    "startingFare": 2985,
    "featured": false,
    "tag": "Metro Hub",
    "image": "https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=1200&h=800&fit=crop",
    "description": "Textile and heavy industrial business corridors connected to Lucknow expressway."
  },
  {
    "id": "prayagraj",
    "name": "Prayagraj",
    "displayName": "Prayagraj (Allahabad)",
    "state": "Uttar Pradesh",
    "region": [
      "north",
      "heritage"
    ],
    "badge": "Triveni Sangam",
    "airportName": "Prayagraj Bamrauli Airport",
    "airportCode": "IXD",
    "corridors": "Triveni Sangam Ghats, Civil Lines, High Court Corridor",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/4b/88/81/4b8881830e62979e9b0ed9617519187c.jpg",
    "description": "High Court judicial transit, Mahakumbh sacred bath protocol, and airport links."
  },
  {
    "id": "ayodhya",
    "name": "Ayodhya",
    "displayName": "Ayodhya Dham",
    "state": "Uttar Pradesh",
    "region": [
      "north",
      "heritage"
    ],
    "badge": "Ram Janmabhoomi",
    "airportName": "Maharishi Valmiki Intl",
    "airportCode": "AYJ",
    "corridors": "Ram Mandir Path, Saryu River Ghats, Dharma Path",
    "fleet": "Innova Crysta, Fortuner, Force Urbania",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1579273166152-d725a4e2b755?q=80&w=1200&h=800&fit=crop",
    "description": "VIP pilgrim escorts, darshan protocol vehicles, and direct airport connectivity."
  },
  {
    "id": "mathura",
    "name": "Mathura",
    "displayName": "Mathura & Vrindavan",
    "state": "Uttar Pradesh",
    "region": [
      "north",
      "heritage"
    ],
    "badge": "Brijbhoomi Hub",
    "airportName": "DEL / AGR Link",
    "airportCode": "AGR/DEL",
    "corridors": "Vrindavan ISKCON, Prem Mandir Road, Yamuna Expressway",
    "fleet": "Innova Hycross, Ertiga, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1608958435020-e8a7109ba809?q=80&w=1200&h=800&fit=crop",
    "description": "Devotional temple circuits with calm, vegetarian, English/Hindi fluent chauffeurs."
  },
  {
    "id": "nainital",
    "name": "Nainital",
    "displayName": "Nainital & Bhimtal",
    "state": "Uttarakhand",
    "region": [
      "north",
      "leisure"
    ],
    "badge": "Lake District",
    "airportName": "Pantnagar Airport (PGH)",
    "airportCode": "PGH",
    "corridors": "Mallital, Naini Lake Promenade, Bhowali Corbett Highway",
    "fleet": "Innova Crysta 4x4, Fortuner, Scorpio-N",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://i.pinimg.com/originals/4f/6e/77/4f6e77d1d993bc2e28d65c8f79c4bd48.jpg",
    "description": "Scenic lake district holidays and Jim Corbett jungle safari intercity luxury transfers."
  },
  {
    "id": "mussoorie",
    "name": "Mussoorie",
    "displayName": "Mussoorie",
    "state": "Uttarakhand",
    "region": [
      "north",
      "leisure"
    ],
    "badge": "Queen of the Hills",
    "airportName": "Jolly Grant Dehradun (DED)",
    "airportCode": "DED",
    "corridors": "The Mall, Landour Cantt, Kempty Falls, Cloud's End",
    "fleet": "Defender, Fortuner, Innova Crysta",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&h=800&fit=crop",
    "description": "Luxury heritage hill station chauffeuring with seasoned Himalayan drivers."
  },
  {
    "id": "jammu",
    "name": "Jammu",
    "displayName": "Jammu Tawi",
    "state": "Jammu & Kashmir",
    "region": [
      "north",
      "heritage"
    ],
    "badge": "City of Temples",
    "airportName": "Jammu Civil Enclave",
    "airportCode": "IXJ",
    "corridors": "Katra Vaishno Devi Highway, Gandhi Nagar, Raghunath Bazaar",
    "fleet": "Innova Crysta, Fortuner 4x4, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/3e/06/05/3e060560b11f8f703ea56f4fe2601b2f.jpg",
    "description": "Katra Shri Mata Vaishno Devi Shrine transfers with verified mountain drivers."
  },
  {
    "id": "srinagar",
    "name": "Srinagar",
    "displayName": "Srinagar & Gulmarg",
    "state": "Jammu & Kashmir",
    "region": [
      "north",
      "leisure"
    ],
    "badge": "Paradise on Earth",
    "airportName": "Sheikh ul-Alam Intl",
    "airportCode": "SXR",
    "corridors": "Dal Lake Boulevard, Gulmarg Gondola Road, Pahalgam Valley",
    "fleet": "Toyota Fortuner 4x4, Innova Crysta, Scorpio-N 4x4",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1200&h=800&fit=crop",
    "description": "Winter snow 4x4 transport for Gulmarg skiing resorts and Dal Lake houseboats."
  },
  {
    "id": "ludhiana",
    "name": "Ludhiana",
    "displayName": "Ludhiana",
    "state": "Punjab",
    "region": [
      "north",
      "business"
    ],
    "badge": "Manchester of India",
    "airportName": "Sahnewal Airport / IXC Link",
    "airportCode": "LUH/IXC",
    "corridors": "Ferozepur Road, Industrial Area A/B, Sarabha Nagar",
    "fleet": "Mercedes E-Class, Fortuner, Innova Hycross",
    "startingFare": 2985,
    "featured": false,
    "tag": "Metro Hub",
    "image": "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&h=800&fit=crop",
    "description": "Export industrialists, wedding convoys, and highway connectivity across Punjab."
  },
  {
    "id": "jalandhar",
    "name": "Jalandhar",
    "displayName": "Jalandhar",
    "state": "Punjab",
    "region": [
      "north",
      "business"
    ],
    "badge": "Sports City",
    "airportName": "Adampur Airport (AIP)",
    "airportCode": "AIP",
    "corridors": "Model Town, Leather Complex, GT Road",
    "fleet": "Innova Crysta, Fortuner, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/44/62/f6/4462f691316e0794ee53ed9800311dbf.jpg",
    "description": "NRI visiting families, sports equipment manufacturers, and airport transfers."
  },
  {
    "id": "ghaziabad",
    "name": "Ghaziabad",
    "displayName": "Ghaziabad",
    "state": "Uttar Pradesh",
    "region": [
      "north",
      "metro"
    ],
    "badge": "Gateway of UP",
    "airportName": "Hindon Airport / DEL",
    "airportCode": "HDO/DEL",
    "corridors": "Indirapuram, Raj Nagar Extension, Delhi-Meerut Expressway",
    "fleet": "Innova Hycross, Ertiga, Ciaz",
    "startingFare": 2985,
    "featured": false,
    "tag": "Metro Hub",
    "image": "https://i.pinimg.com/originals/46/18/e1/4618e1f466dbf3e8f281dc0c5c95d161.jpg",
    "description": "Expressway connectivity linking Delhi, Meerut, and Western UP industrial hubs."
  },
  {
    "id": "faridabad",
    "name": "Faridabad",
    "displayName": "Faridabad",
    "state": "Haryana",
    "region": [
      "north",
      "business"
    ],
    "badge": "Manufacturing Hub",
    "airportName": "Indira Gandhi Intl (DEL)",
    "airportCode": "DEL",
    "corridors": "Mathura Road, Sector 15, Surajkund Heritage Corridor",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Metro Hub",
    "image": "https://i.pinimg.com/originals/56/c0/8f/56c08f204c706a4a20d3388f53186d5b.jpg",
    "description": "Automotive engineering and manufacturing corridor with direct airport links."
  },
  {
    "id": "rohtak",
    "name": "Rohtak",
    "displayName": "Rohtak",
    "state": "Haryana",
    "region": [
      "north",
      "business"
    ],
    "badge": "Education & Auto Hub",
    "airportName": "DEL Link",
    "airportCode": "DEL",
    "corridors": "IMT Rohtak, Delhi Road, MDU University",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/a3/44/70/a34470224b1a42576f5a94cd5e8f3722.jpg",
    "description": "Fast intercity transit connecting Haryana industrial corridors to Delhi Airport."
  },
  {
    "id": "bengaluru",
    "name": "Bengaluru",
    "displayName": "Bengaluru",
    "state": "Karnataka",
    "region": [
      "south",
      "metro",
      "tier1"
    ],
    "badge": "Tech Capital",
    "airportName": "Kempegowda Intl Airport",
    "airportCode": "BLR T1 & T2",
    "corridors": "Whitefield, Electronic City, Mysore Expressway, Indiranagar",
    "fleet": "Mercedes S-Class, BMW 7 Series, Innova Hycross",
    "startingFare": 2985,
    "featured": true,
    "tag": "Metro Hub",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuATPoQ6bzzpMLLNRndwdaLEze8TZSQMk9sRtnTIwJug048Upo6o5i9iIS7efkWmNW6LfBZXzx25E7J2KO8eOE011nu6e59mlFaWCSI8XSP8cLaYyIzBz4217rp6F9nJHZunbdwdXEl9J0kVEErcAIP_-FolcHd6I6OnIVM1EBqFHeSVV3vHdKL1Ql8JxxZ-xKdF15iYKiZr1lspYHblBTMKdljtyMzpeCOm1Tms-B_0Qg0zUtb22r8",
    "description": "Dedicated tarmac dispatches, flight tracking, and executive sedans serving Silicon Valley India."
  },
  {
    "id": "chennai",
    "name": "Chennai",
    "displayName": "Chennai",
    "state": "Tamil Nadu",
    "region": [
      "south",
      "metro",
      "tier1"
    ],
    "badge": "Automotive Hub",
    "airportName": "Chennai Intl Airport",
    "airportCode": "MAA T1-T4",
    "corridors": "OMR IT Corridor, Guindy Business District, Sriperumbudur, ECR",
    "fleet": "Mercedes S-Class, Audi A6, Toyota Camry",
    "startingFare": 2985,
    "featured": true,
    "tag": "Metro Hub",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuD9kO5UAh1RhHUwyRkqpTIl3WyVF4JPw2uB6oqxV-XHG2bowZ0tryLXV2Jobt81x6uH0REq4UW50v1PUM4ocUyNXhCllAIXTMeCjV0C69Bv94tFVZ9XP3jT0cZGFO8sJBEZnMeVwPiQoYY-VOsz7pQJldSxJxq6DlnwPam6tA1bBGPpWxo1dblCNJki7B6-U2mVWsnPwATV_rgmUEmrxA4ug1DOaZ-qOwUqPpMwpBi6KzohvV9DbmE",
    "description": "Manufacturing headquarters, coastal luxury escapes along ECR, and consular protocol."
  },
  {
    "id": "hyderabad",
    "name": "Hyderabad",
    "displayName": "Hyderabad",
    "state": "Telangana",
    "region": [
      "south",
      "metro",
      "tier1"
    ],
    "badge": "Cyberabad Hub",
    "airportName": "Rajiv Gandhi Intl Airport",
    "airportCode": "HYD Main",
    "corridors": "HITEC City, Financial District, Jubilee Hills, Gachibowli",
    "fleet": "Mercedes Benz Maybach, BMW X7, Toyota Vellfire",
    "startingFare": 2985,
    "featured": true,
    "tag": "Metro Hub",
    "image": "https://i.pinimg.com/originals/72/c9/bc/72c9bc7cc3bdfe084252528d2be996a2.jpg",
    "description": "Elite corporate transfers connecting aerodrome expressways directly to Financial District."
  },
  {
    "id": "kochi",
    "name": "Kochi",
    "displayName": "Kochi (Cochin)",
    "state": "Kerala",
    "region": [
      "south",
      "tier1",
      "coastal"
    ],
    "badge": "Queen of Arabian Sea",
    "airportName": "Cochin Intl Airport (Solar)",
    "airportCode": "COK T1/T3",
    "corridors": "Willingdon Island, Marine Drive, Infopark Kakkanad, Fort Kochi",
    "fleet": "Mercedes E-Class, Toyota Camry, Innova Crysta",
    "startingFare": 2985,
    "featured": false,
    "tag": "Coastal",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuANAyc0-ZYg_-EQJpzCnBt2F7mXD_FQ9XUirAHm8osWat2TE0sDhzSrdCePiA8GW_EfR94YQPIUiMwIbvO1Gk4i5G1GpxUMFjOKVWJY_HL0uUahDM_YdQU3Is9-tOMwQHMGlI79WRZA_qPhr_8yR6txDf8hjrRp12PinKzdWDbDZFMVvo3zWGazk4Yt2XWABnDBxsqZNfvG6u1r7A_ap4gk5T8UF-DAPWwSqBYClAXjjZhUg-9UUUM",
    "description": "World's first solar airport transfer fleet serving backwaters, tech parks, and colonial luxury."
  },
  {
    "id": "thiruvananthapuram",
    "name": "Thiruvananthapuram",
    "displayName": "Trivandrum",
    "state": "Kerala",
    "region": [
      "south",
      "coastal"
    ],
    "badge": "Capital of Kerala",
    "airportName": "Trivandrum Intl Airport",
    "airportCode": "TRV",
    "corridors": "Technopark, Kowdiar Palace, Kovalam Beach Luxury Resorts",
    "fleet": "Toyota Camry, Innova Hycross, Mercedes E-Class",
    "startingFare": 2985,
    "featured": false,
    "tag": "Coastal",
    "image": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&h=800&fit=crop",
    "description": "Technopark IT delegations and Kovalam cliffside luxury resort chauffeur escorts."
  },
  {
    "id": "coimbatore",
    "name": "Coimbatore",
    "displayName": "Coimbatore",
    "state": "Tamil Nadu",
    "region": [
      "south",
      "business"
    ],
    "badge": "Pump City of Asia",
    "airportName": "Coimbatore Intl Airport",
    "airportCode": "CJB",
    "corridors": "Avinashi Road, TIDEL Park, Pollachi Highway, Race Course",
    "fleet": "Toyota Fortuner, Innova Crysta, Camry",
    "startingFare": 2985,
    "featured": false,
    "tag": "Metro Hub",
    "image": "https://i.pinimg.com/originals/65/71/e7/6571e7642cc2b2b37f0624b13d881463.jpg",
    "description": "Gateway to the Nilgiris (Ooty) with premium textile, healthcare, and engineering mobility."
  },
  {
    "id": "madurai",
    "name": "Madurai",
    "displayName": "Madurai",
    "state": "Tamil Nadu",
    "region": [
      "south",
      "heritage"
    ],
    "badge": "Temple City",
    "airportName": "Madurai Airport",
    "airportCode": "IXM",
    "corridors": "Meenakshi Amman Temple, Bypass Road, Ring Road Corridor",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1200&h=800&fit=crop",
    "description": "Pilgrimage VIP handling and heritage hospitality with polite regional chauffeurs."
  },
  {
    "id": "mysore",
    "name": "Mysuru",
    "displayName": "Mysuru (Mysore)",
    "state": "Karnataka",
    "region": [
      "south",
      "heritage"
    ],
    "badge": "City of Palaces",
    "airportName": "Mysuru Mandakalli Airport",
    "airportCode": "MYQ",
    "corridors": "Mysore Palace, Hebbal Industrial Area, Bengaluru-Mysuru Expressway",
    "fleet": "Mercedes E-Class, Innova Crysta, Fortuner",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=1200&h=800&fit=crop",
    "description": "Fast 75-minute expressway sprint from Bengaluru into royal heritage retreats."
  },
  {
    "id": "visakhapatnam",
    "name": "Visakhapatnam",
    "displayName": "Vizag",
    "state": "Andhra Pradesh",
    "region": [
      "south",
      "coastal"
    ],
    "badge": "City of Destiny",
    "airportName": "Visakhapatnam Intl Airport",
    "airportCode": "VTZ",
    "corridors": "Beach Road, Rushikonda IT Hill, Steel Plant Township",
    "fleet": "Innova Crysta, Fortuner, Ciaz",
    "startingFare": 2985,
    "featured": false,
    "tag": "Port Hub",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuC9_OmbGr3c9TWTOVQlhAvynuU5dfgi1CCi6lmMy-bpEgSfHIa0dqAWSUfASGYDqhN0LTmEP5DA0qoqCFhDzuBoDy9LlN5XK9DbgxPY6HRCOTiJ-WhDJgthAm-Sa0VYx-bUHuY3WydRsPUT-9V1tiGIq2YDaZXn2SCx-mYwPyIU31D3JWWcOenEkKVvEeyANIwLfLgaZmhN6KGWRGwWObnRXZvalRYVkIDeTIBS9UBdzktpsCRUyj4",
    "description": "Eastern Naval Command, port executive delegations, and coastal beachfront resorts."
  },
  {
    "id": "vijayawada",
    "name": "Vijayawada",
    "displayName": "Vijayawada & Amaravati",
    "state": "Andhra Pradesh",
    "region": [
      "south",
      "business"
    ],
    "badge": "Commercial Hub of AP",
    "airportName": "Vijayawada Airport (Gannavaram)",
    "airportCode": "VGA",
    "corridors": "MG Road, Benz Circle, Amaravati Government City",
    "fleet": "Toyota Fortuner, Innova Hycross, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Metro Hub",
    "image": "https://i.pinimg.com/originals/4e/66/d8/4e66d86012aac5a0507768df14fcea65.jpg",
    "description": "Capital region governance transit, commercial trading, and airport express services."
  },
  {
    "id": "mangalore",
    "name": "Mangaluru",
    "displayName": "Mangaluru",
    "state": "Karnataka",
    "region": [
      "south",
      "coastal"
    ],
    "badge": "Coastal Educational Hub",
    "airportName": "Mangaluru Intl Airport (Bajpe)",
    "airportCode": "IXE",
    "corridors": "Panambur Port, Kadri Hills, Udupi Coastal Highway",
    "fleet": "Innova Crysta, Fortuner, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Coastal",
    "image": "https://i.pinimg.com/originals/1a/6a/68/1a6a684340a2e1bbbfa6f97015eca3fd.jpg",
    "description": "Port executives, petrochemical corridor, and scenic coastal road trips to Udupi."
  },
  {
    "id": "kozhikode",
    "name": "Kozhikode",
    "displayName": "Calicut (Kozhikode)",
    "state": "Kerala",
    "region": [
      "south",
      "coastal"
    ],
    "badge": "City of Spices",
    "airportName": "Calicut Intl Airport (CCJ)",
    "airportCode": "CCJ",
    "corridors": "Mavoor Road, Cyberpark, Beach Road, Wayanad Link",
    "fleet": "Innova Crysta, Ertiga, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Coastal",
    "image": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=1200&h=800&fit=crop",
    "description": "Malabar NRI airport transfers and lush Wayanad mountain rainforest resort trips."
  },
  {
    "id": "tirupati",
    "name": "Tirupati",
    "displayName": "Tirupati Balaji",
    "state": "Andhra Pradesh",
    "region": [
      "south",
      "heritage"
    ],
    "badge": "Sacred Balaji Shrine",
    "airportName": "Tirupati Intl Airport (Renigunta)",
    "airportCode": "TIR",
    "corridors": "Alipiri Toll Gate, Tirumala Ghat Road, Sri City Industrial Zone",
    "fleet": "Innova Crysta, Fortuner, Force Urbania",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?q=80&w=1200&h=800&fit=crop",
    "description": "VIP Darshan hill climb protocol vehicles and Sri City international industrial zone transit."
  },
  {
    "id": "puducherry",
    "name": "Puducherry",
    "displayName": "Pondicherry",
    "state": "Puducherry UT",
    "region": [
      "south",
      "coastal",
      "leisure"
    ],
    "badge": "French Riviera of East",
    "airportName": "Puducherry Airport",
    "airportCode": "PNY",
    "corridors": "White Town, Promenade Beach, Auroville Golden Dome",
    "fleet": "Mercedes C-Class, Innova Crysta, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Coastal",
    "image": "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1200&h=800&fit=crop",
    "description": "Chauffeured luxury cruising along the East Coast Road into colonial White Town."
  },
  {
    "id": "ooty",
    "name": "Ooty",
    "displayName": "Ooty & Coonoor",
    "state": "Tamil Nadu",
    "region": [
      "south",
      "leisure"
    ],
    "badge": "Blue Mountains",
    "airportName": "Coimbatore (CJB) Link",
    "airportCode": "CJB",
    "corridors": "Tea Factory Road, Nilgiri Mountain Highway, Wellington Cantt",
    "fleet": "Innova Crysta, Fortuner 4x4, Force Urbania",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://i.pinimg.com/originals/9d/e9/06/9de9064a25d4493442963ce48cebe5d9.jpg",
    "description": "Scenic 36-hairpin bend mountain drive handled with utmost chauffeur precision."
  },
  {
    "id": "kodaikanal",
    "name": "Kodaikanal",
    "displayName": "Kodaikanal",
    "state": "Tamil Nadu",
    "region": [
      "south",
      "leisure"
    ],
    "badge": "Princess of Hill Stations",
    "airportName": "Madurai (IXM) Link",
    "airportCode": "IXM",
    "corridors": "Kodai Lake, Pillar Rocks, Upper Lake View Road",
    "fleet": "Fortuner 4x4, Innova Crysta, Scorpio-N",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?q=80&w=1200&h=800&fit=crop",
    "description": "Misty pine forest holidays and lake promenade transfers with vetted hill drivers."
  },
  {
    "id": "warangal",
    "name": "Warangal",
    "displayName": "Warangal",
    "state": "Telangana",
    "region": [
      "south",
      "heritage"
    ],
    "badge": "Kakatiya Heritage",
    "airportName": "Hyderabad (HYD) Link",
    "airportCode": "HYD",
    "corridors": "Thousand Pillar Temple, Kazipet, Hanamkonda",
    "fleet": "Innova Crysta, Ertiga, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/a5/d7/60/a5d760db197903343d0e21f9eea70b81.jpg",
    "description": "Historical Kakatiya capital excursions from Hyderabad via expressway."
  },
  {
    "id": "guntur",
    "name": "Guntur",
    "displayName": "Guntur",
    "state": "Andhra Pradesh",
    "region": [
      "south",
      "business"
    ],
    "badge": "Chilli & Tobacco Capital",
    "airportName": "Vijayawada (VGA) Link",
    "airportCode": "VGA",
    "corridors": "Amaravati Road, Ring Road, Market Yard",
    "fleet": "Innova Hycross, Ciaz, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/2f/33/25/2f3325da2e832d183e7aaf4f486840fb.jpg",
    "description": "Agricultural trading, medical research corridors, and Amaravati links."
  },
  {
    "id": "hubli",
    "name": "Hubli",
    "displayName": "Hubballi-Dharwad",
    "state": "Karnataka",
    "region": [
      "south",
      "business"
    ],
    "badge": "Chhota Mumbai",
    "airportName": "Hubballi Airport",
    "airportCode": "HBX",
    "corridors": "Gokul Road, BRTS Corridor, Dharwad High Court",
    "fleet": "Innova Crysta, Ertiga, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/9f/27/ed/9f27ed5b2a720d8e866096a4c253f315.jpg",
    "description": "North Karnataka industrial headquarters, High Court bench, and Goa highway link."
  },
  {
    "id": "belgaum",
    "name": "Belagavi",
    "displayName": "Belagavi (Belgaum)",
    "state": "Karnataka",
    "region": [
      "south",
      "business"
    ],
    "badge": "Sugar City",
    "airportName": "Belagavi Sambra Airport",
    "airportCode": "IXG",
    "corridors": "Camp Area, Udyambag Industrial Estate, VTU Campus",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/94/22/07/942207d59a94090bef5ff30fbdf254df.jpg",
    "description": "Aerospace precision machining hubs and border corridor between Karnataka & Maharashtra."
  },
  {
    "id": "salem",
    "name": "Salem",
    "displayName": "Salem",
    "state": "Tamil Nadu",
    "region": [
      "south",
      "business"
    ],
    "badge": "Steel & Mango City",
    "airportName": "Salem Airport",
    "airportCode": "SXV",
    "corridors": "Steel Plant Road, Yercaud Foothills, Fairlands",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/c3/15/ae/c315ae1cdc6ca5a1b9678d4a39a42a3b.jpg",
    "description": "Industrial steel manufacturing transit and Yercaud hill resort getaway trips."
  },
  {
    "id": "trichy",
    "name": "Tiruchirappalli",
    "displayName": "Tiruchirappalli (Trichy)",
    "state": "Tamil Nadu",
    "region": [
      "south",
      "heritage"
    ],
    "badge": "Rockfort City",
    "airportName": "Tiruchirappalli Intl Airport",
    "airportCode": "TRZ",
    "corridors": "Rockfort Temple, Srirangam Temple, BHEL Township",
    "fleet": "Innova Crysta, Ertiga, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/50/86/81/50868192870d711feccc90368261739e.jpg",
    "description": "BHEL heavy engineering executives and Srirangam island temple pilgrimage protocol."
  },
  {
    "id": "thrissur",
    "name": "Thrissur",
    "displayName": "Thrissur",
    "state": "Kerala",
    "region": [
      "south",
      "heritage"
    ],
    "badge": "Cultural Capital of Kerala",
    "airportName": "Kochi (COK) Link",
    "airportCode": "COK",
    "corridors": "Swaraj Round, Guruvayur Temple Highway, Shoranur Road",
    "fleet": "Innova Crysta, Ertiga, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/ab/b3/8e/abb38e4b2017e60f2b00c74fc9701c94.jpg",
    "description": "Guruvayur temple VIP pilgrimage and gold banking finance executive mobility."
  },
  {
    "id": "kollam",
    "name": "Kollam",
    "displayName": "Kollam (Quilon)",
    "state": "Kerala",
    "region": [
      "south",
      "coastal"
    ],
    "badge": "Cashew Capital",
    "airportName": "Trivandrum (TRV) Link",
    "airportCode": "TRV",
    "corridors": "Ashtamudi Lake, Port Road, Beach Promenade",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Coastal",
    "image": "https://i.pinimg.com/originals/d2/a4/d6/d2a4d667022b4aa34cc63ffd554bf6a7.jpg",
    "description": "Ashtamudi backwater luxury resorts and marine export logistics corridors."
  },
  {
    "id": "mumbai",
    "name": "Mumbai",
    "displayName": "Mumbai",
    "state": "Maharashtra",
    "region": [
      "west",
      "metro",
      "tier1"
    ],
    "badge": "Financial Capital",
    "airportName": "Chhatrapati Shivaji Maharaj Intl",
    "airportCode": "BOM T1/T2",
    "corridors": "BKC Financial Centre, Nariman Point, Pune Expressway, Lower Parel",
    "fleet": "Maybach S680, Mercedes E-Class, Toyota Vellfire",
    "startingFare": 2985,
    "featured": true,
    "tag": "Metro Hub",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBW18oa7rgt-W0euehqYFwoiss8t1UMVyCvLxZ8p6Nzl1n2pN2GJBTeAVxvnXC6W06ISY5R_eg-ZJLzfTOR9QnYJZADNcL25seo8L8dtoxV558kDZ8K-898rIhpsrYIG25279GR7jvbbv2KkU2lb4nq15zaDlWnSW0F-Mstd4MDlOPDLDrkplYrtkoytoGBfIX2G89WerYYJH8KrwytD0olRul582buM2e1YlZG7DnKlDlAJoKxcns",
    "description": "Premier corporate travel between Mumbai South, Bandra-Kurla Complex, and Sea Link corridors."
  },
  {
    "id": "pune",
    "name": "Pune",
    "displayName": "Pune",
    "state": "Maharashtra",
    "region": [
      "west",
      "metro",
      "tier1"
    ],
    "badge": "Automotive & IT Hub",
    "airportName": "Pune Intl Airport (Lohegaon)",
    "airportCode": "PNQ New Terminal",
    "corridors": "Hinjawadi IT Park, Koregaon Park, Chakan Auto Hub, Magarpatta",
    "fleet": "Mercedes S-Class, BMW 5 Series, Innova Hycross",
    "startingFare": 2985,
    "featured": true,
    "tag": "Metro Hub",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuABVcHQnTwkZ5u3SlLDlB7MBBbynQqYoDkTBcmp7boZ1btB0JI0TpMV5OcnmrbKwCynGPGQKa-T-kjJpEdXrQyv7X1brbKbDdwuUJh2SI831jSvmXTtjoNRETVAtw-GTfqbX2XAHquW3OCuQOr5lKS6klWUjQmeIY4_HfME-n_ZbUrzQNrU5-jH0Pn9gN-M7bl-RIRCQ4I_GRSBQDF0QeMRCrYpzkifWyINDsdC-WoaV-upJtNXGVI",
    "description": "Automotive manufacturing corridors, tech unicorn shuttles, and expressway connections to Mumbai."
  },
  {
    "id": "ahmedabad",
    "name": "Ahmedabad",
    "displayName": "Ahmedabad",
    "state": "Gujarat",
    "region": [
      "west",
      "metro",
      "tier1"
    ],
    "badge": "Commercial Capital of Gujarat",
    "airportName": "Sardar Vallabhbhai Patel Intl",
    "airportCode": "AMD T1/T2",
    "corridors": "SG Highway, GIFT City Gandhinagar, Sanand Auto Hub",
    "fleet": "Toyota Vellfire, Mercedes E-Class, Fortuner",
    "startingFare": 2985,
    "featured": true,
    "tag": "Metro Hub",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCgtgI8D3mGRY_3j3vH5TXBVCSdwuNb7WZSLzYfH8pEI0_V3g-eIiCsvz380z_5eu5Mbh5WwaICueEMpl1-rGYxC1Tl0xCbEMq6CGMp1RE2mBibmcBOUx5IOtGQEEKa8XBkRFLP2GSa46Wjcxa_nw9wGiaZUkU9GYDtbC2xXQvvAVq50Z_IgzE169Xj0vZga3aqQNtBshPkj0Dpl7cFjhXyisDdj2DtBm8gEGBU1eY4HUmwHvK0MKg",
    "description": "High-frequency transfers connecting AMD airport directly to GIFT City international financial zone."
  },
  {
    "id": "surat",
    "name": "Surat",
    "displayName": "Surat",
    "state": "Gujarat",
    "region": [
      "west",
      "tier1",
      "business"
    ],
    "badge": "Diamond City",
    "airportName": "Surat Intl Airport",
    "airportCode": "STV",
    "corridors": "Surat Diamond Bourse (SDB), Hazira Industrial Belt, Dumas Road",
    "fleet": "Mercedes S-Class, Innova Hycross, Fortuner",
    "startingFare": 2985,
    "featured": false,
    "tag": "Port Hub",
    "image": "https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1200&h=800&fit=crop",
    "description": "World's largest Diamond Bourse protocol transfers and Hazira deepwater industrial port transit."
  },
  {
    "id": "vadodara",
    "name": "Vadodara",
    "displayName": "Vadodara (Baroda)",
    "state": "Gujarat",
    "region": [
      "west",
      "heritage",
      "business"
    ],
    "badge": "Cultural City of Gujarat",
    "airportName": "Vadodara Airport (Civil)",
    "airportCode": "BDQ",
    "corridors": "Statue of Unity Express, Alkapuri, Makarpura GIDC",
    "fleet": "Mercedes E-Class, Innova Crysta, Fortuner",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?q=80&w=1200&h=800&fit=crop",
    "description": "Prime hub for Statue of Unity (Ekta Nagar) VIP luxury day trips and industrial petrochemical transit."
  },
  {
    "id": "rajkot",
    "name": "Rajkot",
    "displayName": "Rajkot & Hirasar",
    "state": "Gujarat",
    "region": [
      "west",
      "business"
    ],
    "badge": "Engineering Heartland",
    "airportName": "Rajkot Intl Airport (Hirasar)",
    "airportCode": "HSR",
    "corridors": "150 Feet Ring Road, Metoda GIDC, Shapar-Veraval Industrial",
    "fleet": "Innova Crysta, Fortuner, Ciaz",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/36/28/6e/36286ec0e737ea68ee560e70499c4fb6.jpg",
    "description": "Brand-new international greenfield airport transfers for Saurashtra engineering industrialists."
  },
  {
    "id": "nagpur",
    "name": "Nagpur",
    "displayName": "Nagpur",
    "state": "Maharashtra",
    "region": [
      "west",
      "metro"
    ],
    "badge": "Tiger Capital & MIHAN",
    "airportName": "Dr. Babasaheb Ambedkar Intl",
    "airportCode": "NAG",
    "corridors": "MIHAN SEZ, Wardha Road, Civil Lines, Pench Highway",
    "fleet": "Innova Hycross, Toyota Fortuner, Ciaz",
    "startingFare": 2985,
    "featured": false,
    "tag": "HQ Hub",
    "image": "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1200&h=800&fit=crop",
    "description": "MIHAN aerospace SEZ logistics, tiger reserve jungle safaris, and zero-mile geographic center transit."
  },
  {
    "id": "nashik",
    "name": "Nashik",
    "displayName": "Nashik",
    "state": "Maharashtra",
    "region": [
      "west",
      "heritage",
      "leisure"
    ],
    "badge": "Wine Capital of India",
    "airportName": "Ozar Nashik Airport",
    "airportCode": "ISK",
    "corridors": "Sula Vineyards Valley, Trimbakeshwar, Ambad MIDC",
    "fleet": "Mercedes E-Class, Fortuner, Innova Crysta",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1200&h=800&fit=crop",
    "description": "Sula vineyard tasting weekends, luxury winery resort villas, and Trimbakeshwar temple."
  },
  {
    "id": "aurangabad",
    "name": "Chhatrapati Sambhaji Nagar",
    "displayName": "Chhatrapati Sambhaji Nagar",
    "state": "Maharashtra",
    "region": [
      "west",
      "heritage"
    ],
    "badge": "Tourism Capital of Maharashtra",
    "airportName": "Chhatrapati Sambhaji Nagar Airport",
    "airportCode": "IXU",
    "corridors": "Ajanta & Ellora Caves, Waluj MIDC, Shendra DMIC",
    "fleet": "Innova Crysta, Fortuner, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/99/e3/0e/99e30e7b8e6c860af7f2235d6ac3512e.jpg",
    "description": "UNESCO World Heritage Ajanta-Ellora caves and DMIC industrial corridor transit."
  },
  {
    "id": "goa-north",
    "name": "Goa (North - MOPA)",
    "displayName": "North Goa (MOPA)",
    "state": "Goa",
    "region": [
      "west",
      "leisure"
    ],
    "badge": "Luxury Coastal Haven",
    "airportName": "Manohar Intl Airport (Mopa)",
    "airportCode": "GOX",
    "corridors": "Vagator Cliffs, Morjim Beach, Candolim Luxury Strip",
    "fleet": "Mercedes C-Class Cabriolet, BMW 5 Series, Fortuner",
    "startingFare": 2985,
    "featured": true,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&h=800&fit=crop",
    "description": "Chauffeured open-top convertibles, luxury villa transfers, and international beach clubs."
  },
  {
    "id": "goa-south",
    "name": "Goa (South - Dabolim)",
    "displayName": "South Goa (Dabolim)",
    "state": "Goa",
    "region": [
      "west",
      "leisure"
    ],
    "badge": "Heritage Coastal Haven",
    "airportName": "Dabolim Intl Airport",
    "airportCode": "GOI",
    "corridors": "Cavelossim Beach Resorts, Benaulim, Majorda",
    "fleet": "Mercedes E-Class, Fortuner, Innova Crysta",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://i.pinimg.com/originals/9d/8c/78/9d8c78bed7c4dac9423e7086ab3d936f.jpg",
    "description": "Five-star beach resort transfers with guaranteed child seats and luggage clearance."
  },
  {
    "id": "kolhapur",
    "name": "Kolhapur",
    "displayName": "Kolhapur",
    "state": "Maharashtra",
    "region": [
      "west",
      "heritage"
    ],
    "badge": "Mahalakshmi Temple City",
    "airportName": "Chhatrapati Rajaram Maharaj Airport",
    "airportCode": "KLH",
    "corridors": "Mahalakshmi Mandir, Shiroli MIDC, Pune-Bengaluru Highway",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/19/ef/04/19ef043b88be9c8ab35f2d8a60244003.jpg",
    "description": "Sugar industry titans, Mahalakshmi Temple darshan, and highway transit."
  },
  {
    "id": "solapur",
    "name": "Solapur",
    "displayName": "Solapur",
    "state": "Maharashtra",
    "region": [
      "west",
      "business"
    ],
    "badge": "Textile City",
    "airportName": "Solapur Airport (Bhopar Link)",
    "airportCode": "SSE",
    "corridors": "MIDC Chincholi, Siddheshwar Temple, Pune Highway",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/b8/1f/f1/b81ff1193af0c062f320e69db77eb0d8.jpg",
    "description": "Famous terry towel manufacturing hubs and Pandharpur pilgrimage routes."
  },
  {
    "id": "shirdi",
    "name": "Shirdi",
    "displayName": "Shirdi Dham",
    "state": "Maharashtra",
    "region": [
      "west",
      "heritage"
    ],
    "badge": "Sai Baba Shrine",
    "airportName": "Shirdi Intl Airport (Kakadi)",
    "airportCode": "SAG",
    "corridors": "Sai Baba Temple Complex, Shani Shingnapur Corridor",
    "fleet": "Innova Crysta, Fortuner, Force Urbania",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/e9/fc/64/e9fc64e0ce4c3f37499ec0d42fb23572.jpg",
    "description": "Direct VIP airport pickup for Sai Baba darshan with senior citizen escort assistance."
  },
  {
    "id": "mahabaleshwar",
    "name": "Mahabaleshwar",
    "displayName": "Mahabaleshwar & Panchgani",
    "state": "Maharashtra",
    "region": [
      "west",
      "leisure"
    ],
    "badge": "Strawberry Capital",
    "airportName": "Pune (PNQ) Link",
    "airportCode": "PNQ",
    "corridors": "Venna Lake, Arthur's Seat, Panchgani Table Land",
    "fleet": "Fortuner 4x4, Innova Crysta, Mercedes E-Class",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&h=800&fit=crop",
    "description": "Ghat road luxury escapes for Mumbai & Pune elites into western ghats retreats."
  },
  {
    "id": "lonavala",
    "name": "Lonavala",
    "displayName": "Lonavala & Khandala",
    "state": "Maharashtra",
    "region": [
      "west",
      "leisure"
    ],
    "badge": "Jewel of Sahyadri",
    "airportName": "BOM / PNQ Link",
    "airportCode": "BOM/PNQ",
    "corridors": "Mumbai-Pune Expressway, Tiger Point, Aamby Valley City",
    "fleet": "Range Rover Sport, Mercedes G-Wagon, Innova Hycross",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://i.pinimg.com/originals/53/01/8a/53018a24a47155048660d8d79676ae29.jpg",
    "description": "Weekend luxury villa getaways, Aamby Valley protocol, and monsoon scenic tours."
  },
  {
    "id": "jamnagar",
    "name": "Jamnagar",
    "displayName": "Jamnagar",
    "state": "Gujarat",
    "region": [
      "west",
      "business"
    ],
    "badge": "Oil City of the World",
    "airportName": "Jamnagar Civil Air Enclave",
    "airportCode": "JGA",
    "corridors": "Reliance Greens Moti Khavdi, Nayara Energy Complex",
    "fleet": "Mercedes E-Class, Fortuner, Innova Hycross",
    "startingFare": 2985,
    "featured": false,
    "tag": "Port Hub",
    "image": "https://i.pinimg.com/originals/01/95/f0/0195f0aac19c91e7cda90544c6446300.jpg",
    "description": "World-scale refining conglomerates, executive townships, and marine national park."
  },
  {
    "id": "bhavnagar",
    "name": "Bhavnagar",
    "displayName": "Bhavnagar",
    "state": "Gujarat",
    "region": [
      "west",
      "business"
    ],
    "badge": "Ship Recycling & Diamond",
    "airportName": "Bhavnagar Airport",
    "airportCode": "BHU",
    "corridors": "Alang Ship Breaking Yard, Chitra GIDC, Palitana Highway",
    "fleet": "Innova Crysta, Fortuner, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Port Hub",
    "image": "https://i.pinimg.com/originals/df/45/f6/df45f632d9507789c84094a02c5d8e0c.jpg",
    "description": "Maritime shipping executives, Alang visits, and Palitana Jain temple pilgrimage."
  },
  {
    "id": "gandhinagar",
    "name": "Gandhinagar",
    "displayName": "Gandhinagar (GIFT City)",
    "state": "Gujarat",
    "region": [
      "west",
      "business"
    ],
    "badge": "GIFT City & Capital",
    "airportName": "Sardar Vallabhbhai Patel Intl (AMD)",
    "airportCode": "AMD",
    "corridors": "GIFT City International Finance Centre, Infocity, Secretariat",
    "fleet": "Mercedes S-Class, BMW 7 Series, Vellfire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Metro Hub",
    "image": "https://i.pinimg.com/originals/b2/85/e4/b285e44ad34395d4d19a5e20930b980d.jpg",
    "description": "GIFT City global bullion, fintech delegations, and state governance diplomatic transit."
  },
  {
    "id": "vapi",
    "name": "Vapi",
    "displayName": "Vapi & Daman",
    "state": "Gujarat",
    "region": [
      "west",
      "business"
    ],
    "badge": "Chemical Hub",
    "airportName": "Surat (STV) / BOM Link",
    "airportCode": "STV/BOM",
    "corridors": "Vapi GIDC, Daman Coastal Road, Silvassa Highway",
    "fleet": "Innova Crysta, Fortuner, Ciaz",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/64/4b/f8/644bf89afc356b0f2172a1f6f846d06c.jpg",
    "description": "Chemical manufacturing corridor and weekend coastal trips into Daman & Silvassa."
  },
  {
    "id": "kolkata",
    "name": "Kolkata",
    "displayName": "Kolkata",
    "state": "West Bengal",
    "region": [
      "east",
      "metro",
      "tier1"
    ],
    "badge": "City of Joy",
    "airportName": "Netaji Subhash Chandra Bose Intl",
    "airportCode": "CCU T2",
    "corridors": "Salt Lake Sector V, New Town Rajarhat, Park Street, Alipore",
    "fleet": "Mercedes E-Class, BMW 5 Series, Toyota Camry",
    "startingFare": 2985,
    "featured": true,
    "tag": "Metro Hub",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuB7gNLLPWszQQ3tTSZSkl0KvnDWEBe6NzmbBExG1Ebt3j-O_gy2OWjzDbDzRr3XgeOXF0ZjAemG5Cj_JCNaadjBxH4fw6EAa8I3wZd3Gk5mSW1BEPjZMEc4z2ISfKmDQkth0HsD1CPPvvuNQZ6_cIZWX_mEU0t2aCL-HbmOuHmyJsx4d0u6gz21ZRbMWr907twyeCWlR_tmmc0G3bjqkx-h6ZMWQ4DMAdqgKGuVaGZ4xJ1Hkpf7yFM",
    "description": "Gateway to eastern commercial corridors, diplomatic missions, and legacy heritage clubs."
  },
  {
    "id": "bhubaneswar",
    "name": "Bhubaneswar",
    "displayName": "Bhubaneswar",
    "state": "Odisha",
    "region": [
      "east",
      "tier1",
      "business"
    ],
    "badge": "Temple & Smart City",
    "airportName": "Biju Patnaik Intl Airport",
    "airportCode": "BBI T1/T2",
    "corridors": "Infocity, Chandrasekharpur, Jaydev Vihar, Puri Golden Beach Corridor",
    "fleet": "Innova Hycross, Fortuner, Toyota Camry",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBRSHRQLtV747UjDhaKbk7nIwlJPCLwY8A5INqqhLzQpgrnlaDtVYyOAeZuWVDINw6vupKWjQq2BjpRdBXCVVY4Wd9UxaX-Km3toR_FG-ky5k07ikRNDMgMOU9MQqx6MJktpVtnKxB1Vi30AKtTZ2qhITPd0RxUIQemAUT83zSUdyMz3qmyw_A2BE7xyBqhVcdnj1taqE-9Gcw2VnP3csurUqm3VGwDLvMH8aW3vPXrT3ZjykeHvaY",
    "description": "Smart city technology parks, mining corporate HQs, and Puri Jagannath Temple expressway."
  },
  {
    "id": "patna",
    "name": "Patna",
    "displayName": "Patna",
    "state": "Bihar",
    "region": [
      "east",
      "tier1",
      "heritage"
    ],
    "badge": "Ancient Pataliputra",
    "airportName": "Jay Prakash Narayan Airport",
    "airportCode": "PAT",
    "corridors": "Bailey Road, Exhibition Road, Ganga Marine Drive, Rajgir Highway",
    "fleet": "Toyota Fortuner, Innova Crysta, Scorpio-N",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/85/89/44/858944e4dad869e4e31e2ef974610ff5.jpg",
    "description": "State capital administrative transport and sacred Buddhist pilgrimage circuits (Bodh Gaya, Nalanda)."
  },
  {
    "id": "ranchi",
    "name": "Ranchi",
    "displayName": "Ranchi",
    "state": "Jharkhand",
    "region": [
      "east",
      "tier1",
      "business"
    ],
    "badge": "City of Waterfalls",
    "airportName": "Birsa Munda Airport",
    "airportCode": "IXR",
    "corridors": "Main Road, Kanke Road, HEC Township, Namkum",
    "fleet": "Toyota Fortuner, Innova Crysta, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "HQ Hub",
    "image": "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=1200&h=800&fit=crop",
    "description": "Mineral conglomerates, state secretariat, and scenic waterfall retreats with verified drivers."
  },
  {
    "id": "guwahati",
    "name": "Guwahati",
    "displayName": "Guwahati",
    "state": "Assam",
    "region": [
      "east",
      "tier1",
      "heritage"
    ],
    "badge": "Gateway to North-East",
    "airportName": "Lokpriya Gopinath Bordoloi Intl",
    "airportCode": "GAU",
    "corridors": "GS Road, Dispur Secretariat, Kamakhya Temple, Kaziranga Link",
    "fleet": "Innova Crysta, Fortuner 4x4, Scorpio-N",
    "startingFare": 2985,
    "featured": true,
    "tag": "HQ Hub",
    "image": "https://i.pinimg.com/originals/02/f8/33/02f833c8813497af79166fc24247dedf.jpg",
    "description": "Premier gateway to all seven sisters, Kamakhya Temple protocol, and Kaziranga wildlife tours."
  },
  {
    "id": "siliguri",
    "name": "Siliguri",
    "displayName": "Siliguri & Bagdogra",
    "state": "West Bengal",
    "region": [
      "east",
      "business"
    ],
    "badge": "Chicken's Neck Hub",
    "airportName": "Bagdogra Intl Airport (IXB)",
    "airportCode": "IXB",
    "corridors": "Sevoke Road, Hill Cart Road, Darjeeling Highway",
    "fleet": "Innova Crysta 4x4, Fortuner, Scorpio-N",
    "startingFare": 2985,
    "featured": false,
    "tag": "HQ Hub",
    "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&h=800&fit=crop",
    "description": "Bagdogra airport transit up into Darjeeling tea estates, Kalimpong, and Sikkim hills."
  },
  {
    "id": "cuttack",
    "name": "Cuttack",
    "displayName": "Cuttack",
    "state": "Odisha",
    "region": [
      "east",
      "heritage"
    ],
    "badge": "Silver City",
    "airportName": "Bhubaneswar (BBI) Link",
    "airportCode": "BBI",
    "corridors": "High Court of Orissa, Mahanadi Riverfront, Choudwar MIDC",
    "fleet": "Innova Crysta, Ciaz, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/58/1b/9a/581b9a06c5320099d21b2bf9bfe944e1.jpg",
    "description": "High Court legal delegations and twin-city expressway connectivity to Bhubaneswar."
  },
  {
    "id": "puri",
    "name": "Puri",
    "displayName": "Puri Dham",
    "state": "Odisha",
    "region": [
      "east",
      "heritage",
      "coastal"
    ],
    "badge": "Lord Jagannath Dham",
    "airportName": "Bhubaneswar (BBI) Link",
    "airportCode": "BBI",
    "corridors": "Grand Road Jagannath Temple, Marine Drive, Konark Sun Temple Highway",
    "fleet": "Innova Crysta, Fortuner, Force Urbania",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/70/2d/ba/702dba93c8fc1df398b04b7934d7e754.jpg",
    "description": "Jagannath Temple VIP darshan escorts and scenic Marine Drive trips to Konark Sun Temple."
  },
  {
    "id": "jamshedpur",
    "name": "Jamshedpur",
    "displayName": "Jamshedpur (Tatanagar)",
    "state": "Jharkhand",
    "region": [
      "east",
      "business"
    ],
    "badge": "Steel City",
    "airportName": "Sonari Airport / IXR Link",
    "airportCode": "IXW/IXR",
    "corridors": "Bistupur, Tata Steel Complex, Adityapur Industrial Area",
    "fleet": "Innova Crysta, Fortuner, Toyota Camry",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/6c/16/fa/6c16faa792b433708e8eb580c9bb5b61.jpg",
    "description": "Tata Group industrial leadership, automotive manufacturing, and steel plant protocol transit."
  },
  {
    "id": "dhanbad",
    "name": "Dhanbad",
    "displayName": "Dhanbad",
    "state": "Jharkhand",
    "region": [
      "east",
      "business"
    ],
    "badge": "Coal Capital of India",
    "airportName": "Ranchi (IXR) / DGR Link",
    "airportCode": "IXR/RDP",
    "corridors": "Bank More, IIT ISM Campus, BCCL Koyla Nagar",
    "fleet": "Innova Crysta, Scorpio-N, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/13/d8/0f/13d80fe4821ce553e7d6a6f7daa0d64d.jpg",
    "description": "Energy and coal mining conglomerates, IIT-ISM executive meetings, and highway connectivity."
  },
  {
    "id": "asansol",
    "name": "Asansol",
    "displayName": "Asansol",
    "state": "West Bengal",
    "region": [
      "east",
      "business"
    ],
    "badge": "Industrial Heartland",
    "airportName": "Kazi Nazrul Islam (RDP)",
    "airportCode": "RDP",
    "corridors": "GT Road, Burnpur IISCO Steel Plant, Kulti",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/b5/fc/0e/b5fc0efb41cb3baecdaac267edf18332.jpg",
    "description": "Heavy industrial and steel manufacturing hubs on national highway 19."
  },
  {
    "id": "durgapur",
    "name": "Durgapur",
    "displayName": "Durgapur",
    "state": "West Bengal",
    "region": [
      "east",
      "business"
    ],
    "badge": "Ruhr of India",
    "airportName": "Kazi Nazrul Islam Airport",
    "airportCode": "RDP",
    "corridors": "City Centre, DSP Steel Township, Muchipara",
    "fleet": "Innova Hycross, Ciaz, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/ad/14/f7/ad14f7ed805abe6e2d38373d51e73a3e.jpg",
    "description": "Direct flight airport pickups for steel manufacturing and power infrastructure engineers."
  },
  {
    "id": "darjeeling",
    "name": "Darjeeling",
    "displayName": "Darjeeling",
    "state": "West Bengal",
    "region": [
      "east",
      "leisure"
    ],
    "badge": "Champagne of Teas",
    "airportName": "Bagdogra (IXB) Link",
    "airportCode": "IXB",
    "corridors": "The Mall Chowrasta, Tiger Hill Sunrise Road, Glenburn Estate",
    "fleet": "Innova Crysta 4x4, Fortuner 4x4, Scorpio-N",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&h=800&fit=crop",
    "description": "Heritage tea planter estate villas and Kanchenjunga mountain view holiday transfers."
  },
  {
    "id": "gangtok",
    "name": "Gangtok",
    "displayName": "Gangtok",
    "state": "Sikkim",
    "region": [
      "east",
      "leisure"
    ],
    "badge": "Land of Monasteries",
    "airportName": "Pakyong Airport (PYG) / IXB",
    "airportCode": "PYG/IXB",
    "corridors": "MG Marg Promenade, Rumtek Monastery, Nathu La Highway",
    "fleet": "Toyota Fortuner 4x4, Innova Crysta, Scorpio-N 4x4",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=1200&h=800&fit=crop",
    "description": "Organic state mountain highways and Tsomgo Lake passes with permitted mountain chauffeurs."
  },
  {
    "id": "shillong",
    "name": "Shillong",
    "displayName": "Shillong & Cherrapunji",
    "state": "Meghalaya",
    "region": [
      "east",
      "leisure"
    ],
    "badge": "Scotland of the East",
    "airportName": "Shillong Umroi Airport (SHL)",
    "airportCode": "SHL",
    "corridors": "Police Bazar, Umiam Lake View, Cherrapunji Waterfalls",
    "fleet": "Innova Crysta 4x4, Fortuner, Force Urbania",
    "startingFare": 2985,
    "featured": false,
    "tag": "VIP Leisure",
    "image": "https://i.pinimg.com/originals/62/4c/67/624c671b4281cb9f76b5e29892a04cf7.jpg",
    "description": "Pristine living root bridges, pine hills, and high-altitude luxury lake resorts."
  },
  {
    "id": "gaya",
    "name": "Gaya",
    "displayName": "Bodh Gaya",
    "state": "Bihar",
    "region": [
      "east",
      "heritage"
    ],
    "badge": "Mahabodhi Enlightenment",
    "airportName": "Gaya Intl Airport",
    "airportCode": "GAY",
    "corridors": "Mahabodhi Temple Complex, Thai Monastery Road, River Phalgu",
    "fleet": "Innova Crysta, Fortuner, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/5b/e2/f2/5be2f20719e55f465a1653b329239f3e.jpg",
    "description": "International Buddhist pilgrimages and Pind Daan ancestral rites with compassionate chauffeurs."
  },
  {
    "id": "muzaffarpur",
    "name": "Muzaffarpur",
    "displayName": "Muzaffarpur",
    "state": "Bihar",
    "region": [
      "east",
      "business"
    ],
    "badge": "Shahi Litchi City",
    "airportName": "Patna (PAT) Link",
    "airportCode": "PAT",
    "corridors": "Motijheel, Kanti Thermal Power, NH 27",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/ab/45/46/ab4546267f7fea6cfe19010499da233e.jpg",
    "description": "North Bihar commercial hub and express highway connections to state capital Patna."
  },
  {
    "id": "bhagalpur",
    "name": "Bhagalpur",
    "displayName": "Bhagalpur",
    "state": "Bihar",
    "region": [
      "east",
      "business"
    ],
    "badge": "Silk City",
    "airportName": "Patna (PAT) Link",
    "airportCode": "PAT",
    "corridors": "Tussar Silk Weaving Belts, Vikramshila University Ruins",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/a8/be/d9/a8bed908d7f7d354488abfa20cbf1fdc.jpg",
    "description": "Tussar silk export trade and historic Vikramshila excavation tours."
  },
  {
    "id": "indore",
    "name": "Indore",
    "displayName": "Indore",
    "state": "Madhya Pradesh",
    "region": [
      "central",
      "tier1",
      "metro"
    ],
    "badge": "Cleanest City of India",
    "airportName": "Devi Ahilyabai Holkar Intl",
    "airportCode": "IDR",
    "corridors": "Super Corridor, Vijay Nagar, Pithampur Auto Cluster, Chappan Dukan",
    "fleet": "Mercedes E-Class, Fortuner, Innova Hycross",
    "startingFare": 2985,
    "featured": true,
    "tag": "Clean City",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDKGRCnXW6S7sZEkVAHn2H7L0Aszndkqpi4LCGX9oIP7Ifz4qdxkzrGgMs-xct5F5wpxXPhcobhJuPK_Ad2-2gZgBlYasSMijkmz9kuBkeNE8hrx4l2VuXAK575Nxqnnlgpxd_8Bondwx4DTCgDLIDQ1v5uDK9glLk7K1_PYMsg_wufV7cvLvAx6lLHEPsMI_fMEvHCdW7x6WWVqUni4zzRrivX6OTLswXEMB_lMNtbveJAxJmmtJU",
    "description": "7-time cleanest city champion, Pithampur automotive manufacturing, and Ujjain Mahakal protocol."
  },
  {
    "id": "bhopal",
    "name": "Bhopal",
    "displayName": "Bhopal",
    "state": "Madhya Pradesh",
    "region": [
      "central",
      "tier1",
      "metro"
    ],
    "badge": "City of Lakes",
    "airportName": "Raja Bhoj Intl Airport",
    "airportCode": "BHO",
    "corridors": "VIP Road Upper Lake, Arera Colony, Mandideep Industrial Hub",
    "fleet": "Mercedes E-Class, Innova Crysta, Fortuner",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&h=800&fit=crop",
    "description": "State capital administrative transport, Sanchi Stupa heritage tours, and lakeside luxury."
  },
  {
    "id": "gwalior",
    "name": "Gwalior",
    "displayName": "Gwalior",
    "state": "Madhya Pradesh",
    "region": [
      "central",
      "heritage"
    ],
    "badge": "City of Music",
    "airportName": "Rajmata Vijaya Raje Scindia",
    "airportCode": "GWL New Terminal",
    "corridors": "Gwalior Fort Heritage Strip, City Centre, Malanpur Industrial",
    "fleet": "Mercedes E-Class, Fortuner, Innova Crysta",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=1200&h=800&fit=crop",
    "description": "Scindia royal palaces, classical music festivals, and brand new airport passenger terminal."
  },
  {
    "id": "jabalpur",
    "name": "Jabalpur",
    "displayName": "Jabalpur",
    "state": "Madhya Pradesh",
    "region": [
      "central",
      "heritage"
    ],
    "badge": "Marble City",
    "airportName": "Dumna Jabalpur Airport",
    "airportCode": "JLR New Terminal",
    "corridors": "Bhedaghat Marble Rocks, High Court of MP, Civil Lines",
    "fleet": "Innova Crysta, Fortuner, Dzire",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://i.pinimg.com/originals/e1/1f/39/e11f3959b907de617c659765894fcecb.jpg",
    "description": "High Court judicial protocol and Narmada river marble canyon VIP boat rides."
  },
  {
    "id": "raipur",
    "name": "Raipur",
    "displayName": "Raipur & Nava Raipur",
    "state": "Chhattisgarh",
    "region": [
      "central",
      "tier1",
      "business"
    ],
    "badge": "Smart Capital of CG",
    "airportName": "Swami Vivekananda Airport",
    "airportCode": "RPR",
    "corridors": "Atal Nagar Nava Raipur, VIP Road, Urla Industrial Complex",
    "fleet": "Toyota Fortuner, Innova Hycross, Ciaz",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/07/4f/a1/074fa12b54f52be481e1cec383c0f56a.jpg",
    "description": "Planned capital city wide expressways, mineral trade executives, and airport transfers."
  },
  {
    "id": "ujjain",
    "name": "Ujjain",
    "displayName": "Ujjain Mahakal",
    "state": "Madhya Pradesh",
    "region": [
      "central",
      "heritage"
    ],
    "badge": "Mahakaleshwar Jyotirlinga",
    "airportName": "Indore (IDR) Link",
    "airportCode": "IDR",
    "corridors": "Mahakal Lok Corridor, Ramghat Kshipra, Indore-Ujjain 4-Lane",
    "fleet": "Innova Crysta, Fortuner, Force Urbania",
    "startingFare": 2985,
    "featured": false,
    "tag": "Heritage",
    "image": "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?q=80&w=1200&h=800&fit=crop",
    "description": "Direct airport transfers from Indore to Mahakal Lok VIP Bhasma Aarti darshan."
  },
  {
    "id": "bilaspur",
    "name": "Bilaspur",
    "displayName": "Bilaspur",
    "state": "Chhattisgarh",
    "region": [
      "central",
      "business"
    ],
    "badge": "High Court & Coal City",
    "airportName": "Bilaspur Airport (Chakarbhatha)",
    "airportCode": "PAB",
    "corridors": "High Court of Chhattisgarh, SECL Coal HQ, Link Road",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&h=800&fit=crop",
    "description": "Judicial bench legal transit, South Eastern Coalfields headquarters, and railway hub."
  },
  {
    "id": "rewa",
    "name": "Rewa",
    "displayName": "Rewa",
    "state": "Madhya Pradesh",
    "region": [
      "central",
      "heritage"
    ],
    "badge": "Land of White Tigers",
    "airportName": "Rewa Airport (Chorhatta)",
    "airportCode": "REW",
    "corridors": "Rewa Solar Park, White Tiger Safari, Civil Lines",
    "fleet": "Innova Crysta, Dzire, Ertiga",
    "startingFare": 2985,
    "featured": false,
    "tag": "Clean City",
    "image": "https://i.pinimg.com/originals/b2/b5/6c/b2b56c11b72094d96069e21992bf45ea.jpg",
    "description": "Ultra-mega solar energy park executives and Mukundpur white tiger safari visits."
  }
];

export const regionalCategories = [
  {
    "id": "all",
    "label": "All Hubs (100)"
  },
  {
    "id": "north",
    "label": "North India (30)"
  },
  {
    "id": "south",
    "label": "South India (24)"
  },
  {
    "id": "west",
    "label": "West India (20)"
  },
  {
    "id": "east",
    "label": "East India (18)"
  },
  {
    "id": "central",
    "label": "Central India (8)"
  }
];

export const executivePromiseList = [
  {
    "icon": "Radar",
    "title": "Flight Radar Monitoring",
    "desc": "Complimentary 60-minute buffer on all delayed inbound domestic and international flights."
  },
  {
    "icon": "ShieldCheck",
    "title": "Uniformed Verified Chauffeurs",
    "desc": "100% background-checked, English-fluent drivers in executive attire with personalized name signboards."
  },
  {
    "icon": "FileText",
    "title": "Single-Window Corporate GST",
    "desc": "Automated consolidated invoicing, digital expense integration, and business tariff guarantees."
  },
  {
    "icon": "Sparkles",
    "title": "Pristine Sanitized Fleet",
    "desc": "Packaged mineral water, wet tissues, onboard Wi-Fi hotspot, and multi-phone charging cables in every car."
  }
];

export default allCitiesData;
