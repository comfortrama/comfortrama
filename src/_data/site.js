// Single source of truth. Change `url` to flip apex <-> www everywhere
// (canonicals, sitemap, robots, OG tags, schema). Also update static/CNAME to match.
module.exports = {
  name: "Comfortrama Heating & Cooling",
  url: "https://comfortrama.com",
  phone: "(613) 422-2939",
  phoneHref: "tel:6134222939",
  email: "comfortrama@gmail.com",
  hours: "Mon – Sat: 8am – 6pm",
  gtagId: "AW-17993415445",
  ga4Id: "G-E2V0L6JLJN", // paste a GA4 measurement ID (G-XXXXXXXXXX) here when you create the property
  reviews: { rating: "5.0", count: 24 },
  logo: "/assets/images/613-422-2939.png",
  logoIcon: "/assets/images/Screenshot_2025-07-05_220316.png",
  ogImage: "/assets/images/LOGO__1_.webp",
  year: new Date().getFullYear(),
  serviceGroups: [
    { title: "Heating", icon: "fa-fire", items: [
      { title: "Furnace Installation & Repair", url: "/pages/furnace.html" },
      { title: "Heating Overview", url: "/pages/heating.html" },
      { title: "HRV / Air Quality", url: "/pages/hrv.html" }
    ]},
    { title: "Cooling", icon: "fa-snowflake", items: [
      { title: "Central Air Conditioning", url: "/pages/cooling.html" },
      { title: "Ductless Mini-Splits", url: "/pages/ductless.html" }
    ]},
    { title: "Water Heating", icon: "fa-droplet", items: [
      { title: "Water Heater Guide", url: "/pages/water-heating.html" },
      { title: "Tank Water Heaters", url: "/pages/water-heater.html" },
      { title: "Water Heater Repair", url: "/pages/water-heater-repair.html" },
      { title: "Tankless Water Heaters", url: "/pages/tankless-water-heater.html" }
    ]},
    { title: "Gas & Fireplaces", icon: "fa-fire-flame-curved", items: [
      { title: "Gas Fireplace Services", url: "/pages/fireplace-gas.html" },
      { title: "Fireplace Repair", url: "/pages/gas-fireplace-repair.html" },
      { title: "Fireplace Installation & Conversion", url: "/pages/gas-fireplace-installation.html" },
      { title: "Fireplace Inspection & Service", url: "/pages/gas-fireplace-maintenance.html" },
      { title: "Fireplace Gas Lines", url: "/pages/fireplace-gas-line.html" },
      { title: "Gas Lines & BBQ Hookups", url: "/pages/gas-lines.html" }
    ]}
  ],
  locations: [
    { title: "Ottawa", url: "/locations/ottawa.html" },
    { title: "Orléans", url: "/locations/orleans.html" },
    { title: "Kanata", url: "/locations/kanata.html" },
    { title: "Nepean", url: "/locations/nepean.html" },
    { title: "Barrhaven", url: "/locations/barrhaven.html" },
    { title: "Stittsville", url: "/locations/stittsville.html" },
    { title: "Gloucester", url: "/locations/gloucester.html" },
    { title: "Manotick", url: "/locations/manotick.html" }
  ]
};
