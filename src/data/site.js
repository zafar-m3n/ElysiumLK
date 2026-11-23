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

export const navLeft = [
  { to: "/#brands", label: "Brands", panel: "brands" },
  { to: "/products/d-nex-vitamin-d3-k2", label: "D-NEX" },
  { to: "/services", label: "Services" },
];

export const navRight = [
  { to: "/cosrx-success-story", label: "COSRX story" },
  { to: "/divisions", label: "Divisions" },
  { to: "/about", label: "About" },
];

export const nav = [...navLeft, ...navRight, { to: "/contact", label: "Contact" }];

export const cosrxSocials = [
  { label: "Instagram", handle: "@cosrx_srilanka", href: "https://instagram.com/cosrx_srilanka", icon: "instagram" },
  { label: "Facebook", handle: "@cosrxsrilankaofficial", href: "https://facebook.com/cosrxsrilankaofficial", icon: "facebook" },
  { label: "TikTok", handle: "@cosrx_srilanka", href: "https://tiktok.com/@cosrx_srilanka", icon: "tiktok" },
  { label: "Website", handle: "cosrx.lk", href: "https://cosrx.lk", icon: "web" },
];
