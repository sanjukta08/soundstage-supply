const products = [
  {
    id: "apollo-mini",
    name: "Apollo Mini 2x2 Interface",
    category: "Interfaces",
    price: 349,
    rating: 4.8,
    tag: "Best for home studios",
    image: "assets/interface.svg",
    details: ["2 inputs", "Low-latency monitoring", "USB-C"],
  },
  {
    id: "aurora-mic",
    name: "Aurora LD-1 Condenser Mic",
    category: "Microphones",
    price: 229,
    rating: 4.7,
    tag: "Warm vocal capture",
    image: "assets/microphone.svg",
    details: ["Cardioid pattern", "Shock mount", "Low self-noise"],
  },
  {
    id: "nearfield-five",
    name: "Nearfield Five Studio Monitor",
    category: "Monitors",
    price: 199,
    rating: 4.6,
    tag: "Clear mix translation",
    image: "assets/monitor.svg",
    details: ["5-inch driver", "Room tuning", "Balanced input"],
  },
  {
    id: "keysprint-49",
    name: "KeySprint 49 Controller",
    category: "Controllers",
    price: 179,
    rating: 4.5,
    tag: "Fast creative workflow",
    image: "assets/controller.svg",
    details: ["49 keys", "8 pads", "DAW transport"],
  },
  {
    id: "studio-bundle",
    name: "Creator Studio Bundle",
    category: "Interfaces",
    price: 599,
    rating: 4.9,
    tag: "Most complete starter kit",
    image: "assets/bundle.svg",
    details: ["Interface", "Mic", "Headphones"],
  },
  {
    id: "mixcube-seven",
    name: "MixCube Seven Monitor Pair",
    category: "Monitors",
    price: 429,
    rating: 4.8,
    tag: "Pro mix decisions",
    image: "assets/monitor.svg",
    details: ["Matched pair", "Wide sweet spot", "Boundary EQ"],
  },
];

const state = {
  query: "",
  category: "all",
  sort: "featured",
  cart: [],
  compare: [],
  variant: "A",
};

