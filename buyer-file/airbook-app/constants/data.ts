import onBoardingSliderImg1 from "@/assets/images/phone-img-1.png";
import onBoardingSliderImg2 from "@/assets/images/phone-img-2.png";
import onBoardingSliderImg3 from "@/assets/images/phone-img-3.png";
import onBoardingSliderImg4 from "@/assets/images/phone-img-4.png";

//country logo images
import countryLogoImg1 from "@/assets/images/country-logo-1.png";
import countryLogoImg2 from "@/assets/images/country-logo-2.png";
import countryLogoImg3 from "@/assets/images/country-logo-3.png";
import countryLogoImg4 from "@/assets/images/country-logo-4.png";
import countryLogoImg5 from "@/assets/images/country-logo-5.png";
import countryLogoImg6 from "@/assets/images/country-logo-6.png";
import countryLogoImg7 from "@/assets/images/country-logo-7.png";
import countryLogoImg8 from "@/assets/images/country-logo-8.png";

//airline data
import AirlineLogo1 from "@/assets/images/airline-logo-1.png";
import AirlineLogo2 from "@/assets/images/airline-logo-2.png";
import AirlineLogo3 from "@/assets/images/airline-logo-3.png";
import AirlineLogo4 from "@/assets/images/airline-logo-4.png";
import AirlineLogo5 from "@/assets/images/airline-logo-5.png";
import AirlineLogo6 from "@/assets/images/airline-logo-6.png";

//hometab icon
import air from "@/assets/images/air.png";
import hotel from "@/assets/images/hotel.png";
import car from "@/assets/images/car.png";

//hotel images
import hotelImg1 from "@/assets/images/hotel-img1.png";
import hotelImg2 from "@/assets/images/hotel-img2.png";
import hotelImg3 from "@/assets/images/hotel-img3.png";

//car images
import carImg1 from "@/assets/images/car-img-1.png";
import carImg2 from "@/assets/images/car-img-2.png";
import carImg3 from "@/assets/images/car-img-3.png";

// social images
import WhatsAppIcon from "@/assets/images/whats-app.png";
import TwitterIcon from "@/assets/images/twitter.png";
import FacebookIcon from "@/assets/images/facebook.png";
import InstagramIcon from "@/assets/images/instagram.png";
import YouTubeIcon from "@/assets/images/youtube.png";
import LinkedInIcon from "@/assets/images/linkedin.png";
import DiscordIcon from "@/assets/images/discord.png";
import LineIcon from "@/assets/images/line.png";

//hotelDetails slider image
import hotelDetailsSliderImg1 from "@/assets/images/hotel-details-img-1.png";
import hotelDetailsSliderImg2 from "@/assets/images/hotel-details-img-2.png";
import hotelDetailsSliderImg3 from "@/assets/images/hotel-details-img-3.png";
import hotelDetailsSliderImg4 from "@/assets/images/hotel-details-img-4.png";

//carDetails slider image
import carDetailsSliderImg1 from "@/assets/images/car-slider-img-1.png";
import carDetailsSliderImg2 from "@/assets/images/car-slider-img-2.png";
import carDetailsSliderImg3 from "@/assets/images/car-slider-img-3.png";

//payment icons
import walletIcon from "@/assets/images/Wallet.png"; // Replace with the correct path for wallet icon
import paypalIcon from "@/assets/images/paypal.png";
import googlePayIcon from "@/assets/images/google.png";
import applePayIcon from "@/assets/images/apple.png";
import mastercardIcon from "@/assets/images/master-card.png";
import cardIcon from "@/assets/images/card.png";

