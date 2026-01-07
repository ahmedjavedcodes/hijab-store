// ================== CART FUNCTIONALITY ==================
document.addEventListener("DOMContentLoaded", () => {
  const cartBtn = document.getElementById("cart-btn");
  const cartMenu = document.getElementById("cart-menu");
  const closeCart = document.getElementById("close-cart");
  const cartItems = document.getElementById("cart-items");
  const cartContent = document.getElementById("cart-content");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Toggle Cart Drawer
  cartBtn?.addEventListener("click", () => {
    cartMenu.classList.toggle("translate-x-full");
  });

  closeCart?.addEventListener("click", () => {
    cartMenu.classList.add("translate-x-full");
  });

  // Add to Cart (can be called globally)
  window.addToCart = function (name, price, img) {
    const product = { name, price: Number(price), img };
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
    cartMenu.classList.remove("translate-x-full"); // open the drawer automatically
  };

  // Remove Item
  window.removeFromCart = function (index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
  };

  // Update UI
  function updateCartUI() {
    if (cart.length === 0) {
      cartContent.innerHTML =
        '<p class="text-gray-500 text-center">Your cart is empty.</p>';
    } else {
      cartContent.innerHTML = cart
        .map(
          (item, index) => `
        <div class="flex items-center justify-between border-b pb-3">
          <div class="flex items-center gap-3">
            <img src="${item.img}" class="w-16 h-16 object-cover rounded-md border">
            <div>
              <p class="text-gray-800 font-medium">${item.name}</p>
              <p class="text-gray-600 text-sm">Rs ${item.price}</p>
            </div>
          </div>
          <button onclick="removeFromCart(${index})" class="text-red-500 hover:text-red-700 text-lg">✕</button>
        </div>
      `
        )
        .join("");

      const total = cart.reduce((sum, item) => sum + item.price, 0);
      cartContent.innerHTML += `
        <div class="flex justify-between font-semibold mt-4">
          <p>Total:</p>
          <p>Rs ${total}</p>
        </div>
        <div class="mt-3 text-center">
          <a href="cart.html"
            class="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition">
            View Cart
          </a>
        </div>
      `;
    }
    cartItems.innerHTML = `<b>(${cart.length})</b>`;
  }

  // Initial Load
  updateCartUI();
})