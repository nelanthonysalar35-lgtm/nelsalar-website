// Console greeting
console.log("Welcome to my portfolio website! 🚀");

window.onload = function() {
    console.log("Page loaded successfully!");

    // Hamburger menu toggle
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    toggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
};
