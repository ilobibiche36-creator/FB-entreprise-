document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.FB_CONFIG || {};
  const current = location.pathname.split("/").pop() || "index.html";
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      toggle.textContent = open ? "✕" : "☰";
    });
  }
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.dataset.page === current) a.setAttribute("aria-current", "page");
  });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Remplacement centralisé des coordonnées et informations de l'entreprise.
  document.querySelectorAll("[data-contact]").forEach(el => {
    const key = el.dataset.contact;
    const value = cfg.contact?.[key] || "243851515982";
    el.textContent = value;
  });
  document.querySelectorAll("[data-company]").forEach(el => {
    el.textContent = cfg.company?.[el.dataset.company] || "À définir";
  });

  // Liens sociaux : restent masqués tant qu'une URL réelle n'est pas renseignée.
  document.querySelectorAll("[data-social]").forEach(a => {
    const value = cfg.contact?.[a.dataset.social] || "";
    if (value && value !== "À définir" && /^https:\/\/\S+/i.test(value)) {
      a.href = value; a.target = "_blank"; a.rel = "noopener noreferrer"; a.hidden = false;
    }
  });
  const waLink = document.querySelector("[data-whatsapp-link]");
  const wa = (cfg.contact?.whatsapp || "").replace(/\D/g, "");
  if (waLink && wa && cfg.contact.whatsapp !== "243851515982") {
    waLink.href = `https://wa.me/${wa}`; waLink.target = "_blank"; waLink.rel = "noopener noreferrer"; waLink.hidden = false;
  }

  const services = cfg.services || [];
  const preview = document.querySelector("[data-service-preview]");
  if (preview) preview.innerHTML = services.slice(0,3).map(s => `
    <article class="service-card"><img src="${s.image}" alt="Illustration : ${s.title}"><div class="service-content">
    <h3>${s.title}</h3><p>${s.short}</p><a class="text-link" href="services.html#${s.id}">En savoir plus →</a></div></article>`).join("");
  const all = document.querySelector("[data-all-services]");
  if (all) all.innerHTML = services.map(s => `
    <article class="service-detail" id="${s.id}"><img src="${s.image}" alt="Illustration : ${s.title}">
    <div><h2>${s.title}</h2><p>${s.description}</p><span class="price">${s.price}</span></div></article>`).join("");
  const select = document.getElementById("service");
  if (select) services.forEach(s => {
    const opt = document.createElement("option"); opt.value = s.title; opt.textContent = s.title; select.appendChild(opt);
  });

  // Validation locale uniquement : aucune donnée n'est transmise à un serveur.
  const form = document.getElementById("quote-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const status = document.getElementById("form-status");
    if (!form.reportValidity()) return;
    status.textContent = "Les champs sont valides. Votre demande n’a pas été envoyée : aucun système de réception n’est configuré sur ce site.";
    status.style.color = "#9a6414";
  });
});
