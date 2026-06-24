document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initFaqAccordion();
  initLayout();
  initContactForm();
});

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

function initFaqAccordion() {
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });
}

function initLayout() {
  if (typeof SITE_CONFIG === "undefined") return;

  const base = document.body.dataset.base || "";
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  const currentPage = document.body.dataset.page || "";

  const navLinks = [
    { href: `${base}index.html`, label: "Home", page: "home" },
    { href: `${base}about.html`, label: "About", page: "about" },
    { href: `${base}products.html`, label: "Products", page: "products" },
    { href: `${base}b2b.html`, label: "B2B & Wholesale", page: "b2b" },
    { href: `${base}contact.html`, label: "Contact", page: "contact" }
  ];

  if (header) {
    header.innerHTML = `
      <div class="container site-header__inner">
        <a href="${base}index.html" class="site-logo">
          <span>${SITE_CONFIG.companyName}</span>
        </a>
        <button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <nav class="site-nav" aria-label="Main navigation">
          ${navLinks.map((l) => `<a href="${l.href}" class="${currentPage === l.page ? "active" : ""}">${l.label}</a>`).join("")}
        </nav>
      </div>`;
    initMobileNav();
  }

  if (footer) {
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${base}index.html" class="site-logo">
              <span>${SITE_CONFIG.companyName}</span>
            </a>
            <p>${SITE_CONFIG.tagline}</p>
            <p class="footer-gstin">GSTIN: ${SITE_CONFIG.gstin}</p>
          </div>
          <div class="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="${base}about.html">About Us</a></li>
              <li><a href="${base}products.html">Products</a></li>
              <li><a href="${base}b2b.html">B2B & Wholesale</a></li>
              <li><a href="${base}gst-compliance.html">GST Compliance</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="${base}contact.html">Contact Us</a></li>
              <li><a href="${base}legal/shipping-returns.html">Shipping & Returns</a></li>
              <li><a href="${base}legal/privacy.html">Privacy Policy</a></li>
              <li><a href="${base}legal/terms.html">Terms of Service</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></li>
              <li><a href="tel:${SITE_CONFIG.phone.replace(/\s/g, "")}">${SITE_CONFIG.phone}</a></li>
              <li>${SITE_CONFIG.address}</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} ${SITE_CONFIG.companyName}. All rights reserved.</span>
          <span>E-Commerce & Multi-Category Ventures</span>
        </div>
      </div>`;
  }

  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (SITE_CONFIG[key]) el.textContent = SITE_CONFIG[key];
  });
}

function initContactForm() {
  const form = document.getElementById("inquiry-form");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("product");
  const productField = form.querySelector('[name="product"]');

  if (productId && productField) {
    productField.value = productId;
  }

  if (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.formspreeEndpoint) {
    form.action = SITE_CONFIG.formspreeEndpoint;
  }
}
