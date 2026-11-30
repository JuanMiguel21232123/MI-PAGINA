// Vortex Innovation Studio — página de privacidad (ES/EN)
(function () {
  "use strict";
  var KEY = "vx-lang"; // misma preferencia que la página principal

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var T = {
    es: {
      title: "Política de privacidad | Vortex Innovation Studio",
      desc: "Política de privacidad y tratamiento de datos personales de Vortex Innovation Studio.",
      back: "← Volver al inicio", btn: "EN", label: "EN: switch to English"
    },
    en: {
      title: "Privacy Policy | Vortex Innovation Studio",
      desc: "Privacy policy and personal data processing of Vortex Innovation Studio.",
      back: "← Back to home", btn: "ES", label: "ES: cambiar a español"
    }
  };

  var lang = "es";

  function apply(next) {
    lang = next === "en" ? "en" : "es";
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (el) {
      el.hidden = el.getAttribute("data-lang") !== lang;
    });
    document.title = T[lang].title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", T[lang].desc);
    document.getElementById("backLink").textContent = T[lang].back;
    var b = document.getElementById("langBtn");
    b.textContent = T[lang].btn;
    b.setAttribute("aria-label", T[lang].label);
  }

  function initial() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === "en" || saved === "es") return saved;
    } catch (e) {}
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "es"];
    for (var i = 0; i < prefs.length; i++) {
      var p = String(prefs[i]).toLowerCase();
      if (p.indexOf("es") === 0) return "es";
      if (p.indexOf("en") === 0) return "en";
    }
    return "es";
  }

  document.getElementById("langBtn").addEventListener("click", function () {
    var next = lang === "es" ? "en" : "es";
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply(next);
  });

  apply(initial());
})();
