// Lightweight event tracking. Works with whatever gtag config is on the page
// (add a GA4 ID to src/_data/site.js and these events start appearing in GA4).
(function () {
  function track(name, params) {
    if (typeof gtag === "function") gtag("event", name, params || {});
  }

  window.cmTrack = track;

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (a) track("phone_click", { link_url: a.getAttribute("href"), page_path: location.pathname });
  });

  window.cmTrackLead = function (form) {
    track("generate_lead", { form_id: form.id || "quote-form", page_path: location.pathname });
  };
})();
