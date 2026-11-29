// 1. Настройки
const DEFAULT_CATEGORY = "womens-dresses";

// 2. Ссылки на элементы каталога
const gridEl = document.getElementById("grid");
const errorEl = document.getElementById("error");
const sortEl = document.getElementById("sort");
const maxPriceEl = document.getElementById("max-price");
const maxPriceValueEl = document.getElementById("max-price-value");
const categoryButtons = document.querySelectorAll(".cat-btn");

// 3. Ссылки на элементы КОРЗИНЫ
const cartBtn = document.getElementById("cart-btn");
const cartClose = document.getElementById("cart-close");
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartCountEl = document.getElementById("cart-count");

// 4. Состояние
const state = {
  products: [],
  category: DEFAULT_CATEGORY,
  // Загружаем корзину из памяти или создаем пустую
  cart: JSON.parse(localStorage.getItem("my-store-cart")) || [], 
};

// ============================================================
// КАТАЛОГ
// ============================================================
async function loadProducts(category) {
  showLoading();
  try {
    const response = await fetch('products.json');
    if (!response.ok) throw new Error(`Ошибка: ${response.status}`);
    const allProducts = await response.json();
    
    state.products = allProducts.filter(p => p.category === category);
    state.category = category;

    if (maxPriceEl) maxPriceEl.value = 10000;
    if (maxPriceValueEl) maxPriceValueEl.textContent = 10000;
    if (sortEl) sortEl.value = "default";

    applyFilters();
  } catch (error) {
    console.error("Ошибка загрузки:", error);
    showError("Не удалось загрузить товары.");
  }
}

function renderProducts(products) {
  hideError();
  if (products.length === 0) {
    gridEl.innerHTML = `<p class="col-span-full text-center py-12 text-gray-500">Товаров не найдено</p>`;
    return;
  }
  gridEl.innerHTML = products.map((p) => productCard(p)).join("");
  attachCardHandlers();
}

function productCard(product) {
  const { id, title, brand, price, rating, discountPercentage, thumbnail } = product;
  const finalPrice = discountPercentage > 0 ? (price * (1 - discountPercentage / 100)).toFixed(0) : price;
  const oldPriceHTML = discountPercentage > 0 ? `<span class="text-xs text-gray-400 line-through">${price} ₽</span>` : "";

  return `
    <article class="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col hover:shadow-lg transition duration-300" data-id="${id}">
      <div class="aspect-square bg-gray-50 overflow-hidden">
        <img src="${thumbnail}" alt="${title}" class="w-full h-full object-cover hover:scale-105 transition duration-500" loading="lazy">
      </div>
      <div class="p-4 flex flex-col flex-1">
        <span class="text-xs uppercase text-indigo-600 font-bold mb-1">${brand || "No Brand"}</span>
        <h3 class="text-sm font-medium text-gray-900 line-clamp-2 mb-2 flex-1">${title}</h3>
        <div class="flex items-center gap-1 text-sm text-amber-500 mb-3"><span>★</span> <span>${rating.toFixed(1)}</span></div>
        <div class="flex items-center gap-2 mb-4">
          <span class="text-lg font-bold text-gray-900">${finalPrice} ₽</span>
          ${oldPriceHTML}
        </div>
        <button class="add-to-cart-btn w-full py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition">
          В корзину
        </button>
      </div>
    </article>
  `;
}

function showLoading() {
  hideError();
  gridEl.innerHTML = `<p class="col-span-full text-center py-12 text-gray-500">Загрузка товаров…</p>`;
}
function showError(msg) {
  errorEl.textContent = msg;
  errorEl.classList.remove("hidden");
  gridEl.innerHTML = "";
}
function hideError() { errorEl.classList.add("hidden"); }

function attachCardHandlers() {
document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest("article");
      const id = Number(card.dataset.id);
      const product = state.products.find((p) => p.id === id);
      addToCart(product);
    });
  });
}

