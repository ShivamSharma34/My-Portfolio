// Mobile Navbar

const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if(menuButton && navLinks) {

menuButton.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});
}

// Scroll to Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});