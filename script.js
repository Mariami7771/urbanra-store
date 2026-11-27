const PRODUCTS = [
  {
    id: "m-hoodie-1",
    name: "ტყისფერი ოვერსაიზ ჰუდი",
    gender: "men",
    subcat: "hoodie",
    price: 145,
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "m-jacket-1",
    name: "სალბისფერი ურბანული ქურთუკი",
    gender: "men",
    subcat: "jacket",
    price: 195,
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "m-top-1",
    name: "მინიმალისტური ზედა პერანგი",
    gender: "men",
    subcat: "top",
    price: 89,
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "m-bottom-1",
    name: "თავისუფალი ჭრის შარვალი",
    gender: "men",
    subcat: "bottom",
    price: 125,
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "w-dress-1",
    name: "ზურმუხტისფერი სილუეტის კაბა",
    gender: "women",
    subcat: "dress",
    price: 165,
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "w-jacket-1",
    name: "მოკლე ზამთრის ქურთუკი",
    gender: "women",
    subcat: "jacket",
    price: 210,
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "w-top-1",
    name: "სალბისფერი ტრიკოტაჟის ზედა",
    gender: "women",
    subcat: "top",
    price: 78,
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "w-bottom-1",
    name: "მაღალწელიანი ფართო შარვალი",
    gender: "women",
    subcat: "bottom",
    price: 135,
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=80"
  }
];

const FREE_SHIPPING_THRESHOLD = 150;
const DELIVERY_FEE = 10;

let state = {
  gender: "all",
  subcat: "all",
  search: "",
  sort: "featured",
  selectedSizes: {},
  cart: []
};

PRODUCTS.forEach((p) => {
  state.selectedSizes[p.id] = p.sizes[1] || p.sizes[0];
});

// DOM ელემენტები
const productsGrid = document.getElementById("products-grid");
const catalogTitle = document.getElementById("catalog-title");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");

const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsEl = document.getElementById("cart-items");
const cartBadge = document.getElementById("cart-badge");
const cartCountLabel = document.getElementById("cart-count-label");
const shippingText = document.getElementById("shipping-text");
const shippingBar = document.getElementById("shipping-bar");
const deliveryCostEl = document.getElementById("delivery-cost");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

const checkoutModal = document.getElementById("checkout-modal");
const checkoutForm = document.getElementById("checkout-form");
const orderSuccess = document.getElementById("order-success");
const modalTotalAmount = document.getElementById("modal-total-amount");
const lookbookModal = document.getElementById("lookbook-modal");
const toastEl = document.getElementById("toast");
const toastText = document.getElementById("toast-text");

