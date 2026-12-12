/* Shared scripts: header (desktop dropdowns + mobile menu), footer,
   mobile app bar, FAQ accordion, reveal animations, WhatsApp float. */
(function () {
  const ASSET = (p) => (location.pathname.includes("/pages/") ? "../" : "") + p;
  const IS_HOME = !location.pathname.includes("/pages/");

  const NAV = [
    { href: "index.html", label: "Home" },
    { href: "pages/about.html", label: "About Us" },
    { href: "pages/destinations.html", label: "Destinations" },
    { href: "pages/universities.html", label: "Universities" },
    { href: "pages/services.html", label: "Services" },
    { href: "pages/admission.html", label: "Admission" },
    { href: "pages/faq.html", label: "FAQs" },
    { href: "pages/contact.html", label: "Contact Us" },
  ];

  const countryNames = () => ["Malaysia", ...(window.DESTINATIONS || []).map((d) => d.name)];
  const flagOf = (c) => (window.flagSvg ? window.flagSvg(c) : "");

  function currentPath() {
    return location.pathname.split("/").pop() || "index.html";
  }

  /* ================= DESKTOP HEADER ================= */
  function headerHTML() {
    const cur = currentPath();
    const I = (n) => window.Icons.get(n);
    const countries = countryNames();

    const countryLinks = countries.map((c) =>
      `<a href="${ASSET("pages/destinations.html")}">${flagOf(c)} ${c === "Malaysia" ? "Malaysia (Main)" : c}</a>`).join("");

    const uniPanel = `
      <a href="${ASSET("pages/universities.html")}"><span class="panel-icon">${I("building")}</span> Private Universities</a>
      <a href="${ASSET("pages/universities.html")}"><span class="panel-icon">${I("landmark")}</span> Islamic Universities</a>
      <a href="${ASSET("pages/universities.html")}"><span class="panel-icon">${I("graduation-cap")}</span> Public Universities</a>
      <a href="${ASSET("pages/universities.html")}"><span class="panel-icon">${I("search")}</span> Browse All Institutions</a>`;
    const examPanel = `
      <a href="${ASSET("pages/faq.html")}"><span class="panel-icon">${I("book-open")}</span> Academic Requirements</a>
      <a href="${ASSET("pages/admission.html")}"><span class="panel-icon">${I("file-search")}</span> Application Guide</a>
      <a href="${ASSET("pages/faq.html")}"><span class="panel-icon">${I("check-circle")}</span> Entry FAQ</a>`;
    const svcPanel = `
      <a href="${ASSET("pages/services.html")}"><span class="panel-icon">${I("graduation-cap")}</span> Admission Assistance</a>
      <a href="${ASSET("pages/services.html")}"><span class="panel-icon">${I("file-search")}</span> Student Visa Guidance</a>
      <a href="${ASSET("pages/services.html")}"><span class="panel-icon">${I("bed-double")}</span> Accommodation Support</a>
      <a href="${ASSET("pages/services.html")}"><span class="panel-icon">${I("plane-takeoff")}</span> Airport Pickup</a>
      <a href="${ASSET("pages/services.html")}"><span class="panel-icon">${I("clipboard-check")}</span> Pre-departure Briefing</a>`;

    const simpleLink = (n) => {
      const active = n.href === "index.html" ? cur === "index.html" : cur === n.href.split("/").pop();
      return `<li class="nav-item"><a class="nav-link" href="${ASSET(n.href)}"><span class="nav-underline">${n.label}</span></a></li>`;
    };

    const chev = window.Icons.get("chevron-down").replace("<svg ", "<svg class=\"icon chev\" ");

    return `
    <div class="container header-inner" style="max-width:1200px;margin:0 auto">
      <a class="logo" href="${ASSET("index.html")}">
        <img class="logo-img" src="${ASSET("images/logo.png")}" alt="ILMORA GLOBAL EDUCATION logo">
      </a>
      <ul class="desktop-nav" aria-label="Main navigation">
        ${simpleLink(NAV[0])}
        <li class="nav-item" data-dropdown>
          <button class="nav-link" aria-expanded="false"><span class="nav-underline">Countries</span>${chev}</button>
          <div class="nav-panel cols-2"><div class="nav-panel-grid">${countryLinks}</div>
            <div class="nav-panel-center"><a class="btn-outline-pill" href="${ASSET("pages/destinations.html")}">Explore more countries</a></div>
          </div>
        </li>
        <li class="nav-item" data-dropdown>
          <button class="nav-link" aria-expanded="false"><span class="nav-underline">Institutions</span>${chev}</button>
          <div class="nav-panel cols-1">${uniPanel}</div>
        </li>
        <li class="nav-item" data-dropdown>
          <button class="nav-link" aria-expanded="false"><span class="nav-underline">Exams &amp; Guides</span>${chev}</button>
          <div class="nav-panel cols-1">${examPanel}</div>
        </li>
        ${simpleLink(NAV[4]).replace(">Services<", "><span class='nav-underline'>Services</span><")}
        ${simpleLink(NAV[5]).replace(">Admission<", "><span class='nav-underline'>Admission</span><")}
        ${simpleLink(NAV[7]).replace(">Contact Us<", "><span class='nav-underline'>Contact Us</span><")}
      </ul>
      <div class="header-actions">
        <button class="icon-btn" id="hdr-search-btn" aria-label="Open search">${I("search")}</button>
        <a class="btn-register" href="${ASSET("pages/register.html")}">Register</a>
        <a class="btn-login" href="${ASSET("pages/register.html")}">Free Assessment</a>
      </div>
      <div class="header-actions-mobile">
        <a class="btn-login-sm" href="${ASSET("pages/contact.html")}">Free Assessment</a>
        <button class="nav-toggle" id="mobile-menu-btn" aria-label="Open menu">${I("menu")}</button>
      </div>
    </div>`;
  }

  /* ================= MOBILE FULL-SCREEN MENU ================= */
  function mobileMenuHTML() {
    const I = (n) => window.Icons.get(n);
    const chev = I("chevron-down").replace("<svg ", "<svg class=\"icon chev\" ");
    const countries = countryNames();
    const c = window.SITE_CONTACT || {};
    return `
    <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
      <div class="mobile-menu-head">
        <a class="logo" href="${ASSET("index.html")}">
          <img class="logo-img" src="${ASSET("images/logo.png")}" alt="ILMORA GLOBAL EDUCATION logo">
        </a>
        <div class="mm-actions">
          <button id="mm-search" aria-label="Open search">${I("search")}</button>
          <button id="mm-close" aria-label="Close menu">${I("x")}</button>
        </div>
      </div>
      <div class="mobile-menu-body">
        <div class="mobile-group-label">Main Menu</div>
        <div class="mobile-accordion" data-acc>
          <button aria-expanded="false">Countries ${chev}</button>
          <div class="mobile-accordion-body">
            <div class="mobile-flag-grid">
              ${countries.map((cn) => `<a href="${ASSET("pages/destinations.html")}">${flagOf(cn)} ${cn === "Malaysia" ? "Malaysia (Main)" : cn}</a>`).join("")}
            </div>
            <div style="margin-top:16px">
              <a class="btn-primary btn" style="width:100%" href="${ASSET("pages/destinations.html")}">› SEARCH ALL PROGRAMS</a>
            </div>
          </div>
        </div>
        <div class="mobile-links-2col" style="margin-top:6px">
          <a href="${ASSET("pages/universities.html")}">Institutions</a>
          <a href="${ASSET("pages/faq.html")}">Exams</a>
          <a href="${ASSET("index.html#programs")}">Programs</a>
          <a href="${ASSET("pages/services.html")}">Services</a>
        </div>
        <div class="mobile-group-label">About &amp; Services</div>
        <div class="mobile-links-2col">
          <a href="${ASSET("pages/about.html")}">About us</a>
          <a href="${ASSET("pages/contact.html")}">Contact us</a>
          <a href="${ASSET("pages/faq.html")}">FAQs</a>
          <a href="${ASSET("pages/admission.html")}">Admission process</a>
          <a href="${ASSET("pages/services.html")}">Our services</a>
          <a href="${ASSET("pages/destinations.html")}">Study abroad</a>
        </div>
        <div class="mobile-menu-cta">
          ${window.Auth && window.Auth.currentUser()
            ? `<a class="btn-login" style="grid-column:1/-1" href="${ASSET("pages/profile.html")}">My Profile</a>`
            : `<a class="btn-register" href="${ASSET("pages/register.html")}">Register</a>
          <a class="btn-login" href="${ASSET("pages/login.html")}">Login</a>`}
        </div>
        <div class="mobile-phones">
          <a href="${IS_HOME ? "pages/contact.html" : "contact.html"}"><span class="ph-icon">${I("phone")}</span> ${c.phone || "+880 1XXX-XXXXXX"}</a>
          <a href="${IS_HOME ? "pages/contact.html" : "contact.html"}"><span class="ph-icon">${I("mail")}</span> ${c.email || "info@ilmoraglobal.com"}</a>
        </div>
      </div>
    </div>`;
  }

  /* ================= FOOTER ================= */
  function footerHTML() {
    const c = window.SITE_CONTACT || {};
    const I = (n) => window.Icons.get(n);
    const A = (p) => ASSET(p);
    return `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="logo" href="${A("index.html")}" style="margin-bottom:16px">
            <img class="logo-img" src="${ASSET("images/logo.png")}" alt="ILMORA GLOBAL EDUCATION logo">
          </a>
          <p>ILMORA GLOBAL EDUCATION is a study abroad consultancy, providing expert guidance for students aspiring to study abroad — with Malaysia as our main destination.</p>
          <div class="footer-social">
            <a href="${c.facebook || "#"}" aria-label="Facebook">${I("facebook")}</a>
            <a href="${c.instagram || "#"}" aria-label="Instagram">${I("instagram")}</a>
            <a href="${c.youtube || "#"}" aria-label="YouTube">${I("youtube")}</a>
            <a href="${c.linkedin || "#"}" aria-label="LinkedIn">${I("linkedin")}</a>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="${A("pages/destinations.html")}">Countries</a></li>
            <li><a href="${A("pages/universities.html")}">Institutions</a></li>
            <li><a href="${A("index.html#programs")}">Programs</a></li>
            <li><a href="${A("pages/faq.html")}">FAQs</a></li>
            <li><a href="${A("pages/admission.html")}">Admission</a></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><a href="${A("pages/services.html")}">Admission Assistance</a></li>
            <li><a href="${A("pages/services.html")}">Visa Assistance</a></li>
            <li><a href="${A("pages/services.html")}">Accommodation Support</a></li>
            <li><a href="${A("pages/services.html")}">Airport Pickup</a></li>
            <li><a href="${A("pages/services.html")}">Pre-departure Guidance</a></li>
          </ul>
        </div>
        <div class="footer-contact">
          <h4>Contact Us</h4>
          <div><span class="fc-icon">${I("map-pin")}</span><span>${c.address || "Chattagram, Bangladesh"}</span></div>
          <div><span class="fc-icon">${I("phone")}</span><span>${c.phone || "Phone (to be added)"}</span></div>
          <div><span class="fc-icon">${I("mail")}</span><span>${c.email || "Email (to be added)"}</span></div>
        </div>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© ${new Date().getFullYear()} ILMORA GLOBAL EDUCATION. All rights reserved.</span>
      <span><a href="${A("pages/contact.html")}">Contact Us</a><a href="${A("pages/faq.html")}">FAQs</a><a href="${A("pages/about.html")}">About</a></span>
    </div>`;
  }

  /* ================= MOBILE BOTTOM APP BAR ================= */
  function appBarHTML() {
    const I = (n) => window.Icons.get(n);
    const A = (p) => ASSET(p);
    const cur = currentPath() + (location.hash || "");
    const isActive = (names) => names.includes(cur) ? "active" : "";
    return `
    <nav class="mobile-appbar" aria-label="Quick navigation">
      <a href="${A("index.html")}" class="${isActive(["index.html"])}">${I("home")}<span>Home</span></a>
      <a href="${A("index.html#programs")}" class="${isActive(["index.html#programs"])}">${I("book-open")}<span>Course</span></a>
      <a href="${A("pages/universities.html")}" class="${isActive(["universities.html"])}">${I("landmark")}<span>Universities</span></a>
      <a href="${A("pages/register.html")}" class="${isActive(["register.html", "contact.html"])}">${I("send")}<span>Apply</span></a>
      <a href="${A(window.Auth && window.Auth.currentUser() ? "pages/profile.html" : "pages/login.html")}" class="${isActive(["login.html", "profile.html"])}">${I("user")}<span>Profile</span></a>
    </nav>`;
  }

  function whatsAppFloat() {
    const c = window.SITE_CONTACT || {};
    const PAGES = IS_HOME ? "pages/" : "";
    const hasReal = /\d{8,}/.test((c.whatsapp || "").replace(/\D/g, "")) && !(c.whatsapp || "").includes("X");
    const href = hasReal ? `https://wa.me/${c.whatsapp.replace(/\D/g, "")}` : `${PAGES}pages/contact.html`;
    document.body.insertAdjacentHTML("beforeend", `
      <a class="wa-float" href="${href}" ${hasReal ? 'target="_blank" rel="noopener"' : 'title="WhatsApp number coming soon"'} aria-label="WhatsApp">
        <img src="${ASSET("images/whatsapp.png")}" alt="" aria-hidden="true">
      </a>`);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");
    if (header) {
      header.innerHTML = headerHTML();
    }
    // Mobile menu must live on <body>, NOT inside the sticky header —
    // otherwise the header's stacking context lets the topbar paint over it.
    if (header && !document.getElementById("mobile-menu")) {
      document.body.insertAdjacentHTML("beforeend", mobileMenuHTML());
    }
    if (footer) footer.innerHTML = footerHTML();
    document.body.insertAdjacentHTML("beforeend", appBarHTML());
    whatsAppFloat();

    /* Bottom app bar: keep active state in sync with the page + hash (Course tab) */
    const syncAppBar = () => {
      const bar = document.querySelector(".mobile-appbar");
      if (!bar) return;
      const cur = currentPath() + (location.hash || "");
      const match = { "index.html": 0, "index.html#programs": 1, "universities.html": 2, "register.html": 3, "contact.html": 3, "login.html": 4 };
      const activeIdx = match[cur] !== undefined ? match[cur] : null;
      bar.querySelectorAll("a").forEach((a, i) => a.classList.toggle("active", i === activeIdx));
    };
    window.addEventListener("hashchange", syncAppBar);
    syncAppBar();

    /* Desktop dropdowns: click to toggle, hover opens, click-outside closes */
    document.querySelectorAll("[data-dropdown]").forEach((item) => {
      const btn = item.querySelector(":scope > .nav-link");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = item.classList.contains("open");
        document.querySelectorAll("[data-dropdown].open").forEach((o) => { o.classList.remove("open"); o.querySelector(".nav-link").setAttribute("aria-expanded", "false"); });
        if (!open) { item.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
      });
      item.addEventListener("mouseenter", () => { if (window.matchMedia("(min-width:1024px)").matches) item.classList.add("open"); });
      item.addEventListener("mouseleave", () => item.classList.remove("open"));
    });
    document.addEventListener("click", () => {
      document.querySelectorAll("[data-dropdown].open").forEach((o) => { o.classList.remove("open"); o.querySelector(".nav-link").setAttribute("aria-expanded", "false"); });
    });

    /* Mobile menu open/close */
    const menu = document.getElementById("mobile-menu");
    const openBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("mm-close");
    if (menu && openBtn) {
      openBtn.addEventListener("click", () => { menu.classList.add("open"); menu.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; });
      closeBtn.addEventListener("click", () => { menu.classList.remove("open"); menu.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; });
      menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.classList.remove("open"); document.body.style.overflow = ""; }));
    }

    /* Mobile menu accordions */
    document.querySelectorAll(".mobile-accordion").forEach((acc) => {
      const btn = acc.querySelector(":scope > button");
      btn.addEventListener("click", () => {
        const open = acc.classList.toggle("open");
        btn.setAttribute("aria-expanded", open);
      });
    });

    /* Topbar "More" panel (mobile) */
    const moreBtn = document.querySelector(".topbar-more");
    if (moreBtn) {
      moreBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        moreBtn.closest(".topbar-more-wrap").classList.toggle("open");
      });
      document.addEventListener("click", () => document.querySelectorAll(".topbar-more-wrap.open").forEach((w) => w.classList.remove("open")));
    }

    /* Header search button scrolls to homepage search */
    const searchBtn = document.getElementById("hdr-search-btn");
    if (searchBtn) searchBtn.addEventListener("click", () => {
      const target = document.getElementById("search");
      if (target) target.scrollIntoView({ behavior: "smooth" });
      else location.href = ASSET("index.html#search");
    });
    const mmSearch = document.getElementById("mm-search");
    if (mmSearch) mmSearch.addEventListener("click", () => {
      menu.classList.remove("open"); document.body.style.overflow = "";
      const target = document.getElementById("search");
      if (target) target.scrollIntoView({ behavior: "smooth" }); else location.href = ASSET("index.html#search");
    });

    /* Scroll reveal */
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    /* FAQ accordions */
    document.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const wasOpen = item.classList.contains("open");
        item.parentElement.querySelectorAll(".faq-item.open").forEach((i) => i.classList.remove("open"));
        if (!wasOpen) item.classList.add("open");
      });
    });
  });
})();

