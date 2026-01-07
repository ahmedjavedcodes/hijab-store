// ================== CART PAGE DISPLAY ==================
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("cart-page-content");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    container.innerHTML = `<p class="text-center text-gray-500 text-lg">Your cart is empty.</p>`;
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const shipping = 200;
  const tax = Math.round(subtotal * 0.00);
  const total = subtotal + shipping + tax;

  const itemsHTML = cart
    .map(
      (item) => `
      <div class="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-gray-200 pb-6">
        <img src="${item.img}" alt="${item.name}" class="w-36 rounded-lg shadow-sm">
        <div class="flex-1 w-full">
          <div class="flex justify-between">
            <div>
              <h2 class="font-semibold text-lg text-gray-900">${item.name}</h2>
              <p class="text-gray-500 text-sm mt-1">Hijab Gallery Product</p>
              <div class="mt-2">
                <span class="text-red-600 font-semibold text-lg">Rs ${item.price}</span>
              </div>
            </div>
          </div>
          <div class="mt-3 text-sm text-green-600">
            <span class="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">In Stock</span>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  const summaryHTML = `
    <div class="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm mt-10 w-full max-w-sm mx-auto">
  <h2 class="text-xl font-semibold mb-5 text-gray-900">Order Summary</h2>

  <dl class="space-y-3 text-sm">
    <div class="flex justify-between">
      <dt class="text-gray-600">Subtotal</dt>
      <dd class="font-medium text-gray-800">Rs ${subtotal}</dd>
    </div>
    <div class="flex justify-between">
      <dt class="text-gray-600">Shipping</dt>
      <dd class="font-medium text-gray-800">Rs ${shipping}</dd>
    </div>
    <div class="flex justify-between">
      <dt class="text-gray-600">Tax (5%)</dt>
      <dd class="font-medium text-gray-800">Rs ${tax}</dd>
    </div>

    <hr class="my-3 border-gray-200" />

    <div class="flex justify-between items-center text-base font-semibold">
      <dt class="text-gray-900">Total</dt>
      <dd class="text-lg text-black">Rs ${total}</dd>
    </div>
  </dl>

  <a href="checkout.html"
    class="block text-center bg-black text-white font-medium py-3 mt-6 rounded-lg hover:bg-gray-900 transition duration-300">
    Proceed to Checkout
  </a>
</div>
  `;

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div class="lg:col-span-2 space-y-8">${itemsHTML}</div>
      ${summaryHTML}
    </div>
  `;
});
