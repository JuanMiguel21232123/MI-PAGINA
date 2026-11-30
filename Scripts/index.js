// Vortex Innovation Studio — comportamiento de la página informativa

// Idiomas (ES por defecto, EN automático según el navegador, con botón para cambiar)
(function () {
  "use strict";

  // El español es el texto que ya está en el HTML; aquí solo va la traducción al inglés.
  var EN = {
    navlabel: "Main navigation",
    brandlabel: "Vortex Innovation Studio, home",
    nav_home: "Home", nav_about: "About", nav_services: "Services",
    nav_pricing: "Pricing", nav_portfolio: "Portfolio", nav_contact: "Contact",

    hero_eyebrow: "WEB DESIGN & DEVELOPMENT",
    hero_h1: "Websites for your business <em>that do it justice.</em>",
    hero_text: "At Vortex Innovation Studio we build websites with their own character for businesses that want to look better and take orders and bookings without the hassle.",
    hero_cta1: "See portfolio",
    hero_cta2: "Get in touch",

    about_eyebrow: "ABOUT US",
    about_h2: "A small studio, with care in every detail.",
    about_p1: "Vortex Innovation Studio is a startup dedicated to designing and building websites for businesses: stores, restaurants, barbershops, gift shops and more.",
    about_p2: "Every site is made with the business and its customers in mind. It looks great on a phone, loads fast and leads customers to what matters: ordering, booking or messaging you on WhatsApp.",
    about_count: "websites published<br>for businesses",
    pr1_t: "Custom design",
    pr1_p: "Different colors, typography and structure for every business. No repeated templates.",
    pr2_t: "Built for mobile",
    pr2_p: "Your customers arrive from their phones, so every site is designed for small screens first.",
    pr3_t: "Easy to manage",
    pr3_p: "A dashboard so you can change products, prices and content whenever you need.",

    f_eyebrow: "WHO IS BEHIND IT",
    f_role: "Founder and developer · Villamaría, Caldas, Colombia",
    f_q1: "You can achieve anything as long as you have “that” mindset: create, innovate, design a plan and execute. Count on me to build whatever you want for your business.",
    f_q2: "You only live once, so make the most of every day.",
    f_social: "Personal Instagram · @444.0_boter0 ↗",
    ig_label: "@444.0_boter0, personal Instagram of Juan Miguel Ospina Botero",

    s_eyebrow: "SERVICES",
    s_h2: "What we do for your business.",
    s1_t: "Custom websites",
    s1_p: "A design made for your brand, with the sections your business needs and clear navigation on phone and desktop.",
    s2_t: "Catalog and WhatsApp orders",
    s2_p: "Products with photos and prices, a cart, and an order message ready to send on WhatsApp, with payment in cash or Nequi if you need it.",
    s3_t: "Online booking",
    s3_p: "Your customer picks the service, the professional, the date and the time. You review and approve each request.",
    s4_t: "Admin dashboard",
    s4_p: "Update your catalog, prices and content on your own, without depending on anyone for every change.",

    pr_eyebrow: "PRICING & PROCESS",
    pr_h2: "A clear price, with no surprises.",
    pr_first: "Quote",
    pr_amount: "Tailored to you",
    pr_was: "Tell us what you need. <b>Get in touch</b> and we’ll send you a proposal.",
    pr_cta: "Request a quote",
    inc_label: "What the plan includes",
    inc1: "<b>Maintenance and support</b> for as long as your site is active.",
    inc2: "<b>Major changes during the first month.</b> After that they are charged separately.",
    inc3: "<b>Database included</b> in the price.",
    inc4: "<b>Delivery in under a week.</b>",
    inc7: "<b>Custom domain not included.</b> If you want one (for example, yourbusiness.com), it is paid separately.",
    inc5: "<b>Contract</b> signed at delivery.",
    inc6: "<b>Payments via Nequi and Bancolombia.</b>",
    dm_tag: "Optional .com domain",
    dm_amount: "$11.17 USD",
    dm_per: "per year",
    dm_note: "Cloudflare price, reference as of November 2026. It is paid <b>separately</b> from the price we agree on for your website.",
    dm_title: "What is a domain?",
    dm_p1: "A domain is your website’s address on the internet, for example yourbusiness.com. It is what your customers type to find you, and what you can put on your Instagram or your business cards.",
    dm_p2: "Your site works without a custom domain, using a free address (like yourbusiness.pages.dev). Having your own is optional: it looks more professional and is easier to remember.",
    dm_p3: "If you want one, I buy it for you and charge you exactly what it costs, with no profit. It renews every year at the same price. If the price changes, I confirm the exact amount with you before buying.",
    steps_title: "How we work",
    st1_t: "We talk about your business",
    st1_p: "You tell me what you sell and what you need. Once you decide to hire, a 50% deposit is paid.",
    st2_t: "Design and development",
    st2_p: "I build your site to fit your business. It takes less than a week.",
    st3_t: "Delivery and contract",
    st3_p: "I hand over the finished, working site and we sign the contract.",
    st4_t: "First month and support",
    st4_p: "You make any major changes you need. After that I continue with maintenance and support.",

    po_eyebrow: "PORTFOLIO",
    po_h2: "Websites that are already live.",
    po_lead: "Seven projects across different kinds of business. Open any of them to see it in action.",
    c1_tag: "Store",
    c1_p: "Makeup and jewelry store for women, with organized collections and orders confirmed via WhatsApp.",
    c2_tag: "Catalog and repair service",
    c2_p: "Consoles, video games and accessories with a catalog, a repair page, opening hours and location.",
    c3_tag: "Restaurant",
    c3_p: "Menu with featured dishes, a WhatsApp order cart and payment in cash or Nequi. Demo site.",
    c4_tag: "Store",
    c4_p: "Store with age verification, collections of smoking accessories, vapes and clothing, and a location map.",
    c5_tag: "Bookings",
    c5_p: "Barbershop with appointment booking: the customer picks the service, barber, date and time, and the business approves the request.",
    c6_tag: "Gift shop",
    c6_p: "Surprise boxes, breakfasts and flowers with a catalog, cart and WhatsApp ordering.",
    c7_tag: "Clothing store",
    c7_p: "Youth clothing by category, with nationwide shipping, returns within 30 days and WhatsApp ordering.",
    visit: "VISIT ↗",
    visit_label: "Visit the {name} website",

    ct_eyebrow: "CONTACT",
    ct_h2: "Let’s talk about your <em>website.</em>",
    ct_lead: "Tell us what your business sells or offers and we’ll get back to you with ideas and a proposal.",
    wa_href: "https://wa.me/573207249502?text=Hi%2C%20I%27d%20like%20information%20about%20a%20website%20for%20my%20business.",
    wa_label: "320 724 9502, message Vortex Innovation Studio on WhatsApp",
    ct_mail: "Email",
    ct_ig: "Personal Instagram",
    ct_loc: "Location",
    copy: "Copy",

    fm_title: "Tell us about your business",
    fm_name: "Your name",
    fm_biz: "What kind of business do you have?",
    fm_biz_ph: "E.g. clothing store, barbershop, restaurant",
    fm_need: "What do you need?",
    opt1: "A new website",
    opt2: "Catalog and WhatsApp orders",
    opt3: "Online booking",
    opt4: "Improve a site I already have",
    opt5: "Something else",
    fm_msg: "Message",
    fm_msg_ph: "Briefly tell us what you want to achieve",
    fm_consent: "I accept the <a href=\"privacidad.html\" target=\"_blank\" rel=\"noopener\">Privacy Policy</a> and authorize the processing of my data to answer my inquiry.",
    privacy: "Privacy policy",
    fm_wa: "Send via WhatsApp",
    fm_mail: "Send via email",
    fm_note: "Your WhatsApp or email opens with the message already written. You just need to send it.",
    rights: "All rights reserved."
  };

  // Textos que genera el script (en ambos idiomas)
  var UI = {
    es: {
      menu: "MENÚ", close: "CERRAR", copied: "Copiado", copy: "Copiar",
      needName: "Escribe tu nombre para continuar.",
      needConsent: "Marca la casilla de privacidad para continuar.",
      hi: "Hola, soy {n}.", biz: "Mi negocio: {b}.", need: "Necesito: {x}.",
      subject: "Consulta de {n} (página web)",
      mailFallback: "Si no se abrió tu correo, escríbenos a {m}.",
      waOpened: "Se abrió WhatsApp con tu mensaje. Solo falta enviarlo.",
      switchLabel: "EN: switch to English", switchText: "EN"
    },
    en: {
      menu: "MENU", close: "CLOSE", copied: "Copied", copy: "Copy",
      needName: "Please enter your name to continue.",
      needConsent: "Please check the privacy box to continue.",
      hi: "Hi, I'm {n}.", biz: "My business: {b}.", need: "I need: {x}.",
      subject: "Inquiry from {n} (website)",
      mailFallback: "If your email app didn't open, write to us at {m}.",
      waOpened: "WhatsApp opened with your message. You just need to send it.",
      switchLabel: "ES: cambiar a español", switchText: "ES"
    }
  };

  var KEY = "vx-lang";
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n], [data-i18n-attr]"));

  // Guarda el texto original en español para poder volver a él
  nodes.forEach(function (el) {
    if (el.hasAttribute("data-i18n")) el._es = el.innerHTML;
    if (el.hasAttribute("data-i18n-attr")) {
      el._esAttr = {};
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var a = pair.split(":")[0];
        el._esAttr[a] = el.getAttribute(a);
      });
    }
  });
  var meta = {
    title: document.title,
    desc: (document.querySelector('meta[name="description"]') || {}).content,
    ogTitle: (document.querySelector('meta[property="og:title"]') || {}).content,
    ogDesc: (document.querySelector('meta[property="og:description"]') || {}).content,
    twTitle: (document.querySelector('meta[name="twitter:title"]') || {}).content,
    twDesc: (document.querySelector('meta[name="twitter:description"]') || {}).content
  };
  var META_EN = {
    title: "Vortex Innovation Studio | Websites for businesses",
    desc: "Website design and development for businesses: online stores, catalogs with WhatsApp ordering and online booking. Based in Villamaría, Caldas, Colombia.",
    og: "We design websites with their own character for businesses: stores, catalogs with WhatsApp ordering and online booking."
  };

  function setMeta(sel, val) {
    var m = document.querySelector(sel);
    if (m && val) m.setAttribute("content", val);
  }

  var lang = "es";

  function apply(next) {
    lang = next === "en" ? "en" : "es";
    var en = lang === "en";
    document.documentElement.lang = en ? "en" : "es";

    nodes.forEach(function (el) {
      if (el.hasAttribute("data-i18n")) {
        var k = el.getAttribute("data-i18n");
        el.innerHTML = en && EN[k] != null ? EN[k] : el._es;
      }
      if (el.hasAttribute("data-i18n-attr")) {
        el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
          var parts = pair.split(":"), a = parts[0], k2 = parts[1];
          var v = en && EN[k2] != null ? EN[k2] : el._esAttr[a];
          if (el.dataset && el.dataset.name) v = v.replace("{name}", el.dataset.name);
          el.setAttribute(a, v);
        });
      }
    });

    document.title = en ? META_EN.title : meta.title;
    setMeta('meta[name="description"]', en ? META_EN.desc : meta.desc);
    setMeta('meta[property="og:title"]', en ? META_EN.title : meta.ogTitle);
    setMeta('meta[property="og:description"]', en ? META_EN.og : meta.ogDesc);
    setMeta('meta[property="og:locale"]', en ? "en_US" : "es_CO");
    setMeta('meta[name="twitter:title"]', en ? META_EN.title : meta.twTitle);
    setMeta('meta[name="twitter:description"]', en ? META_EN.og : meta.twDesc);

    var langBtn = document.getElementById("langBtn");
    if (langBtn) {
      langBtn.textContent = UI[lang].switchText;
      langBtn.setAttribute("aria-label", UI[lang].switchLabel);
    }
    var menuBtn = document.getElementById("menuBtn");
    var menu = document.getElementById("menu");
    if (menuBtn && menu) {
      menuBtn.textContent = menu.classList.contains("open") ? UI[lang].close : UI[lang].menu;
    }
    document.dispatchEvent(new CustomEvent("vxlang", { detail: lang }));
  }

  // Idioma inicial: lo que eligió la persona > idioma del navegador > español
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

  window.vx = {
    lang: function () { return lang; },
    t: function (key, vars) {
      var s = UI[lang][key] || "";
      for (var k in vars || {}) s = s.replace("{" + k + "}", vars[k]);
      return s;
    }
  };

  var langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = lang === "es" ? "en" : "es";
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
  }

  apply(initial());
})();