const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const categorySelect = document.querySelector("#categorySelect");
const sortSelect = document.querySelector("#sortSelect");
const resultStatus = document.querySelector("#resultStatus");
const cartCount = document.querySelector("#cartCount");
const compareCount = document.querySelector("#compareCount");
const cartItems = document.querySelector("#cartItems");
const compareItems = document.querySelector("#compareItems");
const cartTotal = document.querySelector("#cartTotal");
const toast = document.querySelector("#toast");
const heroTitle = document.querySelector("#heroTitle");
const experimentButton = document.querySelector("#experimentButton");

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function getFilteredProducts() {
  const query = state.query.trim().toLowerCase();
  let filtered = products.filter((product) => {
    const matchesCategory = state.category === "all" || product.category === state.category;
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.tag.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  filtered = [...filtered].sort((a, b) => {
    if (state.sort === "price-low") return a.price - b.price;
    if (state.sort === "price-high") return b.price - a.price;
    if (state.sort === "rating") return b.rating - a.rating;
    return products.indexOf(a) - products.indexOf(b);
  });

  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  resultStatus.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "product" : "products"}`;

  productGrid.innerHTML = filtered
    .map((product) => {
      const inCompare = state.compare.includes(product.id);
      return `
        <article class="product-card">
          <div class="product-media">
            <img src="${product.image}" alt="${product.name}" />
          </div>
          <div class="product-body">
            <div>
              <p class="product-category">${product.category}</p>
              <h3>${product.name}</h3>
              <p>${product.tag}</p>
            </div>
            <ul class="detail-list">
              ${product.details.map((detail) => `<li>${detail}</li>`).join("")}
            </ul>
            <div class="product-meta">
              <strong>${formatPrice(product.price)}</strong>
              <span aria-label="Rated ${product.rating} out of 5">Rating ${product.rating}</span>
            </div>
            <div class="card-actions">
              <button class="button primary" type="button" data-action="cart" data-id="${product.id}">
                Add to cart
              </button>
              <button class="button quiet" type="button" data-action="compare" data-id="${product.id}">
                ${inCompare ? "Compared" : "Compare"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCart() {
  cartCount.textContent = state.cart.length;
  if (!state.cart.length) {
    cartItems.innerHTML = `<p class="empty-state">Your cart is ready for the first studio upgrade.</p>`;
    cartTotal.textContent = "$0";
    return;
  }

  const grouped = state.cart.reduce((items, id) => {
    items[id] = (items[id] || 0) + 1;
    return items;
  }, {});

  cartItems.innerHTML = Object.entries(grouped)
    .map(([id, quantity]) => {
      const product = products.find((item) => item.id === id);
      return `
        <div class="line-item">
          <img src="${product.image}" alt="" />
          <div>
            <strong>${product.name}</strong>
            <span>${quantity} x ${formatPrice(product.price)}</span>
          </div>
          <button class="text-button" type="button" data-action="remove-cart" data-id="${id}">Remove</button>
        </div>
      `;
    })
    .join("");

  const total = state.cart.reduce((sum, id) => {
    const product = products.find((item) => item.id === id);
    return sum + product.price;
  }, 0);
  cartTotal.textContent = formatPrice(total);
}

function renderCompare() {
  compareCount.textContent = state.compare.length;
  if (!state.compare.length) {
    compareItems.innerHTML = `<p class="empty-state">Choose up to three products to compare specs side by side.</p>`;
    return;
  }

  compareItems.innerHTML = state.compare
    .map((id) => {
      const product = products.find((item) => item.id === id);
      return `
        <article class="compare-card">
          <img src="${product.image}" alt="" />
          <p class="product-category">${product.category}</p>
          <h3>${product.name}</h3>
          <strong>${formatPrice(product.price)}</strong>
          <ul class="detail-list">
            ${product.details.map((detail) => `<li>${detail}</li>`).join("")}
          </ul>
          <button class="text-button" type="button" data-action="compare" data-id="${product.id}">
            Remove
          </button>
        </article>
      `;
    })
    .join("");
}

function renderAll() {
  renderProducts();
  renderCart();
  renderCompare();
}

function openDrawer(id) {
  const drawer = document.querySelector(`#${id}`);
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  const closeButton = drawer.querySelector(".close-drawer");
  closeButton.focus();
}

function closeDrawer(id) {
  document.querySelector(`#${id}`).setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const { action, id, close } = button.dataset;

  if (action === "cart") {
    state.cart.push(id);
    renderCart();
    showToast("Added to cart");
  }

  if (action === "remove-cart") {
    const index = state.cart.indexOf(id);
    if (index >= 0) state.cart.splice(index, 1);
    renderCart();
  }

  if (action === "compare") {
    if (state.compare.includes(id)) {
      state.compare = state.compare.filter((itemId) => itemId !== id);
    } else if (state.compare.length < 3) {
      state.compare.push(id);
      showToast("Added to comparison");
    } else {
      showToast("Compare is limited to three products");
    }
    renderAll();
  }

  if (close) closeDrawer(close);
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderProducts();
});

categorySelect.addEventListener("change", (event) => {
  state.category = event.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

document.querySelector("#cartToggle").addEventListener("click", () => openDrawer("cartDrawer"));
document.querySelector("#compareToggle").addEventListener("click", () => openDrawer("compareDrawer"));

experimentButton.addEventListener("click", () => {
  state.variant = state.variant === "A" ? "B" : "A";
  document.querySelector(".eyebrow").textContent = `UX experiment ${state.variant}`;
  heroTitle.textContent =
    state.variant === "A"
      ? "Find the right studio gear faster."
      : "Build a better studio with guided picks.";
  showToast(`Experiment variant ${state.variant} active`);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer("cartDrawer");
    closeDrawer("compareDrawer");
  }
});

renderAll();
