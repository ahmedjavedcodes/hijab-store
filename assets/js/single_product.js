document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.querySelector(".bg-black.text-white"); // your Add to Cart button
  const productName = "Watch Bracelet Hijab Set";
  const productPrice = 1000;
  const productImg = "media/home page/Hijabs/4.png";

  addBtn?.addEventListener("click", () => {
    window.addToCart(productName, productPrice, productImg);
  });
});