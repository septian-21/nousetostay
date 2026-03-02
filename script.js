// 1. Initialize Feather Icons (Menjalankan icon setelah halaman dimuat)
document.addEventListener("DOMContentLoaded", () => {
  feather.replace();
});

// 2. Mobile Menu Toggle Logic
function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  menu.classList.toggle("active");
}

// 3. Simple Interaction for Buttons (Console Log)
const buttons = document.querySelectorAll(".btn-punk");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    console.log("Button clicked! Add your link here.");
    // Contoh: window.location.href = "link_spotify_anda";
  });
});

// 4. Navbar Scroll Effect (Optional: Membuat navbar lebih gelap saat scroll)
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0, 0, 0, 0.95)";
  } else {
    navbar.style.background = "rgba(0, 0, 0, 0.7)";
  }
});
