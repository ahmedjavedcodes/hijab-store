// ================= LOAD FOOTER =================
fetch("footer.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("footer").innerHTML = data;

    // Initialize footer functionality
    initNewsletter();
    initSocialLinks();
  });

// ================= NEWSLETTER SIGNUP =================
function initNewsletter() {
  const form = document.querySelector("#footer form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = form.querySelector("input[type='email']");
    const email = emailInput.value.trim();

    if (email === "") {
      alert("Please enter your email address.");
      return;
    }

    // Simulate newsletter submission (can replace with real backend API later)
    alert(`Thank you for subscribing, ${email}!`);
    emailInput.value = "";
  });
}

// ================= SOCIAL MEDIA LINKS =================
function initSocialLinks() {
  const socialLinks = document.querySelectorAll("#footer a");
  socialLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      // You can customize behavior here (track clicks, analytics, etc.)
      console.log(`User clicked on ${e.target.textContent} link`);
    });
  });
}