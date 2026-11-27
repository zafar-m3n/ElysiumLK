// Page copy drawn from the company profile and the previous website.
// Facts only: no invented figures.

import cosrx from "@/assets/cosrx.png";
import doseandco from "@/assets/doseandco.png";
import jumiso from "@/assets/jumiso.png";
import numbuzin from "@/assets/numbuzin.png";
import somebymi from "@/assets/somebymi.png";
import isntree from "@/assets/isstree.png";
import laneige from "@/assets/laneige.png";
import torriden from "@/assets/torriden.png";
import medicube from "@/assets/medicube.png";
import biodance from "@/assets/biodance.png";
import tocobo from "@/assets/tocobo.png";
import anua from "@/assets/anua.png";
import dnexBoxBottle from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";
import dnexBottle from "@/assets/dnex-vitamin-d3-k2-bottle.webp";
// PLACEHOLDER images for Apex: replace with real photos (see the notes inside each file).
import apexCan from "@/assets/apex/can-placeholder.svg";
import apexLifestyle from "@/assets/apex/lifestyle-placeholder.svg";

export const brands = [
  { id: "cosrx", name: "COSRX", logo: cosrx, origin: "South Korea", exclusive: true },
  { id: "dose-and-co", name: "Dose & Co", logo: doseandco, origin: "New Zealand", exclusive: true },
  { id: "laneige", name: "LANEIGE", logo: laneige, origin: "South Korea" },
  { id: "anua", name: "Anua", logo: anua, origin: "South Korea" },
  { id: "isntree", name: "Isntree", logo: isntree, origin: "South Korea" },
  { id: "medicube", name: "Medicube", logo: medicube, origin: "South Korea" },
  { id: "biodance", name: "Biodance", logo: biodance, origin: "South Korea" },
  { id: "torriden", name: "Torriden", logo: torriden, origin: "South Korea" },
  { id: "numbuzin", name: "Numbuzin", logo: numbuzin, origin: "South Korea" },
  { id: "some-by-mi", name: "Some By Mi", logo: somebymi, origin: "South Korea" },
  { id: "jumiso", name: "Jumiso", logo: jumiso, origin: "South Korea" },
  { id: "tocobo", name: "Tocobo", logo: tocobo, origin: "South Korea" },
];

// Elysium's own brands. Each one has its own product page.
export const ownBrands = [
  {
    id: "d-nex",
    name: "D-NEX",
    product: "Vitamin D3 & K2",
    to: "/products/d-nex-vitamin-d3-k2",
    image: dnexBoxBottle,
    imageAlt: "D-NEX Vitamin D3 and K2 box and bottle",
    // Navbar brands panel card
    thumb: dnexBottle,
    panelColour: "var(--color-ember)",
    panelText: "#ffffff",
    panelNote: "Daily supplement",
    summary:
      "A daily dietary supplement made by Elysium for Sri Lanka. Each capsule combines Vitamin D3 with Vitamin K2 to support bone health and cardiovascular wellness.",
    facts: [
      ["Vitamin D3", "1,000 IU"],
      ["Vitamin K2", "45 mcg"],
      ["Capsules", "120"],
    ],
    enquire: "/contact?topic=d-nex",
  },
  {
    id: "apex",
    name: "Apex",
    product: "[PRODUCT LINE]", // PLACEHOLDER, e.g. "Body Spray"
    to: "/products/apex",
    image: apexCan,
    imageAlt: "[Apex product photo: describe the photo]", // PLACEHOLDER
    summary: "[One or two sentences introducing Apex: who it is for and what makes it different.]", // PLACEHOLDER
    facts: [
      ["Scents", "[3]"], // PLACEHOLDER
      ["Size", "[150 ml]"], // PLACEHOLDER
      ["Format", "[Spray]"], // PLACEHOLDER
    ],
    enquire: "/contact?topic=apex",
    // Navbar brands panel card
    thumb: apexCan,
    panelColour: "#b2d569",
    panelText: "#1a1c20",
    panelNote: "[Short descriptor, e.g. Men's grooming]", // PLACEHOLDER
  },
];

// How a brand reaches the Sri Lankan market with Elysium. A real sequence.
export const process = [
  {
    title: "Registration",
    body: "We work with the National Medicines Regulatory Authority (NMRA) to register each brand and SKU, so products reach the market safely and with the approvals customers trust.",
  },
  {
    title: "Quality systems",
    body: "Fully compliant quality management systems keep product quality and efficacy consistent from import to shelf.",
  },
  {
    title: "Distribution",
    body: "Our sales team supplies pharmacies, hospitals, skin clinics and retailers across the country through a dependable supply chain.",
  },
  {
    title: "Marketing",
    body: "We build demand online and offline: social media, influencers and SEO alongside print, events and sponsorships, under one brand identity.",
  },
  {
    title: "Clinical network",
    body: "Leading Sri Lankan dermatologists and cosmetologists recommend our partner brands to their patients and stock them in their clinics.",
  },
];

