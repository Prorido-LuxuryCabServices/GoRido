import logo from "./logo.webp";
import logoRaw from "./goridologo.jpeg";
import logoSvg from "./logo.svg";
import logoWhite from "./logo-white.png";
import gmail_logo from "./gmail_logo.svg";
import facebook_logo from "./facebook_logo.svg";
import instagram_logo from "./instagram_logo.svg";
import twitter_logo from "./twitter_logo.svg";
import menu_icon from "./menu_icon.svg";
import search_icon from "./search_icon.svg"
import close_icon from "./close_icon.svg"
import users_icon from "./users_icon.svg"
import car_icon from "./car_icon.svg"
import location_icon from "./location_icon.svg"
import fuel_icon from "./fuel_icon.svg"
import addIcon from "./addIcon.svg"
import carIcon from "./carIcon.svg"
import carIconColored from "./carIconColored.svg"
import dashboardIcon from "./dashboardIcon.svg"
import dashboardIconColored from "./dashboardIconColored.svg"
import addIconColored from "./addIconColored.svg"
import listIcon from "./listIcon.svg"
import listIconColored from "./listIconColored.svg"
import cautionIconColored from "./cautionIconColored.svg"
import arrow_icon from "./arrow_icon.svg"
import star_icon from "./star_icon.svg"
import check_icon from "./check_icon.svg"
import tick_icon from "./tick_icon.svg"
import delete_icon from "./delete_icon.svg"
import eye_icon from "./eye_icon.svg"
import eye_close_icon from "./eye_close_icon.svg"
import filter_icon from "./filter_icon.svg"
import edit_icon from "./edit_icon.svg"
import calendar_icon_colored from "./calendar_icon_colored.svg"
import location_icon_colored from "./location_icon_colored.svg"
import testimonial_image_1 from "./testimonial_image_1.webp"
import testimonial_image_2 from "./testimonial_image_2.webp"
import main_car from "./main_car.webp"
import banner_car_image from "./banner_car_image.webp"
import banner_promo from "./banner_promo.webp"
import banner_promo_card from "./banner_promo_card_clean.webp"
import hero_car_banner from "./hero_car_banner.webp"
import user_profile from "./user_profile.webp"
import upload_icon from "./upload_icon.svg"
import car_image1 from "./car_image1.webp"
import car_image2 from "./car_image2.webp"
import car_image3 from "./car_image3.webp"
import car_image4 from "./car_image4.webp"
import hero_luxury_sedan from "./hero_luxury_sedan.webp"
import fleet_uniform_sedan from "./fleet_uniform_sedan.webp"
import fleet_uniform_suv from "./fleet_uniform_suv.webp"
import fleet_uniform_hycross from "./fleet_uniform_hycross.webp"
import fleet_uniform_luxury from "./fleet_uniform_luxury.webp"
import blog_family_roadtrip from "./blogs/blog_family_roadtrip.webp"
import blog_oneway_intercity from "./blogs/blog_oneway_intercity.webp"
import blog_airport_transfer from "./blogs/blog_airport_transfer.webp"
import blog_chauffeur_city from "./blogs/blog_chauffeur_city.webp"
import blog_pricing_tech from "./blogs/blog_pricing_tech.webp"
import blog_scenic_getaway from "./blogs/blog_scenic_getaway.webp"
import { getCloudinaryUrl } from "../utils/cloudinary";

/** @deprecated Use allAirportsData from client/src/data/airportsData.js instead */
export const airportList = [
    "Delhi IGI T1",
    "Delhi IGI T2",
    "Delhi IGI T3",
    "Mumbai CSMIA T1",
    "Mumbai CSMIA T2",
    "Bengaluru KIA T1",
    "Bengaluru KIA T2",
    "Hyderabad RGIA",
    "Kolkata NSC Bose",
    "Chennai MAA",
    "Pune PNQ",
    "Jaipur JAI",
    "Ahmedabad AMD",
    "Chandigarh IXC",
    "Lucknow LKO",
    "Indore IDR",
    "Nagpur NAG",
    "Surat STV",
    "Vadodara BDQ",
    "Coimbatore CJB",
    "Dehradun DED",
    "Visakhapatnam VTZ",
    "Patna PAT",
    "Ranchi IXR",
    "Agra AGR",
    "Goa GOI",
    "Goa MOA",
    "Kochi COK",
    "Udaipur UDR",
    "Varanasi VNS",
    "Bhopal BHO",
    "Kanpur KNU",
    "Mysore MYQ",
    "Thiruvananthapuram TRV",
    "Puducherry PY",
    "Guwahati GAU",
    "Bhubaneswar BBI"
];

