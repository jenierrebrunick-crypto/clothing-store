const translations = {
  ru: {
    // Шапка (есть на всех страницах)
    "nav-catalog": "Каталог",
    "nav-delivery": "Доставка",
    "nav-contacts": "Контакты",
    "nav-back": "← В магазин",
    "nav-cart": "Корзина",

    // Главная (index.html)
    "hero-title": "Новая коллекция осень-зима",
    "hero-desc": "Стильная одежда, обувь и аксессуары от лучших брендов. Бесплатная доставка от 5000 ₽.",
    "hero-btn": "Смотреть коллекцию →",
    "cat-title": "Каталог",
    "cat-women": "Женское",
    "cat-men": "Мужское",
    "cat-shoes": "Обувь",
    "cat-bags": "Сумки",
    "cat-jewelry": "Украшения",
    "cat-glasses": "Очки",
    "sort-label": "Сортировка:",
    "sort-default": "По умолчанию",
    "sort-asc": "Цена ↑",
    "sort-desc": "Цена ↓",
    "sort-rating": "По рейтингу",
    "max-price": "Макс. цена:",
    "cart-title": "Корзина",
    "cart-empty": "Корзина пуста",
    "cart-total": "Итого:",
    "cart-checkout": "Оформить заказ",
    "add-to-cart": "В корзину",
    "loading": "Загрузка товаров…",
    "not-found": "Товаров не найдено",

    // Доставка (delivery.html)
    "del-title": "Доставка и оплата",
    "del-methods": "📦 Способы доставки",
    "del-courier": "Курьером по городу: 300 ₽ (бесплатно при заказе от 5000 ₽). Доставка на следующий день.",
    "del-pickup": "Пункт выдачи (СДЭК / Boxberry): 200 ₽. Срок — 2-3 дня.",
    "del-post": "Почта России: от 250 ₽. Срок — 5-7 дней.",
    "pay-methods": "💳 Способы оплаты",
    "pay-card": "Банковской картой онлайн (Visa, MasterCard, МИР).",
    "pay-cash": "При получении (наличными или картой курьеру).",
    "pay-sbp": "Через СБП (Систему быстрых платежей).",
    "return-title": "🔄 Возврат и обмен",
    "return-desc": "Если товар не подошел, вы можете вернуть или обменять его в течение 14 дней с момента получения. Товар должен быть без следов носки, с сохраненными бирками и оригинальной упаковкой.",

    // Контакты (contacts.html)
    "cont-title": "Контакты",
    "cont-details": "Наши реквизиты",
    "cont-address": "📍 Адрес магазина: г. Сыктывкар, ул. 7 линия, д. 4",
    "cont-hours": "🕒 Режим работы: Ежедневно с 10:00 до 22:00",
    "cont-form-title": "Напишите нам",
    "cont-send": "Отправить сообщение",

    // Подвал (футер)
    "footer-rights": "© 2025 Мода. Все права защищены. Учебный проект"
  },
  en: {
    // Шапка
    "nav-catalog": "Catalog",
    "nav-delivery": "Delivery",
    "nav-contacts": "Contacts",
    "nav-back": "← Back to store",
    "nav-cart": "Cart",

    // Главная (index.html)
    "hero-title": "New Autumn-Winter Collection",
    "hero-desc": "Stylish clothing, shoes and accessories from top brands. Free shipping over 5000 ₽.",
    "hero-btn": "View collection →",
    "cat-title": "Catalog",
    "cat-women": "Women",
    "cat-men": "Men",
    "cat-shoes": "Shoes",
    "cat-bags": "Bags",
    "cat-jewelry": "Jewelry",
    "cat-glasses": "Glasses",
    "sort-label": "Sort by:",
    "sort-default": "Default",
    "sort-asc": "Price ↑",
    "sort-desc": "Price ↓",
    "sort-rating": "By rating",
    "max-price": "Max price:",
    "cart-title": "Cart",
    "cart-empty": "Cart is empty",
    "cart-total": "Total:",
    "cart-checkout": "Checkout",
    "add-to-cart": "Add to cart",
    "loading": "Loading products…",
    "not-found": "No products found",

    // Доставка (delivery.html)
    "del-title": "Delivery & Payment",
    "del-methods": "📦 Delivery methods",
    "del-courier": "City courier: 300 ₽ (free for orders over 5000 ₽). Next day delivery.",
    "del-pickup": "Pickup point (CDEK / Boxberry): 200 ₽. Delivery in 2-3 days.",
    "del-post": "Russian Post: from 250 ₽. Delivery in 5-7 days.",
    "pay-methods": "💳 Payment methods",
    "pay-card": "Online by bank card (Visa, MasterCard, MIR).",
    "pay-cash": "Upon receipt (cash or card to the courier).",
    "pay-sbp": "Via SBP (Faster Payments System).",
    "return-title": "🔄 Returns & Exchanges",
    "return-desc": "If the item does not fit, you can return or exchange it within 14 days of receipt. The item must be unworn, with tags attached and in original packaging.",

    // Контакты (contacts.html)
    "cont-title": "Contacts",
    "cont-details": "Our details",
    "cont-address": "📍 Store address: Syktyvkar, 7th Line St., 4",
    "cont-hours": "🕒 Working hours: Daily from 10:00 to 22:00",
    "cont-form-title": "Contact us",
    "cont-send": "Send message",

    // Подвал
    "footer-rights": "© 2025 Moda. All rights reserved. Educational project"
  }
};

function setLanguage(lang) {
  localStorage.setItem("site-lang", lang);

  // Переводим все элементы с атрибутом data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Если мы на главной странице, перерисовываем товары и корзину (если функции существуют)
  if (typeof applyFilters === "function") applyFilters();
  if (typeof renderCart === "function") renderCart();
}

// При загрузке любой страницы применяем сохранённый язык
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("site-lang") || "ru";
  setLanguage(savedLang);
});
