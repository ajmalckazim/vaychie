/* ---------- MEGA MENU ---------- */

document.querySelectorAll(".menu-wrapper").forEach((wrapper) => {

  const dropdown = wrapper.querySelector(".mega-menu");

  if (dropdown) {

    wrapper.addEventListener("mouseenter", () => {
      dropdown.classList.add("show");
    });

    wrapper.addEventListener("mouseleave", () => {
      dropdown.classList.remove("show");
    });

  }

});


/* ---------- MOBILE MENU ---------- */

const hamburger = document.querySelector(".hamburger");
const mobileNav = document.getElementById("mobileNav");

hamburger.addEventListener("click", () => {

  hamburger.classList.toggle("active");
  mobileNav.classList.toggle("show");

});


/* ---------- MOBILE SUBMENU ---------- */

document.querySelectorAll(".mobile-toggle").forEach((toggle) => {

  toggle.addEventListener("click", (e) => {

    e.preventDefault();

    const submenu = toggle.nextElementSibling;

    document.querySelectorAll(".mobile-submenu").forEach((menu) => {

      if (menu !== submenu) menu.classList.remove("show");

    });

    submenu.classList.toggle("show");

  });

});


/* ---------- CLOSE MOBILE MENU ---------- */

document.getElementById("closeMobileNav").addEventListener("click", () => {

  mobileNav.classList.remove("show");
  hamburger.classList.remove("active");

});


/* ---------- HEADER SCROLL EFFECT ---------- */

let lastScrollY = window.scrollY;

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  /* change header color */

  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  /* hide when scrolling down */

  if (window.scrollY > lastScrollY) {
    header.style.top = "-100px";
  } else {
    header.style.top = "0";
  }

  lastScrollY = window.scrollY;

});
/* ---------- ACTIVE PAGE MENU ---------- */

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {

const linkPage = link.getAttribute("href");

if(linkPage === currentPage){

link.classList.add("active");

}

});