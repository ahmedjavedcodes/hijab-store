// ======================= PRICE RANGE SLIDER =======================
function setupRangeSlider(minRangeId, maxRangeId, minValueId, maxValueId) {
  const minRange = document.getElementById(minRangeId);
  const maxRange = document.getElementById(maxRangeId);
  const minValue = document.getElementById(minValueId);
  const maxValue = document.getElementById(maxValueId);

  if (!minRange || !maxRange || !minValue || !maxValue) return;

  function syncValues() {
    let min = parseInt(minRange.value);
    let max = parseInt(maxRange.value);

    if (min > max - 50) minRange.value = max - 50;
    if (max < min + 50) maxRange.value = min + 50;

    minValue.value = minRange.value;
    maxValue.value = maxRange.value;
  }

  minRange.addEventListener("input", syncValues);
  maxRange.addEventListener("input", syncValues);

  minValue.addEventListener("change", () => {
    minRange.value = minValue.value;
    syncValues();
  });

  maxValue.addEventListener("change", () => {
    maxRange.value = maxValue.value;
    syncValues();
  });
}

// Initialize sliders for both sidebars
setupRangeSlider("minRange", "maxRange", "minValue", "maxValue"); // Mobile
setupRangeSlider("minRangeWeb", "maxRangeWeb", "minValueWeb", "maxValueWeb"); // Web



// ======================= FEATURED PRODUCTS SLIDER =======================
function setupFeaturedProduct(imageId, prevBtnId, nextBtnId) {
  const productImage = document.getElementById(imageId);
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);

  if (!productImage || !prevBtn || !nextBtn) return;

  const images = [
    "media/home page/Best Seller/1.png",
    "media/home page/Best Seller/2.png",
    "media/home page/Best Seller/3.png",
    "media/home page/Best Seller/4.png",
  ];

  let currentIndex = 0;
  let interval = null;
  let isHovered = false;

  function showImage(index) {
    productImage.style.opacity = "0";
    setTimeout(() => {
      productImage.src = images[index];
      productImage.style.opacity = "1";
    }, 250);
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  }

  function startAutoSlide() {
    interval = setInterval(() => {
      if (!isHovered) nextImage();
    }, 3000);
  }

  function stopAutoSlide() {
    clearInterval(interval);
  }

  nextBtn.addEventListener("click", () => {
    nextImage();
    stopAutoSlide();
    startAutoSlide();
  });

  prevBtn.addEventListener("click", () => {
    prevImage();
    stopAutoSlide();
    startAutoSlide();
  });

  productImage.addEventListener("mouseenter", () => (isHovered = true));
  productImage.addEventListener("mouseleave", () => (isHovered = false));

  productImage.style.transition = "opacity 0.3s ease";

  showImage(currentIndex);
  startAutoSlide();
}

// Initialize both carousels independently
setupFeaturedProduct("productImage", "prevBtnMobile", "nextBtnMobile"); // mobile
setupFeaturedProduct("productImageWeb", "prevBtnWeb", "nextBtnWeb");   // web



// ======================= MOBILE SIDEBAR =======================
const filterBtn = document.getElementById("filter");
const sidebar = document.getElementById("sidebar");
const closeSidebar = document.getElementById("closeSidebar");

function openSidebar() {
  sidebar.classList.remove("-translate-x-full");
  sidebar.classList.add("translate-x-0");
  sidebar.style.transition = "transform 0.4s ease-in-out";
}

function closeSidebarFunc() {
  sidebar.classList.remove("translate-x-0");
  sidebar.classList.add("-translate-x-full");
  sidebar.style.transition = "transform 0.4s ease-in-out";
}

if (filterBtn && sidebar) {
  filterBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openSidebar();
  });
}

if (closeSidebar) {
  closeSidebar.addEventListener("click", (e) => {
    e.stopPropagation();
    closeSidebarFunc();
  });
}

document.addEventListener("click", (e) => {
  if (!sidebar.contains(e.target) && !filterBtn.contains(e.target) && window.innerWidth < 1024) {
    closeSidebarFunc();
  }
});
