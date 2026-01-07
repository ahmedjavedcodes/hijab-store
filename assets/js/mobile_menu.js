const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenu = document.getElementById('close-menu');

    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('slide-in');
      mobileMenu.classList.toggle('slide-out');
    });

    closeMenu.addEventListener('click', () => {
      mobileMenu.classList.remove('slide-in');
      mobileMenu.classList.add('slide-out');
    });