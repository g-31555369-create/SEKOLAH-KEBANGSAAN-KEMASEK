// Toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// ketika Senarai ditekan

document.querySelector("#Senarai").onclick = () => {
  navbarNav.classList.toggle("active");
};

//Klik di luar sidebar untuk hilangkan Nav
const Senarai = document.querySelector("#Senarai");

document.addEventListener("click", function (e) {
  if (!Senarai.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