function applyFilters() {
  let filtered = [...state.products];
  
  if (maxPriceEl && maxPriceValueEl) {
    const maxPrice = Number(maxPriceEl.value);
    maxPriceValueEl.textContent = maxPrice;
    filtered = filtered.filter(p => {
      const finalPrice = p.discountPercentage > 0 ? p.price * (1 - p.discountPercentage / 100) : p.price;
      return finalPrice <= maxPrice;
    });
  }

  if (sortEl) {
    const sortType = sortEl.value;
    if (sortType === "price-asc") filtered.sort((a, b) => a.price - b.price);
    else if (sortType === "price-desc") filtered.sort((a, b) => b.price - a.price);
    else if (sortType === "rating") filtered.sort((a, b) => b.rating - a.rating);
  }

  renderProducts(filtered);
}

categoryButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach(b => {
      b.classList.remove("bg-indigo-600", "text-white");
      b.classList.add("bg-white", "text-gray-700", "border", "border-gray-300", "hover:bg-gray-100");
    });
    btn.classList.remove("bg-white", "text-gray-700", "border", "border-gray-300", "hover:bg-gray-100");
    btn.classList.add("bg-indigo-600", "text-white");
    loadProducts(btn.dataset.category);
  });
});

if (maxPriceEl) maxPriceEl.addEventListener("input", applyFilters);
if (sortEl) sortEl.addEventListener("change", applyFilters);

// ============================================================
// КОРЗИНА
// ============================================================

// Открытие/закрытие панели
if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    cartPanel.classList.remove("hidden-panel");
    overlay.classList.remove("hidden");
  });
}

function closeCart() {
  cartPanel.classList.add("hidden-panel");
  overlay.classList.add("hidden");
}

if (cartClose) cartClose.addEventListener("click", closeCart);
if (overlay) overlay.addEventListener("click", closeCart);

// Добавление
function addToCart(product) {
  const existingItem = state.cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
  
  // Открываем корзину
  cartPanel.classList.remove("hidden-panel");
  overlay.classList.remove("hidden");
}

// Изменение количества
function updateQuantity(id, delta) {
  const item = state.cart.find(item => item.id === id);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    state.cart = state.cart.filter(item => item.id !== id);
  }

  saveCart();
  renderCart();
}

// Отрисовка корзины
function renderCart() {
  if (!cartCountEl || !cartItemsEl || !cartTotalEl) return;

  const totalItemsCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEl.textContent = totalItemsCount;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="text-center text-gray-400 text-sm py-8">Корзина пуста</p>`;
    cartTotalEl.textContent = "0 ₽";
    return;
  }

  cartItemsEl.innerHTML = state.cart.map(item => {
    const finalPrice = item.discountPercentage > 0 ? item.price * (1 - item.discountPercentage / 100) : item.price;
    return `
      <div class="flex gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100 mb-2">
        <img src="${item.thumbnail}" class="w-16 h-16 object-cover rounded-md">
        <div class="flex-1">
          <h4 class="text-sm font-medium line-clamp-2">${item.title}</h4>
          <div class="text-indigo-600 font-bold text-sm mt-1">${finalPrice.toFixed(0)} ₽</div>
          <div class="flex items-center gap-3 mt-2">
            <div class="flex items-center border border-gray-300 rounded-md bg-white">
<button onclick="updateQuantity(${item.id}, -1)" class="px-2 py-0.5 hover:bg-gray-100 text-gray-600">-</button>
              <span class="px-2 text-sm font-medium">${item.quantity}</span>
              <button onclick="updateQuantity(${item.id}, 1)" class="px-2 py-0.5 hover:bg-gray-100 text-gray-600">+</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const total = state.cart.reduce((sum, item) => {
    const finalPrice = item.discountPercentage > 0 ? item.price * (1 - item.discountPercentage / 100) : item.price;
    return sum + (finalPrice * item.quantity);
  }, 0);

  cartTotalEl.textContent = `${total.toFixed(0)} ₽`;
}

// Сохранение в память браузера
function saveCart() {
  localStorage.setItem("my-store-cart", JSON.stringify(state.cart));
}

// Делаем updateQuantity доступной для HTML-кнопок
window.updateQuantity = updateQuantity;

// ============================================================
// ЗАПУСК
// ============================================================
loadProducts(DEFAULT_CATEGORY);
renderCart(); // Восстанавливаем корзину при загрузке