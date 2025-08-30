function toggle() {
  let hamburger = document.querySelector(".hamburger");
  let menuItems = document.querySelector(".menu-items");
  hamburger.classList.toggle("open");
  menuItems.classList.toggle("open");
}
