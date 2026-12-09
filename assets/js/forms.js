// Quote forms: one question at a time, then send in the background and confirm on the same page.
document.querySelectorAll("form.js-quote-form").forEach(function (form) {
  var pageField = form.querySelector('input[name="page_url"]');
  if (pageField) pageField.value = location.href;

  var steps = Array.prototype.slice.call(form.querySelectorAll(".qf-step"));
  var multi = form.classList.contains("qf-multistep") && steps.length > 1;
  var current = 0;
  var errBox = form.querySelector(".qf-field-error");
  var progText = form.querySelector(".qf-progress-text");
  var progBar = form.querySelector(".qf-bar span");
  var btnBack = form.querySelector(".qf-back");
  var btnNext = form.querySelector(".qf-next");

  function track(name, params) { if (window.cmTrack) window.cmTrack(name, params); }
  function showError(msg) { if (errBox) errBox.textContent = msg || ""; }

  function stepMessage(step) {
    var input = step.querySelector("input:not([type=radio]), select, textarea");
    if (step.querySelector("input[type=radio]")) return "Please choose one option.";
    if (!input) return "";
    if (input.type === "tel") return "Please enter a phone number we can reach you at.";
    if (input.name === "name") return "Please enter your name.";
    if (input.name === "address") return "Please enter the address for the visit.";
    return "Please fill this in.";
  }

  function stepValid(step) {
    var radios = step.querySelectorAll("input[type=radio]");
    if (radios.length) return Array.prototype.some.call(radios, function (r) { return r.checked; });
    var input = step.querySelector("input, select, textarea");
    if (!input) return true;
    var v = (input.value || "").trim();
    if (!v) return false;
    if (input.type === "tel") return v.replace(/\D/g, "").length >= 10;
    if (input.name === "address") return v.length >= 5;
    return true;
  }

  function render(focus) {
    steps.forEach(function (s, i) { s.classList.toggle("is-active", i === current); });
    var last = current === steps.length - 1;
    form.classList.toggle("show-back", current > 0);
    form.classList.toggle("show-next", !last && current > 0);
    form.classList.toggle("show-submit", last);
    if (progText) progText.textContent = "Step " + (current + 1) + " of " + steps.length;
    if (progBar) progBar.style.width = ((current + 1) / steps.length * 100) + "%";
    showError("");
    if (focus) {
      var f = steps[current].querySelector("input:not([type=radio]), select, textarea");
      if (f) f.focus();
    }
  }

  function goNext() {
    if (!stepValid(steps[current])) { showError(stepMessage(steps[current])); return; }
    track("quote_step", { step: current + 1 });
    if (current < steps.length - 1) { current++; render(true); }
  }

  if (multi) {
    form.classList.add("is-js");
    render(false);
    if (btnNext) btnNext.addEventListener("click", goNext);
    if (btnBack) btnBack.addEventListener("click", function () { if (current > 0) { current--; render(true); } });
    // Picking a problem moves straight to the next question
    form.querySelectorAll("input[type=radio]").forEach(function (r) {
      r.addEventListener("change", function () { setTimeout(goNext, 180); });
    });
    // Enter advances instead of submitting early
    form.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "radio" && current < steps.length - 1) {
        e.preventDefault();
        goNext();
      }
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (multi) {
      if (current < steps.length - 1) { goNext(); return; }
      if (!stepValid(steps[current])) { showError(stepMessage(steps[current])); return; }
    }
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
