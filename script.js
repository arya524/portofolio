// // Dark mode toggle
// const toggleBtn = document.getElementById("toggle");
// if (toggleBtn) {
//   toggleBtn.addEventListener("click", () => {
//     document.body.classList.toggle("dark");
//     toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light" : "🌙 Dark";
//   });
// }

// // Scroll animation
// const sections = document.querySelectorAll("section");
// window.addEventListener("scroll", () => {
//   sections.forEach(sec => {
//     const pos = sec.getBoundingClientRect().top;
//     if (pos < window.innerHeight - 100) {
//       sec.classList.add("show");
//     }
//   });
// });

// Ambil preferensi dari localStorage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// Tombol toggle
const toggleBtn = document.getElementById("toggle");
if (toggleBtn) {
  // Set text sesuai mode awal
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light" : "🌙 Dark";

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Simpan preferensi
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      toggleBtn.textContent = "☀️ Light";
    } else {
      localStorage.setItem("theme", "light");
      toggleBtn.textContent = "🌙 Dark";
    }
  });
}

// Animasi scroll
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const pos = sec.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});
