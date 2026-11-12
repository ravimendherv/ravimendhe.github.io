document.addEventListener("DOMContentLoaded", function () {
  const nav = document.querySelector(".navbar");
  const scrollBtn = document.querySelector(".scroll-up-btn");
  const menuBtn = document.querySelector("#menu-toggle");
  const menu = document.querySelector(".navbar .menu");

  // sticky navbar + scroll-up button visibility
  window.addEventListener("scroll", function () {
    nav.classList.toggle("sticky", window.scrollY > 20);
    scrollBtn.classList.toggle("show", window.scrollY > 500);
  });

  scrollBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // mobile menu toggle
  function toggleMenu() {
    menu.classList.toggle("active");
    const icon = menuBtn.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
  }
  menuBtn.addEventListener("click", toggleMenu);

  // close the mobile menu after picking a link
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu.classList.contains("active")) toggleMenu();
    });
  });

  // typing animation
  new Typed(".typing", {
    strings: [
      "AI Engineer",
      "AI Software Engineer",
      "Software Engineer",
      "RAG & LLM Systems Builder",
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1500,
    loop: true,
  });
});