export const onbordingSliderData = [
  {
    id: 1,
    img: onBoardingSliderImg1,
    title: "Plan Your Trip with Simple Steps",
    description:
      "Choose your destination, select flights, and book effortlessly with just a few taps.",
  },
  {
    id: 2,
    img: onBoardingSliderImg2,
    title: "Get The Best Deals on Flights",
    description:
      "Unlock unbeatable flight deals, save big, and enjoy stress-free travel every time.",
  },
  {
    id: 3,
    img: onBoardingSliderImg3,
    title: "Book The Best Flights in Seconds",
    description:
      "Find and book top-rated flights instantly, saving you time and money today.",
  },
  {
    id: 4,
    img: onBoardingSliderImg4,
    title: "Explore The World One Click Away",
    description:
      "Discover endless destinations, unbeatable deals, and seamless booking.",
  },
];

export const countryData = [
  {
    id: 1,
    img: countryLogoImg1,
    name: "South Africa",
  },
  {
    id: 2,
    img: countryLogoImg2,
    name: "Bangladesh",
  },
  {
    id: 3,
    img: countryLogoImg3,
    name: "Belgium",
  },
  {
    id: 4,
    img: countryLogoImg4,
    name: "Pakistan",
  },
  {
    id: 5,
    img: countryLogoImg5,
    name: "United Kingdom",
  },
  {
    id: 6,
    img: countryLogoImg6,
    name: "Andora",
  },
  {
    id: 7,
    img: countryLogoImg7,
    name: "Belgium",
  },
  {
    id: 8,
    img: countryLogoImg8,
    name: "Afganistan",
  },
];

export const airlinesData = [
  {
    id: 1,
    name: "Blue Air",
    logo: AirlineLogo1,
  },
  {
    id: 2,
    name: "Adria Airways",
    logo: AirlineLogo2,
  },
  {
    id: 3,
    name: "Frontier Airlines",
    logo: AirlineLogo3,
  },
  {
    id: 4,
    name: "Air Burkina",
    logo: AirlineLogo4,
  },
  {
    id: 5,
    name: "Avianca",
    logo: AirlineLogo5,
  },
  {
    id: 6,
    name: "Moldavian",
    logo: AirlineLogo6,
    selected: false,
  },
];

export const homeTabData = [
  {
    id: 1,
    img: air,
    name: "Flight",
    desc: "Booking",
  },
  {
    id: 2,
    img: hotel,
    name: "Hotel",
    desc: "Reservation",
  },
  {
    id: 3,
    img: car,
    name: "Car",
    desc: "Rental",
  },
];

export const hotelData = [
  {
    id: 1,
    name: "New York Hotel",
    image: hotelImg1,
    price: 120,
    location: "New York, NY",
    phone: "+1 (212) 555-1234",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Chicago Hotel",
    image: hotelImg2,
    price: 180,
    location: "Chicago, IL",
    phone: "+1 (312) 555-1234",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Boston Hotel",
    image: hotelImg3,
    price: 150,
    location: "Boston, MA",
    phone: "+1 (617) 555-1234",
    rating: 4.5,
  },
];

export const carData = [
  {
    id: 1,
    name: "Toyota Corolla",
    image: carImg1,
    pricePerDay: 55,
    distance: "0.5 km",
    type: "Sedan",
    rating: 4.5,
    label: "STM",
  },
  {
    id: 2,
    name: "Honda Civic",
    image: carImg2,
    pricePerDay: 45,
    distance: "0.5 km",
    type: "Sedan",
    rating: 4.5,
    label: "STM",
  },
  {
    id: 3,
    name: "Ford Mustang",
    image: carImg3,
    pricePerDay: 80,
    distance: "0.5 km",
    type: "Convertible",
    rating: 4.5,
    label: "STM",
  },
];

