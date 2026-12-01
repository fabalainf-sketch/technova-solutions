// ===================================
// TECHNOVA SOLUTIONS
// Main JavaScript file
// ===================================

// 1. Find the menu button and navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// 2. Open and close the mobile menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// 3. Close menu when a navigation link is clicked
const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});

// 4. Automatically display the current year
const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();

console.log("TechNova Solutions website loaded successfully.");