export const strengths = [
  {
    title: "Regulatory know-how",
    body: "Years of NMRA registrations for brands and individual products.",
  },
  {
    title: "Financial stability",
    body: "Backed by a family-run import and export group trading across several industries for more than 15 years.",
  },
  {
    title: "A trusted network",
    body: "Long relationships with dermatologists, clinics, hospitals and pharmacy chains.",
  },
  {
    title: "Brand building",
    body: "We took COSRX from introduction to one of the leading skincare brands in Sri Lanka.",
  },
];

export const story = [
  {
    year: "2016",
    title: "Founded",
    body: "Elysium Global Holding starts as a cosmetics operation focused on Indian brands, then sees the potential of Korean and Western mass-market skincare.",
  },
  {
    year: "2019",
    title: "The K-beauty moment",
    body: "As Korean culture grows in Sri Lanka, demand for Korean skincare rises fast. We begin introducing Korean brands to local retailers.",
  },
  {
    year: "2021",
    title: "Exclusive COSRX partner",
    body: "We become the exclusive distributor of COSRX, part of Amorepacific, in Sri Lanka. Product quality and fair pricing drive rapid growth.",
  },
  {
    year: "2022",
    title: "Clinics and pharmacies",
    body: "We build working relationships with dermatologists, cosmetologists, hospitals and clinics, and reach customers through pharmacies, e-commerce and skincare retailers.",
  },
  {
    year: "2023",
    title: "More Korean brands",
    body: "Partnerships with Korean wholesale distributors bring brands such as LANEIGE, Anua, Isntree, Medicube and Biodance to Sri Lanka.",
  },
  {
    year: "2024",
    title: "Marketing leadership",
    body: "Digital campaigns, influencers and SEO run alongside print, events and sponsorships to build a consistent presence for every brand we carry.",
  },
];

export const values = [
  { title: "Innovation", body: "Bringing globally renowned products to Sri Lankan consumers." },
  { title: "Trust", body: "Products of proven quality and efficacy, approved by the national medicines regulator." },
  { title: "Responsibility", body: "Global brands at reasonable prices." },
  { title: "Integrity", body: "Using our expertise, contacts and know-how to grow our partner brands' reach." },
];

export const futurePlans = [
  "Open more sales channels for our partner brands.",
  "Create and run official online and offline presences for each partner brand.",
  "Partner with more dermatologists and skin clinics around Sri Lanka.",
  "Work with retailers and pharmacy chains to secure shelf space for our products.",
];

export const salesChannels = {
  pharmacies: ["Union Chemists", "Jeewaka Pharmacy (Pvt) Ltd", "Handy Pharmacy"],
  clinics: [
    "C-Seven Skin Clinic",
    "The One Rehab & Healthcare",
    "Dr. LJ Cosmetic Clinic",
    "Glowup Skin and Dental Clinic",
    "CHANRI – La Esthetica",
    "Sapphire Clinic",
  ],
};

export const cosrxStrategies = [
  {
    title: "Social media",
    body: "We created and run COSRX Sri Lanka's Instagram, Facebook and TikTok pages to build awareness of the brand and its products.",
  },
  {
    title: "Dermatologists and clinics",
    body: "We partnered with dermatologists and skin clinics, who recommend COSRX products to their patients.",
  },
  {
    title: "Retail and pharmacy chains",
    body: "We affiliated with malls and pharmacy chains to secure shelf space for COSRX products.",
  },
  {
    title: "Regulatory approval",
    body: "We worked with the NMRA to register the COSRX brand and its products.",
  },
];

export const divisions = [
  {
    sector: "Beauty, dermatology and health",
    entity: "Elysium Global Holdings (Pvt) Ltd",
    short: "Elysium Global",
    sectorShort: "Beauty & health",
    body: "Importer, distributor and brand builder for international skincare and dermatology brands, and owner of the D-NEX supplement range.",
    links: [{ label: "Our brands", to: "/brands" }],
  },
  {
    sector: "Sanitaryware and hardware",
    entity: "Revolve Tec (Pvt) Ltd",
    short: "Revolve Tec",
    sectorShort: "Sanitaryware",
    body: "Our sanitaryware and hardware business is built largely around our own brands, developed over the past 20 years. Exclusive distribution partner for Inoxstyle, Italy.",
    links: [{ label: "inoxstyle.com", href: "https://www.inoxstyle.com" }],
  },
  {
    sector: "Flavours, fragrances, tea and spices",
    entity: "Ceylon Flavors & Fragrances (Pvt) Ltd",
    short: "Ceylon Flavors & Fragrances",
    sectorShort: "Flavours, tea & spices",
    body: "Exclusive distribution partner for Grupo Carinsa, Spain, and Argeville, France. Our tea and spice business is built around our own brands.",
    links: [
      { label: "carinsa.com", href: "https://www.carinsa.com" },
      { label: "argeville.com", href: "https://www.argeville.com" },
    ],
  },
  {
    sector: "Pharmaceuticals",
    entity: "Healthtrust (Pvt) Ltd",
    short: "Healthtrust",
    sectorShort: "Pharmaceuticals",
    body: "Serves a wide range of customers, including some of the largest pharmacies and hospitals in Sri Lanka, and holds exclusive distribution rights to a range of OTC vitamins and dermatology products.",
    links: [],
  },
];