export const flightData = [
  {
    id: 1,
    from: "Santorini - Greece",
    airline: "Aegean Airlines S.A.",
  },
  {
    id: 2,
    from: "Thailand - Bangkok",
    airline: "Bangkok Airways",
  },
  {
    id: 3,
    from: "Dubai - United Arab Emirates",
    airline: "Emirates A380",
  },
  {
    id: 4,
    from: "Amsterdam - Netherlands",
    airline: "Air France",
  },
  {
    id: 5,
    from: "Belgium - Brazil",
    airline: "Boeing 777",
  },
  {
    id: 6,
    from: "Canada - Chile",
    airline: "Air Canada",
  },
  {
    id: 7,
    from: "China - Colombia",
    airline: "LATAM Airlines",
  },
  {
    id: 8,
    from: "Finland - France",
    airline: "KLM Royal Dutch Airlines",
  },
  {
    id: 9,
    from: "Ireland - Israel",
    airline: "Turkish Airlines",
  },
];

export const dates = [
  { id: 1, date: 15, day: "Wed" },
  { id: 2, date: 16, day: "Thu" },
  { id: 3, date: 17, day: "Fri" },
  { id: 4, date: 18, day: "Sat" },
  { id: 5, date: 19, day: "Sun" },
  { id: 6, date: 20, day: "Mon" },
  { id: 7, date: 21, day: "Tue" },
  { id: 8, date: 22, day: "Wed" },
  { id: 9, date: 23, day: "Thu" },
];

export const flightsData = [
  {
    id: 1,
    airline: "Emirates",
    price: 1700.0,
    currency: "$",
    pricePer: "/pax",
    departureCode: "LDN",
    departureTime: "9.00",
    departureCity: "London",
    arrivalCode: "JTR",
    arrivalTime: "12:00",
    arrivalCity: "Santorini",
    date: "Sep 12, 2024",
    duration: "3h 10 Min",
    seatInfo: "1 Seat",
    flightClass: "Economy",
    airlineLogo: AirlineLogo1,
  },
  {
    id: 2,
    airline: "Blue Air",
    price: 1400.0,
    currency: "$",
    pricePer: "/pax",
    departureCode: "LDN",
    departureTime: "10.00",
    departureCity: "London",
    arrivalCode: "JTR",
    arrivalTime: "11:00",
    arrivalCity: "Santorini",
    date: "Sep 13, 2024",
    duration: "3h 50 Min",
    seatInfo: "1 Seat",
    flightClass: "Economy",
    airlineLogo: AirlineLogo2,
  },
  {
    id: 3,
    airline: "Emirates",
    price: 1700.0,
    currency: "$",
    pricePer: "/pax",
    departureCode: "LDN",
    departureTime: "9.00",
    departureCity: "London",
    arrivalCode: "JTR",
    arrivalTime: "12:00",
    arrivalCity: "Santorini",
    date: "Sep 12, 2024",
    duration: "3h 10 Min",
    seatInfo: "1 Seat",
    flightClass: "Economy",
    airlineLogo: AirlineLogo3,
  },
  {
    id: 4,
    airline: "Blue Air",
    price: 1400.0,
    currency: "$",
    pricePer: "/pax",
    departureCode: "LDN",
    departureTime: "10.00",
    departureCity: "London",
    arrivalCode: "JTR",
    arrivalTime: "11:00",
    arrivalCity: "Santorini",
    date: "Sep 13, 2024",
    duration: "3h 50 Min",
    seatInfo: "1 Seat",
    flightClass: "Economy",
    airlineLogo: AirlineLogo4,
  },
  {
    id: 5,
    airline: "Emirates",
    price: 1700.0,
    currency: "$",
    pricePer: "/pax",
    departureCode: "LDN",
    departureTime: "9.00",
    departureCity: "London",
    arrivalCode: "JTR",
    arrivalTime: "12:00",
    arrivalCity: "Santorini",
    date: "Sep 12, 2024",
    duration: "3h 10 Min",
    seatInfo: "1 Seat",
    flightClass: "Economy",
    airlineLogo: AirlineLogo5,
  },
  {
    id: 6,
    airline: "Blue Air",
    price: 1400.0,
    currency: "$",
    pricePer: "/pax",
    departureCode: "LDN",
    departureTime: "10.00",
    departureCity: "London",
    arrivalCode: "JTR",
    arrivalTime: "11:00",
    arrivalCity: "Santorini",
    date: "Sep 13, 2024",
    duration: "3h 50 Min",
    seatInfo: "1 Seat",
    flightClass: "Economy",
    airlineLogo: AirlineLogo6,
  },
];

