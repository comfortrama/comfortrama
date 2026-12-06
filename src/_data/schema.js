const site = require("./site.js");
module.exports = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  "@id": site.url + "/#business",
  name: site.name,
  url: site.url + "/",
  telephone: "+1-613-422-2939",
  email: site.email,
  logo: site.url + site.logo,
  image: site.url + site.ogImage,
  priceRange: "$$",
  areaServed: site.locations.map(l => ({ "@type": "City", name: l.title })),
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    opens: "08:00", closes: "18:00"
  }]
};