export const dnex = {
  name: "D-NEX Vitamin D3 & K2",
  strength: "1,000 IU Vitamin D3 / 45 mcg Vitamin K2",
  count: "120 capsules",
  benefits: [
    {
      title: "Supports bone health",
      body: "Vitamin D3 and K2 together, formulated to support healthy bones as part of a daily routine.",
    },
    {
      title: "Cardiovascular support",
      body: "Designed to support cardiovascular wellness alongside a balanced diet.",
    },
    {
      title: "Easy daily routine",
      body: "120 capsules in one bottle for consistent, everyday use.",
    },
  ],
  specs: [
    ["Product", "D-NEX Vitamin D3 & K2"],
    ["Vitamin D3", "1,000 IU per capsule"],
    ["Vitamin K2", "45 mcg per capsule"],
    ["Format", "Capsules"],
    ["Pack size", "120 capsules"],
    ["Type", "Dietary supplement, non-GMO"],
    ["Brand owner", "Elysium Global Holding"],
    ["Available in", "Sri Lanka"],
  ],
};

// Apex: Elysium's men's grooming brand. Every "[...]" value is a PLACEHOLDER
// to be replaced with the real product details before launch.
export const apex = {
  // From the Apex logo. On the Apex page lime replaces Elysium orange as the accent:
  // lime for fills (buttons, rims, bands), limeInk for lime-coloured text on white,
  // limeWash for soft tints.
  colours: { lime: "#b2d569", limeInk: "#4d6b12", limeWash: "#eef5df", charcoal: "#434343" },
  scents: [
    {
      id: "scent-1",
      name: "[SCENT 1 NAME]",
      personality: "[One-line personality, e.g. for the confident leader]",
      colour: "#b2d569", // PLACEHOLDER accent colour for this scent
      image: apexCan,
      description: "[Two or three sentences describing how scent 1 smells and when to wear it.]",
      notes: { top: ["[top note]", "[top note]"], heart: ["[heart note]", "[heart note]"], base: ["[base note]", "[base note]"] },
    },
    {
      id: "scent-2",
      name: "[SCENT 2 NAME]",
      personality: "[One-line personality]",
      colour: "#7fc3d9", // PLACEHOLDER
      image: apexCan,
      description: "[Two or three sentences describing how scent 2 smells and when to wear it.]",
      notes: { top: ["[top note]", "[top note]"], heart: ["[heart note]", "[heart note]"], base: ["[base note]", "[base note]"] },
    },
    {
      id: "scent-3",
      name: "[SCENT 3 NAME]",
      personality: "[One-line personality]",
      colour: "#e8a45b", // PLACEHOLDER
      image: apexCan,
      description: "[Two or three sentences describing how scent 3 smells and when to wear it.]",
      notes: { top: ["[top note]", "[top note]"], heart: ["[heart note]", "[heart note]"], base: ["[base note]", "[base note]"] },
    },
  ],
  size: "[150 ml]", // PLACEHOLDER
  benefits: ["[Benefit, e.g. long-lasting]", "[Benefit]", "[Benefit]", "[Benefit]"], // PLACEHOLDER
  howToUse: [
    { title: "[Step 1]", body: "[e.g. Shake well before use.]" },
    { title: "[Step 2]", body: "[e.g. Hold the can 15 cm from your body.]" },
    { title: "[Step 3]", body: "[e.g. Spray in short bursts and let it dry.]" },
    { title: "[Step 4]", body: "[e.g. Reapply after workouts or as needed.]" },
  ], // PLACEHOLDER
  gallery: [
    { src: apexLifestyle, alt: "[Lifestyle photo 1: describe it]" },
    { src: apexLifestyle, alt: "[Lifestyle photo 2: describe it]" },
    { src: apexLifestyle, alt: "[Lifestyle photo 3: describe it]" },
  ], // PLACEHOLDER
  ingredients: "[Full ingredient list, exactly as printed on the can.]", // PLACEHOLDER
  claims: ["[e.g. No parabens]", "[e.g. Dermatologically tested]"], // PLACEHOLDER: only claims that are true and approved
  specs: [
    ["Brand", "Apex"],
    ["Product", "[PRODUCT LINE]"],
    ["Scents", "[3]"],
    ["Size", "[150 ml]"],
    ["Format", "[Spray]"],
    ["Brand owner", "Elysium Global Holding"],
    ["Available in", "Sri Lanka"],
  ],
  faqs: [
    { q: "[Question 1, e.g. How long does the scent last?]", a: "[Answer 1]" },
    { q: "[Question 2, e.g. Is it safe for sensitive skin?]", a: "[Answer 2]" },
    { q: "[Question 3, e.g. Which scent should I choose?]", a: "[Answer 3]" },
    { q: "[Question 4, e.g. Where can I buy Apex?]", a: "[Answer 4]" },
  ],
};