/** @deprecated Use allCitiesData from client/src/data/citiesData.js instead */
export const cityList = [
    "Mumbai",
    "Delhi NCR",
    "Bengaluru",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Chandigarh",
    "Lucknow",
    "Goa",
    "Indore",
    "Surat",
    "Vadodara",
    "Coimbatore",
    "Dehradun",
    "Visakhapatnam",
    "Patna",
    "Ranchi",
    "Agra",
    "Kochi",
    "Udaipur",
    "Varanasi",
    "Bhopal",
    "Kanpur",
    "Mysore",
    "Thiruvananthapuram",
    "Puducherry",
    "Guwahati",
    "Bhubaneswar"
];

export const assets = {
    logo,
    logoRaw,
    logoSvg,
    logoWhite,
    gmail_logo,
    facebook_logo,
    instagram_logo,
    twitter_logo,
    menu_icon,
    search_icon,
    close_icon,
    users_icon,
    edit_icon,
    car_icon,
    location_icon,
    fuel_icon,
    addIcon,
    carIcon,
    carIconColored,
    dashboardIcon,
    dashboardIconColored,
    addIconColored,
    listIcon,
    listIconColored,
    cautionIconColored,
    calendar_icon_colored,
    location_icon_colored,
    arrow_icon,
    star_icon,
    check_icon,
    tick_icon,
    delete_icon,
    eye_icon,
    eye_close_icon,
    filter_icon,
    testimonial_image_1,
    testimonial_image_2,
    main_car: getCloudinaryUrl("assets/main_car.webp", main_car),
    banner_car_image: getCloudinaryUrl("assets/banner_car_image.webp", banner_car_image),
    banner_promo: getCloudinaryUrl("assets/banner_promo.webp", banner_promo),
    banner_promo_card: getCloudinaryUrl("assets/banner_promo_card_clean.webp", banner_promo_card),
    hero_car_banner: getCloudinaryUrl("assets/hero_car_banner.webp", hero_car_banner),
    car_image1,
    upload_icon,
    user_profile,
    car_image2,
    car_image3,
    car_image4,
    hero_luxury_sedan: getCloudinaryUrl("assets/hero_luxury_sedan.webp", hero_luxury_sedan),
    fleet_uniform_sedan,
    fleet_uniform_suv,
    fleet_uniform_hycross,
    fleet_uniform_luxury,
    blog_family_roadtrip: getCloudinaryUrl("blogs/blog_family_roadtrip.webp", blog_family_roadtrip),
    blog_oneway_intercity: getCloudinaryUrl("blogs/blog_oneway_intercity.webp", blog_oneway_intercity),
    blog_airport_transfer: getCloudinaryUrl("blogs/blog_airport_transfer.webp", blog_airport_transfer),
    blog_chauffeur_city: getCloudinaryUrl("blogs/blog_chauffeur_city.webp", blog_chauffeur_city),
    blog_pricing_tech: getCloudinaryUrl("blogs/blog_pricing_tech.webp", blog_pricing_tech),
    blog_scenic_getaway: getCloudinaryUrl("blogs/blog_scenic_getaway.webp", blog_scenic_getaway)
}

export const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Fleet", path: "/cars" },
    { name: "Book Now", path: "/booking" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
]

