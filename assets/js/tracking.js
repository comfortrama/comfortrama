// Google Ads conversion tracking (site-wide). Config tag + gtag() live in the page <head>.
(function () {
  var SEND_TO = "AW-17993415445/VrMbCLeijrwcEJX29oND";

  // Phone click: fire conversion, then follow the tel: link (with a fallback timer).
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href^=\"tel:\"]");
    if (!a || typeof gtag !== "function") return;
    e.preventDefault();
    var done = false;
    function go() { if (done) return; done = true; window.location = a.href; }
    gtag("event", "conversion", { send_to: SEND_TO, value: 1.0, currency: "CAD", event_callback: go });
    setTimeout(go, 800);
  });

  // Quote / booking forms: fire conversion on submit.
  document.querySelectorAll("form[action*=\"web3forms\"]").forEach(function (form) {
    form.addEventListener("submit", function () {
      if (typeof gtag === "function") gtag("event", "conversion", { send_to: SEND_TO });
    });
  });
})();