function showToast(msg) {
  toastText.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function getGenderLabel(gender) {
  if (gender === "women") return "ქალის";
  if (gender === "men") return "კაცის";
  return "ყველა";
}

function updateCatalogTitle() {
  if (state.gender === "women") {
    catalogTitle.textContent = "ქალის ტანსაცმელი";
  } else if (state.gender === "men") {
    catalogTitle.textContent = "კაცის ტანსაცმელი";
  } else {
    catalogTitle.textContent = "ყველა ტანსაცმელი";
  }

  document.querySelectorAll(".gender-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.gender === state.gender);
  });
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((item) => {
    const matchesGender = state.gender === "all" || item.gender === state.gender;
    const matchesSubcat = state.subcat === "all" || item.subcat === state.subcat;
    const matchesSearch = item.name.toLowerCase().includes(state.search.trim().toLowerCase());
    return matchesGender && matchesSubcat && matchesSearch;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  return list;
}

function renderProducts() {
  updateCatalogTitle();
  const list = getFilteredProducts();

  if (list.length === 0) {
    productsGrid.innerHTML = `<div class="empty-state">ამ ფილტრით ტანსაცმელი ვერ მოიძებნა.</div>`;
    return;
  }

  productsGrid.innerHTML = list
    .map((item) => {
      const currentSize = state.selectedSizes[item.id];
      const sizeButtons = item.sizes
        .map(
          (sz) => `
          <button
            type="button"
            class="size-chip ${sz === currentSize ? "selected" : ""}"
            data-product-id="${item.id}"
            data-size="${sz}"
          >${sz}</button>`
        )
        .join("");

      return `
        <article class="product-card">
          <div class="product-img-wrap">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            <span class="gender-tag">${getGenderLabel(item.gender)}</span>
          </div>
          <div class="product-body">
            <div class="product-top">
              <h3 class="product-name">${item.name}</h3>
              <span class="product-price">${item.price} ₾</span>
            </div>
            <div class="sizes-row">${sizeButtons}</div>
            <button type="button" class="add-btn" data-add-id="${item.id}">
              კალათაში დამატება
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function addToCart(productId, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenSize = size || state.selectedSizes[productId] || product.sizes[0];
  const existing = state.cart.find((c) => c.id === productId && c.size === chosenSize);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: chosenSize,
      qty: 1
    });
  }

  renderCart();
  showToast(`${product.name} (${chosenSize}) დაემატა კალათაში`);
}

function updateQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  renderCart();
}

function removeItem(index) {
  state.cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartBadge.textContent = totalCount;
  cartCountLabel.textContent = totalCount;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  shippingBar.style.width = `${progressPct}%`;

  if (subtotal >= FREE_SHIPPING_THRESHOLD && subtotal > 0) {
    shippingText.innerHTML = `გილოცავთ! მიწოდება <strong>უფასოა</strong>`;
  } else {
    shippingText.innerHTML = `უფასო მიწოდებამდე აკლია: <strong>${remaining} ₾</strong>`;
  }

  const delivery = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE;
  const grandTotal = subtotal + delivery;

  deliveryCostEl.textContent = delivery === 0 ? "უფასო" : `${delivery} ₾`;
  cartTotalEl.textContent = `${grandTotal} ₾`;
  modalTotalAmount.textContent = `${grandTotal} ₾`;
  checkoutBtn.disabled = state.cart.length === 0;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color: var(--muted); text-align:center; padding: 32px 0;">კალათა ცარიელია</p>`;
    return;
  }

  cartItemsEl.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-meta">ზომა: ${item.size} • ${item.price} ₾</div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="-1">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="1">+</button>
            <button type="button" class="remove-btn" data-remove-idx="${idx}">წაშლა</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.remove("hidden");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.add("hidden");
}

// ღონისძიებების მიბმა
document.querySelectorAll(".gender-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.gender = tab.dataset.gender;
    renderProducts();
  });
});

document.querySelectorAll(".subcat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".subcat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.subcat = btn.dataset.subcat;
    renderProducts();
  });
});

document.querySelectorAll("[data-nav], [data-quick-cat]").forEach((el) => {
  el.addEventListener("click", () => {
    const targetGender = el.dataset.nav || el.dataset.quickCat;
    if (targetGender) {
      state.gender = targetGender;
      renderProducts();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    }
  });
});

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});

productsGrid.addEventListener("click", (e) => {
  const sizeBtn = e.target.closest(".size-chip");
  if (sizeBtn) {
    const { productId, size } = sizeBtn.dataset;
    state.selectedSizes[productId] = size;
    renderProducts();
    return;
  }

  const addBtn = e.target.closest(".add-btn");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
  }
});

cartItemsEl.addEventListener("click", (e) => {
  const qtyBtn = e.target.closest(".qty-btn");
  if (qtyBtn) {
    updateQty(Number(qtyBtn.dataset.qtyIdx), Number(qtyBtn.dataset.delta));
    return;
  }

  const removeBtn = e.target.closest(".remove-btn");
  if (removeBtn) {
    removeItem(Number(removeBtn.dataset.removeIdx));
  }
});

document.getElementById("featured-hoodie-card").addEventListener("click", () => {
  addToCart("m-hoodie-1", "L");
});

document.getElementById("scroll-catalog-btn").addEventListener("click", () => {
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});

document.getElementById("open-cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart-btn").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

// შეკვეთის მოდალი
checkoutBtn.addEventListener("click", () => {
  closeCart();
  checkoutForm.classList.remove("hidden");
  orderSuccess.classList.add("hidden");
  checkoutModal.classList.remove("hidden");
});

document.getElementById("close-checkout-btn").addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  checkoutForm.classList.add("hidden");
  orderSuccess.classList.remove("hidden");
  state.cart = [];
  renderCart();
});

document.getElementById("done-order-btn").addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

// ლუქბუქის მოდალი
document.getElementById("open-lookbook-btn").addEventListener("click", () => {
  lookbookModal.classList.remove("hidden");
});

document.getElementById("close-lookbook-btn").addEventListener("click", () => {
  lookbookModal.classList.add("hidden");
});

// საწყისი რენდერი
renderProducts();
renderCart();