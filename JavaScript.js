document.addEventListener("DOMContentLoaded", function () {
    const arrow = document.getElementById("arrow");
    const navLinks = document.querySelector(".nav-links");

    arrow.addEventListener("click", function () {
        navLinks.classList.toggle("animate");
        arrow.classList.toggle("rotate");
    });
});