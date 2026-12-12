/* Renderers that build cards/sections from js/data.js */
(function () {
  const PALETTE = ["#1d3a6b", "#2b4a7d", "#3a5a8f", "#16305c", "#24507e"];
  const initials = (name) =>
    name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "UNI";
  const hash = (s) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);
  const PAGES = location.pathname.includes("/pages/") ? "" : "pages/";

  window.Render = {
    stepCard: (s) => `
      <article class="step-card reveal">
        <div class="step-num">${s.n}</div>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </article>`,

    faqItem: (f) => `
      <div class="faq-item reveal">
        <button class="faq-q" aria-expanded="false">
          <span>${f.q}</span><span class="chev">${window.Icons.get("chevron-down")}</span>
        </button>
        <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
      </div>`,
  };
})();
