
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICK
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// TOAST NOTIFICATION
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 3000);
}

// ORDER BUTTONS
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const itemName = button.getAttribute("data-item");

        showToast(itemName + " selected! Online ordering is not connected yet.");
    });
});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        showToast("Please complete all fields.");
        return;
    }

    showToast("Thank you " + name + "! Demo form submitted.");

    contactForm.reset();
});
