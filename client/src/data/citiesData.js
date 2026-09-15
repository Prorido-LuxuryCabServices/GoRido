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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502641/gorido/cities/delhi.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502643/gorido/cities/gurgaon.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502644/gorido/cities/noida.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502645/gorido/cities/chandigarh.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502646/gorido/cities/jaipur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502647/gorido/cities/udaipur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502648/gorido/cities/jodhpur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502649/gorido/cities/amritsar.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502650/gorido/cities/dehradun.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502651/gorido/cities/haridwar.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502653/gorido/cities/rishikesh.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502655/gorido/cities/shimla.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502656/gorido/cities/manali.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502657/gorido/cities/dharamshala.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502658/gorido/cities/agra.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502659/gorido/cities/varanasi.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502660/gorido/cities/lucknow.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502661/gorido/cities/kanpur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502662/gorido/cities/prayagraj.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502663/gorido/cities/ayodhya.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502664/gorido/cities/mathura.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502665/gorido/cities/nainital.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502666/gorido/cities/mussoorie.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502667/gorido/cities/jammu.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502668/gorido/cities/srinagar.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502669/gorido/cities/ludhiana.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502670/gorido/cities/jalandhar.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502671/gorido/cities/ghaziabad.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502672/gorido/cities/faridabad.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502673/gorido/cities/rohtak.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502674/gorido/cities/bengaluru.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502675/gorido/cities/chennai.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502676/gorido/cities/hyderabad.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502677/gorido/cities/kochi.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502678/gorido/cities/thiruvananthapuram.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502679/gorido/cities/coimbatore.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502680/gorido/cities/madurai.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502681/gorido/cities/mysore.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502682/gorido/cities/visakhapatnam.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502683/gorido/cities/vijayawada.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502684/gorido/cities/mangalore.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502685/gorido/cities/kozhikode.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502686/gorido/cities/tirupati.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502687/gorido/cities/puducherry.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502688/gorido/cities/ooty.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502689/gorido/cities/kodaikanal.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502690/gorido/cities/warangal.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502691/gorido/cities/guntur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502692/gorido/cities/hubli.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502693/gorido/cities/belgaum.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502694/gorido/cities/salem.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502695/gorido/cities/trichy.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502696/gorido/cities/thrissur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502697/gorido/cities/kollam.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502698/gorido/cities/mumbai.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502698/gorido/cities/pune.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502700/gorido/cities/ahmedabad.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502701/gorido/cities/surat.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502702/gorido/cities/vadodara.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502703/gorido/cities/rajkot.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502704/gorido/cities/nagpur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502705/gorido/cities/nashik.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502707/gorido/cities/aurangabad.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502707/gorido/cities/goa-north.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502708/gorido/cities/goa-south.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502709/gorido/cities/kolhapur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502710/gorido/cities/solapur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502711/gorido/cities/shirdi.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502712/gorido/cities/mahabaleshwar.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502713/gorido/cities/lonavala.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502714/gorido/cities/jamnagar.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502715/gorido/cities/bhavnagar.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502717/gorido/cities/gandhinagar.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502718/gorido/cities/vapi.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502719/gorido/cities/kolkata.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502720/gorido/cities/bhubaneswar.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502721/gorido/cities/patna.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502722/gorido/cities/ranchi.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502723/gorido/cities/guwahati.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502724/gorido/cities/siliguri.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502725/gorido/cities/cuttack.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502726/gorido/cities/puri.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502727/gorido/cities/jamshedpur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502728/gorido/cities/dhanbad.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502729/gorido/cities/asansol.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502730/gorido/cities/durgapur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502731/gorido/cities/darjeeling.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502732/gorido/cities/gangtok.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502733/gorido/cities/shillong.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502733/gorido/cities/gaya.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502735/gorido/cities/muzaffarpur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502736/gorido/cities/bhagalpur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502737/gorido/cities/indore.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502738/gorido/cities/bhopal.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502739/gorido/cities/gwalior.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502740/gorido/cities/jabalpur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502741/gorido/cities/raipur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502742/gorido/cities/ujjain.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502743/gorido/cities/bilaspur.jpg",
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
    "image": "https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502743/gorido/cities/rewa.jpg",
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
