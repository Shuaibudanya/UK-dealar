/* ===== CLIENT CONFIGURATION - edit only this file for each new client ===== */
const BUSINESS = {
  name: "UK DEALER",
  tagline: "Quality Motorcycles. Fair Prices. Trusted Service.",
  owner: "Muhammad Sani",            // Owner's name
  ownerTitle: "Owner",
  phone: "07022473243",
  whatsapp: "07022473243",           // local format ok (leading 0 -> country code)
  countryCode: "234",                // Nigeria
  email: "ukdealer@gmail.com",
  address: "",                       // street address (blank = hidden)
  state: "Kaduna",
  country: "Nigeria",
  mapQuery: "Kaduna, Nigeria",       // used for Google Maps embed
  currency: "₦",
  social: {                          // replace with exact profile URLs (blank = hidden)
    facebook: "https://www.facebook.com/search/top?q=UK%20dealer",
    instagram: "https://www.instagram.com/explore/search/keyword/?q=UK%20dealers",
    tiktok: "https://www.tiktok.com/search?q=UK%20dealers"
  },
  description: "We are a trusted motorcycle dealership committed to providing high-quality, reliable, and affordable motorcycles to our customers. We offer a wide range of motorcycles from different brands and models to meet the needs of individuals, businesses, and commercial riders. Our goal is to make motorcycle buying easy, convenient, and reliable by providing quality products, competitive prices, and excellent customer service.",
  mission: "To provide reliable, affordable motorcycles and excellent service that keep our customers moving.",   // EDIT
  vision: "To be the most trusted motorcycle dealership in our community.",                                      // EDIT
  whyUs: [                                                                                                      // EDIT
    ["Quality Motorcycles", "Carefully selected bikes from different brands."],
    ["Competitive Prices", "Fair, transparent pricing for every budget."],
    ["Wide Selection", "Options for individuals, businesses and commercial riders."],
    ["Excellent Service", "Friendly support before and after your purchase."]
  ]
};

/* Image paths: drop your files in /images with these names (or change the paths).
   Missing images automatically show a labelled placeholder. */
const IMAGES = {
  logo: "images/logo.png", owner: "images/owner.jpg", hero: "images/hero.jpg",
  cover: "images/cover.jpg", about: "images/about.jpg", contact: "images/contact.jpg"
};

/* Motorcycles. price: null shows "Call for price". Sample data - replace entirely. */
const MOTORCYCLES = [
  { id: "bike-1", type: "Sport", name: "Sample Motorcycle 1", brand: "Brand A", model: "Model 1", year: 2024, price: null, condition: "New", engine: "125cc", colours: ["Black","Red"], status: "Available", featured: true,
    short: "Short description of this motorcycle.", description: "Full description of this motorcycle. Replace with the real details.",
    image: "images/bike-1.jpg", gallery: ["images/bike-1-a.jpg","images/bike-1-b.jpg","images/bike-1-c.jpg"] },
  { id: "bike-2", type: "Roadster", name: "Sample Motorcycle 2", brand: "Brand B", model: "Model 2", year: 2023, price: null, condition: "Used", engine: "150cc", colours: ["Blue","Silver"], status: "Available", featured: true,
    short: "Short description of this motorcycle.", description: "Full description of this motorcycle. Replace with the real details.",
    image: "images/bike-2.jpg", gallery: ["images/bike-2-a.jpg","images/bike-2-b.jpg","images/bike-2-c.jpg"] },
  { id: "bike-3", type: "Touring", name: "Sample Motorcycle 3", brand: "Brand C", model: "Model 3", year: 2024, price: null, condition: "New", engine: "200cc", colours: ["Red","White"], status: "Available", featured: true,
    short: "Short description of this motorcycle.", description: "Full description of this motorcycle. Replace with the real details.",
    image: "images/bike-3.jpg", gallery: ["images/bike-3-a.jpg","images/bike-3-b.jpg","images/bike-3-c.jpg"] },
  { id: "bike-4", type: "Urban", name: "Sample Motorcycle 4", brand: "Brand A", model: "Model 4", year: 2022, price: null, condition: "Used", engine: "110cc", colours: ["Black"], status: "Sold", featured: false,
    short: "Short description of this motorcycle.", description: "Full description of this motorcycle. Replace with the real details.",
    image: "images/bike-4.jpg", gallery: ["images/bike-4-a.jpg","images/bike-4-b.jpg"] }
];

/* Special offers. Only fill `discount` / `offerPrice` when the client provides real ones. Empty list = section hidden. */
const OFFERS = [
  { title: "Special Offer Title", bikeId: "bike-1", text: "Describe the offer here.", discount: "", offerPrice: null, image: "images/offer-1.jpg" },
  { title: "Special Offer Title", bikeId: "bike-2", text: "Describe the offer here.", discount: "", offerPrice: null, image: "images/offer-2.jpg" }
];

/* Testimonials: sample placeholders - replace with real customer reviews (empty list = hidden). */
const TESTIMONIALS = [
  { name: "Customer Name", text: "Replace this with a real customer review." },
  { name: "Customer Name", text: "Replace this with a real customer review." },
  { name: "Customer Name", text: "Replace this with a real customer review." }
];

/* Home page extras */
const CATEGORIES = [["Sport","🏍"],["Roadster","🏍"],["Touring","🏍"],["Urban","🛵"],["Electric","⚡"]];   // EDIT
const PROMO = { title: "The Performance Edit", button: "View Collection", link: "motorcycles.html", image: "images/promo.jpg" };           // EDIT
const PERKS = [["◇","Curated Collection"],["₦","Finance Options"],["⚙","Workshop Care"],["⟳","Trade-In"]];                              // EDIT: keep only services the client offers
