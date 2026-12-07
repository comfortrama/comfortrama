const site = require("./site.js");
// Builds per-page JSON-LD (breadcrumbs, service, FAQ) from front matter so schema always matches visible content.
module.exports = {
  pageSchemas: (data) => {
    const out = [];
    const url = site.url + (data.page && data.page.url ? data.page.url : "/");
    if (data.breadcrumbs) {
      out.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: data.breadcrumbs.map((b, i) => ({
          "@type": "ListItem", position: i + 1, name: b.name, item: site.url + b.url
        }))
      });
    }
    if (data.serviceName) {
      out.push({
        "@context": "https://schema.org",
        "@type": "Service",
        name: data.serviceName,
        serviceType: data.serviceType || data.serviceName,
        url: url,
        description: data.description,
        provider: { "@id": site.url + "/#business" },
        areaServed: { "@type": "City", name: "Ottawa", containedInPlace: { "@type": "AdministrativeArea", name: "Ontario" } }
      });
    }
    if (data.faqs && data.faqs.length) {
      out.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: data.faqs.map(f => ({
          "@type": "Question", name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
      });
    }
    return out;
  }
};