export const socialMediaLinks = [
  {
    id: 1,
    name: "WhatsApp",
    icon: WhatsAppIcon,
    link: "https://www.whatsapp.com/",
  },
  {
    id: 2,
    name: "Twitter",
    icon: TwitterIcon,
    link: "https://twitter.com/",
  },
  {
    id: 3,
    name: "Facebook",
    icon: FacebookIcon,
    link: "https://www.facebook.com/",
  },
  {
    id: 4,
    name: "Instagram",
    icon: InstagramIcon,
    link: "https://www.instagram.com/",
  },
  {
    id: 5,
    name: "Yahoo",
    icon: YouTubeIcon,
    link: "https://www.yahoo.com/",
  },
  {
    id: 6,
    name: "Linkedin",
    icon: LinkedInIcon,
    link: "https://www.linkedin.com/",
  },
  {
    id: 7,
    name: "Chat",
    icon: DiscordIcon,
    link: "https://discord.com/",
  },
  {
    id: 8,
    name: "WeChat",
    icon: LineIcon,
    link: "https://www.wechat.com/",
  },
];

export const sortItems = [
  "Lowest Price",
  "Earliest Departure",
  "Direct Flights First",
  "Latest Departure",
  "Earliest Arrival",
  "Latest Arrival",
  "Shortest Duration",
];

export const filterAmenities = [
  "Baggage",
  "In Flight Meal",
  "In Flight Entertainment",
  "Wi-Fi",
  "Power & USB Port",
];

export const filterPreferences = [
  "Exclude Overnight Stop(s)",
  "Exclude Late night Flights",
  "In Flight Entertainment",
  "Exclude Codeshare Flights",
];

export const filterReschedule = ["Refundable", "Reschedule Available"];

export const filterSeatClass = ["Economy", "Business", "Premium"];

export const hotelDetailsSlider = [
  {
    id: 1,
    img: hotelDetailsSliderImg1,
  },
  {
    id: 2,
    img: hotelDetailsSliderImg2,
  },
  {
    id: 3,
    img: hotelDetailsSliderImg3,
  },
  {
    id: 4,
    img: hotelDetailsSliderImg4,
  },
];

export const points = [
  {
    id: 1,
    type: "used",
    description: "You used points",
    date: "May 30, 2020",
    time: "09:40 AM",
    amount: -8489.0,
  },
  {
    id: 2,
    type: "earned",
    description: "You earn points",
    date: "May 31, 2020",
    time: "09:40 AM",
    amount: 5918.0,
  },
  {
    id: 3,
    type: "used",
    description: "You used points",
    date: "June 1, 2020",
    time: "09:40 AM",
    amount: -3353.0,
  },
  {
    id: 4,
    type: "earned",
    description: "You earn points",
    date: "June 2, 2020",
    time: "09:40 AM",
    amount: 3607.0,
  },
  {
    id: 5,
    type: "used",
    description: "You used points",
    date: "June 3, 2020",
    time: "09:40 AM",
    amount: -4239.0,
  },
  {
    id: 6,
    type: "earned",
    description: "You earn points",
    date: "June 4, 2020",
    time: "09:40 AM",
    amount: 8800.0,
  },
  {
    id: 7,
    type: "used",
    description: "You used points",
    date: "June 5, 2020",
    time: "09:40 AM",
    amount: -7000.0,
  },
  {
    id: 8,
    type: "earned",
    description: "You earn points",
    date: "June 6, 2020",
    time: "09:40 AM",
    amount: 8000.0,
  },
  {
    id: 9,
    type: "used",
    description: "You used points",
    date: "June 7, 2020",
    time: "09:40 AM",
    amount: -9000.0,
  },
  {
    id: 10,
    type: "earned",
    description: "You earn points",
    date: "June 8, 2020",
    time: "09:40 AM",
    amount: 10000.0,
  },
];

