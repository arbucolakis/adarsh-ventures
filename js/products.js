const PRODUCTS_PER_PAGE = 12;

let allProducts = [];
let filteredProducts = [];
let currentCategory = "all";
let searchQuery = "";
let minPrice = 0;
let maxPrice = Infinity;
let showB2b = false;
let visibleCount = PRODUCTS_PER_PAGE;

document.addEventListener("DOMContentLoaded", initProducts);

async function initProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  try {
    allProducts = await loadProducts();
    if (!Array.isArray(allProducts) || allProducts.length === 0) {
      throw new Error("No products found");
    }
    filteredProducts = [...allProducts];
    renderCategories();
    renderProducts();
    bindFilters();
    bindSidebarToggle();
  } catch (err) {
    console.error("Product catalog error:", err);
    grid.innerHTML =
      '<p class="products-empty">Unable to load products. Please try again later.</p>';
  }
}

async function loadProducts() {
  if (typeof PRODUCTS_DATA !== "undefined" && Array.isArray(PRODUCTS_DATA)) {
    return PRODUCTS_DATA;
  }

  const base = document.body.dataset.base || "";
  const url = new URL(`${base}data/products.json`, window.location.href);
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Failed to load products (${res.status})`);
  }

  return res.json();
}

function bindFilters() {
  const search = document.getElementById("product-search");
  const minInput = document.getElementById("price-min");
  const maxInput = document.getElementById("price-max");
  const b2bToggle = document.getElementById("b2b-toggle");
  const loadMore = document.getElementById("load-more");

  if (search) {
    search.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase();
      applyFilters();
    });
  }

  if (minInput) {
    minInput.addEventListener("change", () => {
      minPrice = Number(minInput.value) || 0;
      applyFilters();
    });
  }

  if (maxInput) {
    maxInput.addEventListener("change", () => {
      maxPrice = Number(maxInput.value) || Infinity;
      applyFilters();
    });
  }

  if (b2bToggle) {
    b2bToggle.addEventListener("change", (e) => {
      showB2b = e.target.checked;
      renderProducts();
    });
  }

  if (loadMore) {
    loadMore.addEventListener("click", () => {
      visibleCount += PRODUCTS_PER_PAGE;
      renderProducts();
    });
  }
}

function bindSidebarToggle() {
  const toggle = document.getElementById("sidebar-toggle");
  const sidebar = document.getElementById("products-sidebar");
  const overlay = document.getElementById("sidebar-overlay");

  if (!toggle || !sidebar) return;

  toggle.addEventListener("click", () => {
    sidebar.classList.add("open");
    overlay?.classList.add("open");
  });

  overlay?.addEventListener("click", closeSidebar);
}

function closeSidebar() {
  document.getElementById("products-sidebar")?.classList.remove("open");
  document.getElementById("sidebar-overlay")?.classList.remove("open");
}

function applyFilters() {
  filteredProducts = allProducts.filter((p) => {
    const matchCategory = currentCategory === "all" || p.category === currentCategory;
    const matchSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.description.toLowerCase().includes(searchQuery);
    const price = showB2b ? p.b2bPrice : p.price;
    const matchPrice = price >= minPrice && price <= maxPrice;
    return matchCategory && matchSearch && matchPrice;
  });
  visibleCount = PRODUCTS_PER_PAGE;
  renderProducts();
  renderCategories();
}

function renderCategories() {
  const list = document.getElementById("category-list");
  if (!list || typeof SITE_CONFIG === "undefined") return;

  const counts = { all: allProducts.length };
  allProducts.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  const categories = Object.entries(SITE_CONFIG.categories);
  let html = `<li>
    <button class="category-btn ${currentCategory === "all" ? "active" : ""}" data-category="all">
      All Products <span class="category-count">${counts.all}</span>
    </button>
  </li>`;

  categories.forEach(([key, cat]) => {
    html += `<li>
      <button class="category-btn ${currentCategory === key ? "active" : ""}" data-category="${key}">
        ${cat.icon} ${cat.label} <span class="category-count">${counts[key] || 0}</span>
      </button>
    </li>`;
  });

  list.innerHTML = html;

  list.querySelectorAll(".category-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.category;
      applyFilters();
      closeSidebar();
    });
  });
}

function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const countEl = document.getElementById("products-count");
  const loadMoreWrap = document.getElementById("load-more-wrap");
  const base = document.body.dataset.base || "";

  if (!grid) return;

  const visible = filteredProducts.slice(0, visibleCount);

  if (countEl) {
    countEl.textContent = `Showing ${visible.length} of ${filteredProducts.length} products`;
  }

  if (visible.length === 0) {
    grid.innerHTML = '<p class="products-empty">No products match your filters. Try adjusting your search.</p>';
    if (loadMoreWrap) loadMoreWrap.style.display = "none";
    return;
  }

  grid.innerHTML = visible
    .map((p) => {
      const catLabel = SITE_CONFIG?.categories[p.category]?.label || p.category;
      const displayPrice = showB2b ? p.b2bPrice : p.price;
      const priceLabel = showB2b ? "B2B Price" : "Retail Price";
      return `
        <article class="product-card">
          <div class="product-card__image">
            <img src="${base}${p.image}" alt="${p.name}" loading="lazy">
          </div>
          <div class="product-card__body">
            <span class="product-card__category">${catLabel}</span>
            <h3>${p.name}</h3>
            <p class="product-card__desc">${p.description}</p>
            <div class="product-card__pricing">
              <div class="product-price">${formatPrice(displayPrice)}</div>
              <div class="product-price--b2b">${priceLabel}${showB2b ? ` · MOQ ${p.moq}` : ` · B2B from ${formatPrice(p.b2bPrice)}`}</div>
            </div>
            <div class="product-card__footer">
              <span class="stock-badge ${p.inStock ? "stock-badge--in" : "stock-badge--out"}">
                ${p.inStock ? "In Stock" : "Out of Stock"}
              </span>
              <a href="${base}contact.html?product=${p.id}" class="btn btn--primary btn--sm">Inquire to Buy</a>
            </div>
          </div>
        </article>`;
    })
    .join("");

  if (loadMoreWrap) {
    loadMoreWrap.style.display = visibleCount < filteredProducts.length ? "block" : "none";
  }
}
