// load_header.js

// Load header dynamically
fetch("header.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("header").innerHTML = data;
    initCart();
    initMobileMenu();
  })
  .catch(err => console.error("Failed to load header:", err));

// ---------------------
// MOBILE MENU HANDLER
// ---------------------
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  const closeMenu = document.getElementById("close-menu");

  if (!hamburger || !mobileMenu || !closeMenu) return;

  hamburger.addEventListener("click", () => {
    mobileMenu.classList.remove("slide-out");
    mobileMenu.classList.add("slide-in");
  });

  closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("slide-in");
    mobileMenu.classList.add("slide-out");
  });
}

// ---------------------
// CART LOGIC
// ---------------------
function initCart() {
  const cartBtn = document.getElementById("cart-btn");
  const cartMenu = document.getElementById("cart-menu");
  const closeCart = document.getElementById("close-cart");
  const cartItems = document.getElementById("cart-items");
  const cartContent = document.getElementById("cart-content");

  // Load saved cart from localStorage
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Open cart
  cartBtn?.addEventListener("click", () => {
    cartMenu?.classList.remove("translate-x-full");
  });

  // Close cart
  closeCart?.addEventListener("click", () => {
    cartMenu?.classList.add("translate-x-full");
  });

  // ---------------------
  // ADD TO CART
  // ---------------------
  window.addToCart = function (name, price, img) {
    if (!name || !price || !img) return;

    const numericPrice =
      typeof price === "string" ? parseInt(price.replace(/\D/g, "")) : price;

    cart.push({ name, price: numericPrice, img });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();

    // Open cart menu for quick feedback
    cartMenu?.classList.remove("translate-x-full");
  };

  // ---------------------
  // VIEW SINGLE PRODUCT
  // ---------------------
  window.viewProduct = function (name, price, img) {
    if (!name || !price || !img) return;

    const product = { name, price, img };
    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "single_product.html";
  };

  // ---------------------
  // REMOVE FROM CART
  // ---------------------
  window.removeFromCart = function (index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
  };

  // ---------------------
  // UPDATE CART UI
  // ---------------------
  function updateCartUI() {
    if (!cartContent || !cartItems) return;

    if (cart.length === 0) {
      cartContent.innerHTML = `
        <p class="text-gray-500 text-center py-3">Your cart is empty.</p>`;
      cartItems.innerHTML = `<b>(0)</b>`;
      return;
    }

    // Render all items
    cartContent.innerHTML = cart
      .map(
        (item, index) => `
        <div class="flex items-center justify-between border-b pb-3 mb-2">
          <div class="flex items-center gap-3">
            <img src="${item.img}" class="w-16 h-16 object-cover rounded-md border">
            <div>
              <p class="text-gray-800 font-medium">${item.name}</p>
              <p class="text-gray-600 text-sm">Rs ${item.price}</p>
            </div>
          </div>
          <button onclick="removeFromCart(${index})"
            class="text-red-500 hover:text-red-700 text-lg">✕</button>
        </div>`
      )
      .join("");

    // Total & View Cart
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartContent.innerHTML += `
      <div class="flex justify-between font-semibold mt-4">
        <p>Total:</p>
        <p>Rs ${total}</p>
      </div>
      <div class="mt-4 text-center">
        <a href="cart.html"
          class="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition">
          View Cart
        </a>
      </div>`;

    // Cart item count
    cartItems.innerHTML = `<b>(${cart.length})</b>`;
  }

  updateCartUI();
}