export const faqData = [
  {
    id: 1,
    question: "How do I place an order?",
    answer:
      "ScoreX is greatest medical online consultation app platform in this century",
  },
  {
    id: 2,
    question: "Can I track my order?",
    answer:
      "ScoreX is greatest medical online consultation app platform in this century",
  },
  {
    id: 3,
    question: "What are the shipping options?",
    answer:
      "ScoreX is greatest medical online consultation app platform in this century",
  },
  {
    id: 4,
    question: "What payment methods are accepted?",
    answer:
      "ScoreX is greatest medical online consultation app platform in this century",
  },
  {
    id: 5,
    question: "How can I request a refund?",
    answer:
      "ScoreX is greatest medical online consultation app platform in this century",
  },
];

export const aboutLinks = [
  {
    id: 1,
    title: "Terms and Conditions",
    link: "",
  },
  {
    id: 2,
    title: "Privacy Policy",
    link: "",
  },
  {
    id: 3,
    title: "Job Vacancy",
    link: "",
  },
  {
    id: 4,
    title: "Contact us",
    link: "",
  },
  {
    id: 5,
    title: "Partner",
    link: "",
  },
  {
    id: 6,
    title: "Accessibility",
    link: "",
  },
  {
    id: 7,
    title: "Feedback",
    link: "",
  },
  {
    id: 8,
    title: "Rate us",
    link: "",
  },
  {
    id: 9,
    title: "Passengers List",
    link: "",
  },
  {
    id: 10,
    title: "Passengers List",
    link: "",
  },
];

export const transactions = [
  {
    title: "LDN to JTRs: One Way Trip",
    amount: "- $8489.00",
    date: "May 30, 2020",
    time: "09:40 AM",
    paymentMethod: "AirBook Wallet",
  },
  {
    title: "LDN to JTRs: One Way Trip",
    amount: "- $5918.00",
    date: "May 30, 2020",
    time: "09:40 AM",
    paymentMethod: "AirBook Wallet",
  },
  {
    title: "LDN to JTRs: One Way Trip",
    amount: "- $3353.00",
    date: "May 30, 2020",
    time: "09:40 AM",
    paymentMethod: "AirBook Wallet",
  },
  {
    title: "Top Up Wallet",
    amount: "- $3607.00",
    date: "May 30, 2020",
    time: "09:40 AM",
    paymentMethod: "AirBook Wallet",
  },
  {
    title: "LDN to JTRs: One Way Trip",
    amount: "- $4239.00",
    date: "May 30, 2020",
    time: "09:40 AM",
    paymentMethod: "AirBook Wallet",
  },
  {
    title: "LDN to JTRs: One Way Trip",
    amount: "- $8800.00",
    date: "May 30, 2020",
    time: "09:40 AM",
    paymentMethod: "AirBook Wallet",
  },
];

export const paymentMethods = [
  {
    id: 1,
    name: "Wallet",
    icon: walletIcon,
    balance: "$40,500,00",
  },
  {
    id: 2,
    name: "Paypal",
    icon: paypalIcon,
    balance: null,
  },
  {
    id: 3,
    name: "Google Pay",
    icon: googlePayIcon,
    balance: null,
  },
  {
    id: 4,
    name: "Apple Pay",
    icon: applePayIcon,
    balance: null,
  },
  {
    id: 5,
    name: "*****531254y",
    icon: mastercardIcon,
    balance: null,
  },
  {
    id: 6,
    name: "*****531254",
    icon: cardIcon,
    balance: null,
  },
];

export const carDetailsSlider = [
  {
    id: 1,
    img: carDetailsSliderImg1,
  },
  {
    id: 2,
    img: carDetailsSliderImg2,
  },
  {
    id: 3,
    img: carDetailsSliderImg3,
  },
];
