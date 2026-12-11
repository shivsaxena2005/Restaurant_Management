// ============================================================
// SINGLE SOURCE OF TRUTH for every restaurant-specific detail.
// Everything below is SAMPLE DATA – replace for each client.
// The website AND the chatbot both read from this file.
// ============================================================
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;

export const restaurant = {
  name: "Saffron & Sage",
  tagline: "Where heritage spice meets modern craft",
  phone: "+91 00000 00000",          // SAMPLE
  whatsapp: "910000000000",          // country code + number, no "+"
  email: "hello@example.com",        // SAMPLE
  address: "12 Sample Road, Civil Lines, Kota, Rajasthan 324001", // SAMPLE
  hero: u("1517248135467-4c7edcad34c4"),
  hours: [
    { days: "Monday – Friday", time: "12:00 PM – 11:00 PM" },
    { days: "Saturday – Sunday", time: "11:30 AM – 11:30 PM" },
  ],
  facilities: ["Free parking", "Air-conditioned dining", "Outdoor seating", "Family seating", "Wheelchair access", "Private party room (up to 30 guests)"],
  offers: [
    { title: "Weekday Lunch Thali", text: "Chef's thali at ₹349, Monday–Friday 12–3 PM." },
    { title: "Birthday Special", text: "Complimentary dessert for the birthday guest with 4+ guests (book in advance)." },
    { title: "Festival Packages", text: "Custom set menus for Diwali, Holi and Eid. Contact us for details." },
  ],
  policies: [
    "Reservations made here are requests; the restaurant confirms by call or WhatsApp.",
    "Tables are held for 15 minutes after the requested time.",
    "Groups of 10+ need to book at least 24 hours ahead.",
    "Jain preparations (no onion/garlic) may be possible on request; please ask staff.",
  ],
  social: { instagram: "https://instagram.com/", facebook: "https://facebook.com/" },
  orderLinks: [],                    // e.g. [{ label: "Order on Zomato", url: "https://..." }]
  story: [
    "Saffron & Sage began as a family kitchen with one conviction: great food is patient food.",
    "Our chefs build every dish from slow-cooked bases, hand-ground spices and produce sourced from local farms each morning.",
    "The room is warm, unhurried and made for long conversations, from quiet dinners to milestone celebrations.",
  ],
  chef: { name: "Chef Arjun Mehra (sample)", bio: "Twenty years across Jaipur, Mumbai and Singapore kitchens, now crafting our seasonal menu." },
  gallery: [
    { cat: "Food", src: u("1414235077428-338989a2e8c0"), alt: "Plated signature dish" },
    { cat: "Interiors", src: u("1555396273-367ea4eb4db5"), alt: "Dining room" },
    { cat: "Food", src: u("1504674900247-0877df9cc836"), alt: "Fresh seasonal plate" },
    { cat: "Outdoor", src: u("1559339352-11d035aa65de"), alt: "Outdoor seating" },
    { cat: "Events", src: u("1517248135467-4c7edcad34c4"), alt: "Evening event setup" },
    { cat: "Kitchen", src: u("1577219491135-ce391730fb2c"), alt: "Chef at work" },
  ],
  reviews: [],                       // add ONLY real, verified reviews: [{ name, text, rating }]
  faqs: [
    { q: "Do you take walk-ins?", a: "Yes, subject to availability. Reservation requests are recommended on weekends." },
    { q: "Do you have Jain options?", a: "Several dishes can be prepared Jain-style on request. Please tell our staff." },
    { q: "Can I host a birthday party?", a: "Yes. We have a private room for up to 30 guests. Send a reservation request with the occasion." },
  ],
  categories: ["Starters", "Main Course", "Indian Cuisine", "Chinese Cuisine", "Fast Food", "Desserts", "Beverages", "Chef's Specials"],
  // spice: 0-3 | veg: true/false | available: true/false
  menu: [
    { name: "Paneer Tikka", cat: "Starters", desc: "Charred cottage cheese, mint chutney.", price: 289, veg: true, spice: 2, available: true, img: u("1567188040759-fb8a883dc6d8") },
    { name: "Chicken Malai Tikka", cat: "Starters", desc: "Creamy, mildly spiced tandoor chicken.", price: 349, veg: false, spice: 1, available: true, img: u("1599487488170-d11ec9c172f0") },
    { name: "Dal Makhani", cat: "Main Course", desc: "Overnight black lentils, butter, cream.", price: 289, veg: true, spice: 1, available: true, img: u("1546833999-b9f581a1996d") },
    { name: "Butter Chicken", cat: "Main Course", desc: "Tandoori chicken in tomato-butter gravy.", price: 399, veg: false, spice: 1, available: true, img: u("1631452180519-c014fe946bc7") },
    { name: "Laal Maas", cat: "Indian Cuisine", desc: "Rajasthani mutton curry, red chilli, ghee.", price: 499, veg: false, spice: 3, available: true, img: u("1585937421612-70a008356fbe") },
    { name: "Gatte ki Sabzi", cat: "Indian Cuisine", desc: "Gram-flour dumplings in yoghurt curry.", price: 279, veg: true, spice: 2, available: true, img: u("1565557623262-b51c2513a641") },
    { name: "Veg Hakka Noodles", cat: "Chinese Cuisine", desc: "Wok-tossed noodles, crisp vegetables.", price: 229, veg: true, spice: 1, available: true, img: u("1585032226651-759b368d7246") },
    { name: "Chilli Chicken", cat: "Chinese Cuisine", desc: "Crisp chicken, peppers, soy-chilli glaze.", price: 329, veg: false, spice: 2, available: false, img: u("1525755662778-989d0524087e") },
    { name: "Loaded Veg Burger", cat: "Fast Food", desc: "Crisp patty, cheese, house sauce, fries.", price: 219, veg: true, spice: 1, available: true, img: u("1568901346375-23c9450c58cd") },
    { name: "Peri-Peri Fries", cat: "Fast Food", desc: "Skin-on fries, peri-peri seasoning.", price: 149, veg: true, spice: 2, available: true, img: u("1573080496219-bb080dd4f877") },
    { name: "Gulab Jamun Tart", cat: "Desserts", desc: "Warm jamun, rabri, pistachio.", price: 189, veg: true, spice: 0, available: true, img: u("1551024601-bec78aea704b") },
    { name: "Chocolate Fondant", cat: "Desserts", desc: "Molten centre, vanilla bean ice cream.", price: 229, veg: true, spice: 0, available: true, img: u("1624353365286-3f8d62daad51") },
    { name: "Masala Chai", cat: "Beverages", desc: "Slow-brewed with ginger and cardamom.", price: 79, veg: true, spice: 0, available: true, img: u("1544145945-f90425340c7e") },
    { name: "Fresh Lime Soda", cat: "Beverages", desc: "Sweet, salted or mixed.", price: 99, veg: true, spice: 0, available: true, img: u("1513558161293-cdaf765ed2fd") },
    { name: "Saffron Biryani", cat: "Chef's Specials", desc: "Dum-cooked basmati, saffron, fried onion, raita.", price: 429, veg: false, spice: 2, available: true, img: u("1563379091339-03b21ab4a4f8") },
    { name: "Sage Paneer Steak", cat: "Chef's Specials", desc: "Sage-butter paneer, millet, roasted vegetables.", price: 379, veg: true, spice: 1, available: true, img: u("1546069901-ba9599a7e63c") },
  ],
};

export const chatbotSuggestions = [
  "Best vegetarian dishes?",
  "Dinner for two under ₹1,000",
  "Are you open on Sunday?",
  "How do I reserve a table?",
];