(function () {
  "use strict";

  // Año del pie de página
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Menú en celular
  var btn = document.getElementById("menuBtn");
  var menu = document.getElementById("menu");
  function setOpen(open) {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? window.vx.t("close") : window.vx.t("menu");
  }
  if (btn && menu) {
    btn.addEventListener("click", function () {
      setOpen(!menu.classList.contains("open"));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  // Resalta en la barra la sección que se está viendo
  var links = Array.prototype.slice.call(document.querySelectorAll("a.nav"));
  var map = {};
  links.forEach(function (a) {
    map[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.removeAttribute("aria-current"); });
          map[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }
})();

// Formulario de contacto: arma el mensaje y abre WhatsApp o el correo
(function () {
  "use strict";
  var WA = "573207249502";
  var MAIL = "vortexinnovation2026@gmail.com";
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  if (!form) return;
  var T = window.vx.t;

  var via = "whatsapp";
  Array.prototype.forEach.call(form.querySelectorAll("button[data-via]"), function (b) {
    b.addEventListener("click", function () { via = b.getAttribute("data-via"); });
  });

  // Al cambiar de idioma, el aviso vuelve a su texto normal
  document.addEventListener("vxlang", function () {
    note.className = "form-note";
    form.elements.name.removeAttribute("aria-invalid");
    form.elements.consent.removeAttribute("aria-invalid");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var business = form.elements.business.value.trim();
    var need = form.elements.need.value;
    var msg = form.elements.message.value.trim();

    if (!name) {
      form.elements.name.setAttribute("aria-invalid", "true");
      form.elements.name.focus();
      note.textContent = T("needName");
      note.className = "form-note err";
      return;
    }
    form.elements.name.removeAttribute("aria-invalid");
    if (!form.elements.consent.checked) {
      form.elements.consent.setAttribute("aria-invalid", "true");
      form.elements.consent.focus();
      note.textContent = T("needConsent");
      note.className = "form-note err";
      return;
    }
    form.elements.consent.removeAttribute("aria-invalid");
    note.className = "form-note";

    var lines = [T("hi", { n: name })];
    if (business) lines.push(T("biz", { b: business }));
    lines.push(T("need", { x: need }));
    if (msg) lines.push("", msg);
    var text = lines.join("\n");

    if (via === "email") {
      var url = "mailto:" + MAIL + "?subject=" + encodeURIComponent(T("subject", { n: name })) + "&body=" + encodeURIComponent(text);
      window.location.href = url;
      note.textContent = T("mailFallback", { m: MAIL });
    } else {
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      note.textContent = T("waOpened");
    }
  });

  // Copiar correo
  var copy = document.getElementById("copyMail");
  if (copy) {
    copy.addEventListener("click", function () {
      var v = copy.getAttribute("data-copy");
      var done = function () {
        copy.textContent = T("copied");
        setTimeout(function () { copy.textContent = T("copy"); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(v).then(done, function () {});
      }
    });
  }
})();