export const ownerMenuLinks = [
    { name: "Dashboard", path: "/owner", icon: dashboardIcon, coloredIcon: dashboardIconColored },
    { name: "Analytics & Trends", path: "/owner/analytics", icon: dashboardIcon, coloredIcon: dashboardIconColored },
    { name: "Manage Bookings", path: "/owner/manage-bookings", icon: listIcon, coloredIcon: listIconColored },
    { name: "Manage Cars", path: "/owner/manage-cars", icon: carIcon, coloredIcon: carIconColored },
    { name: "Vendors & Partners", path: "/owner/manage-vendors", icon: carIcon, coloredIcon: carIconColored },
    { name: "Services", path: "/owner/manage-services", icon: dashboardIcon, coloredIcon: dashboardIconColored },
    { name: "Pricing Engine", path: "/owner/manage-pricing", icon: listIcon, coloredIcon: listIconColored },
    { name: "Coupons & Promos", path: "/owner/manage-coupons", icon: check_icon, coloredIcon: check_icon },
    { name: "Blog CMS", path: "/owner/manage-blog", icon: edit_icon, coloredIcon: edit_icon },
    { name: "Customers", path: "/owner/manage-customers", icon: users_icon, coloredIcon: users_icon },
    { name: "CRM", path: "/owner/crm", icon: users_icon, coloredIcon: users_icon },
    { name: "Enquiries", path: "/owner/manage-enquiries", icon: listIcon, coloredIcon: listIconColored },
    { name: "Payments", path: "/owner/manage-payments", icon: tick_icon, coloredIcon: tick_icon },
    { name: "Profile & Settings", path: "/owner/profile", icon: users_icon, coloredIcon: users_icon },
]

export const dummyUserData = {
  "_id": "6847f7cab3d8daecdb517095",
  "name": "GoRido Admin",
  "email": "admin@gorido.com",
  "role": "owner",
  "image": user_profile,
}

export const dummyCarData = [
    {
        "_id": "67ff5bc069c03d4e45f30b77",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "BMW",
        "model": "X5",
        "image": car_image1,
        "year": 2024,
        "category": "SUV",
        "seating_capacity": 5,
        "baggage_capacity": 4,
        "fuel_type": "Hybrid",
        "transmission": "Automatic",
        "pricePerDay": 300,
        "pricePerKm": 22,
        "baseFare": 800,
        "location": "New York",
        "description": "The BMW X5 is a mid-size luxury SUV offering superior comfort, dynamic highway performance, and intelligent AWD.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T07:26:56.215Z",
    },
    {
        "_id": "67ff6b758f1b3684286a2a65",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Toyota",
        "model": "Corolla",
        "image": car_image2,
        "year": 2023,
        "category": "Sedan",
        "seating_capacity": 4,
        "baggage_capacity": 3,
        "fuel_type": "Petrol",
        "transmission": "Automatic",
        "pricePerDay": 130,
        "pricePerKm": 12,
        "baseFare": 500,
        "location": "Chicago",
        "description": "Smooth, efficient, and reliable sedan perfect for city commutes and comfortable outstation road trips.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T08:33:57.993Z",
    },
    {
        "_id": "67ff6b9f8f1b3684286a2a68",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Jeep",
        "model": "Wrangler",
        "image": car_image3,
        "year": 2024,
        "category": "SUV",
        "seating_capacity": 4,
        "baggage_capacity": 3,
        "fuel_type": "Petrol",
        "transmission": "Automatic",
        "pricePerDay": 200,
        "pricePerKm": 18,
        "baseFare": 750,
        "location": "Los Angeles",
        "description": "Rugged all-terrain SUV with unmatched off-road capability, open-air freedom, and modern tech.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T08:34:39.592Z",
    },
    {
        "_id": "68009c93a3f5fc6338ea7e34",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Ford",
        "model": "Mustang",
        "image": car_image4,
        "year": 2023,
        "category": "Luxury",
        "seating_capacity": 4,
        "baggage_capacity": 2,
        "fuel_type": "Petrol",
        "transmission": "Automatic",
        "pricePerDay": 250,
        "pricePerKm": 25,
        "baseFare": 1000,
        "location": "Houston",
        "description": "Iconic American muscle car with roaring horsepower, head-turning design, and thrilling driving dynamics.",
        "isAvaliable": true,
        "createdAt": "2025-04-17T06:15:47.318Z",
    }
];

export const dummyMyBookingsData = [
    {
        "_id": "68482bcc98eb9722b7751f70",
        "car": dummyCarData[0],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "6847f7cab3d8daecdb517095",
        "serviceType": "outstation_roundtrip",
        "pickupLocation": "New York",
        "dropLocation": "Boston",
        "pickupDate": "2026-06-13T00:00:00.000Z",
        "returnDate": "2026-06-14T00:00:00.000Z",
        "status": "confirmed",
        "paymentStatus": "paid",
        "paymentMethod": "razorpay",
        "price": 440,
        "createdAt": "2026-06-10T12:57:48.244Z",
    }
];