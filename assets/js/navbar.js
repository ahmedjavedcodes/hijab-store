// mobile menu
const hamburger = document.getElementById("hamburger");
    const closeMenu = document.getElementById("closeMenu");
    const mobileMenu = document.getElementById("mobileMenu");

    hamburger.addEventListener("click", () => {
      mobileMenu.classList.remove("translate-x-full", "slide-out");
      mobileMenu.classList.add("slide-in");
    });

    closeMenu.addEventListener("click", () => {
      mobileMenu.classList.remove("slide-in");
      mobileMenu.classList.add("translate-x-full", "slide-out");
    });