// Quote forms: send in the background and confirm on the same page (no new tab).
document.querySelectorAll("form.js-quote-form").forEach(function (form) {
  var pageField = form.querySelector('input[name="page_url"]');
  if (pageField) pageField.value = location.href;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.innerHTML;
    var old = form.querySelector(".qf-error");
    if (old) old.remove();
    btn.disabled = true;
    btn.textContent = "Sending...";

    fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.success, body: j }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error("send failed");
        if (window.cmTrackLead) window.cmTrackLead(form);
        var phone = form.getAttribute("data-phone") || "";
        var href = form.getAttribute("data-phone-href") || "";
        var done = document.createElement("div");
        done.className = "qf-success";
        done.setAttribute("role", "status");
        done.innerHTML = "<strong>Thanks, we got your request.</strong><span>We'll call you to confirm the details. If it's urgent, call <a href=\"" + href + "\">" + phone + "</a>.</span>";
        form.parentNode.replaceChild(done, form);
      })
      .catch(function () {
        btn.disabled = false;
        btn.innerHTML = label;
        var err = document.createElement("p");
        err.className = "qf-error";
        err.setAttribute("role", "alert");
        err.innerHTML = "Sorry, that didn't send. Please try again, or call <a href=\"" + (form.getAttribute("data-phone-href") || "") + "\">" + (form.getAttribute("data-phone") || "us") + "</a>.";
        form.appendChild(err);
      });
  });
});
