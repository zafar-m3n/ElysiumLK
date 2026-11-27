// Single source of truth for company facts, contacts and navigation.
// Contact details follow the current website (confirmed by the client).

export const company = {
  name: "Elysium Global Holding",
  legalName: "Elysium Global Holdings (Pvt) Ltd",
  founded: 2016,
  domain: "https://elysium.lk",
  address: {
    lines: ["Unit 2, Lot 3, First Floor", "No. 3 1/1, 15th Lane", "Kollupitiya, Colombo"],
    locality: "Colombo",
    country: "LK",
    countryName: "Sri Lanka",
    mapQuery: "15th Lane, Kollupitiya, Colombo, Sri Lanka",
  },
};

export const directors = [
  {
    id: "ayub",
    name: "Ayub Khan",
    initials: "AK",
    role: "Director",
    phone: "+94 743 115 383",
    email: "elysiumglobal.ayubk@gmail.com",
  },
  {
    id: "raisul",
    name: "Raisul Haq",
    initials: "RH",
    role: "Director",
    phone: "+94 772 482 238",
    email: "elysiumglobal.raisulhaq@gmail.com",
  },
];

export const telHref = (phone) => `tel:${phone.replace(/[^+\d]/g, "")}`;

// Main navigation. Own brands are listed in the Brands panel (from `ownBrands`),
// so adding a brand never adds an item to the bar.
export const companyLinks = [
  { to: "/about", label: "About", note: "Our story, values and directors" },
  { to: "/divisions", label: "Divisions", note: "The family group's companies" },
  { to: "/cosrx-success-story", label: "COSRX story", note: "How we built a leading brand" },
];

export const mainNav = [
  { to: "/brands", label: "Brands", panel: "brands" },
  { to: "/services", label: "Services" },
  { label: "Company", children: companyLinks },
  { to: "/contact", label: "Contact" },
];

// Flat list for the footer and the phone menu.
export const nav = [
  { to: "/brands", label: "Brands" },
  { to: "/services", label: "Services" },
  ...companyLinks.map(({ to, label }) => ({ to, label })),
  { to: "/contact", label: "Contact" },
];

export const cosrxSocials = [
  { label: "Instagram", handle: "@cosrx_srilanka", href: "https://instagram.com/cosrx_srilanka", icon: "instagram" },
  { label: "Facebook", handle: "@cosrxsrilankaofficial", href: "https://facebook.com/cosrxsrilankaofficial", icon: "facebook" },
  { label: "TikTok", handle: "@cosrx_srilanka", href: "https://tiktok.com/@cosrx_srilanka", icon: "tiktok" },
  { label: "Website", handle: "cosrx.lk", href: "https://cosrx.lk", icon: "web" },
];
