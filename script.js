
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu when a navigation link is clicked

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// Hero Enquiry Form

const enquiryForm = document.getElementById("enquiryForm");

const formStatus = document.getElementById("formStatus");

enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;

    if (!name || !phone || !service) {
        formStatus.textContent = "Please fill in all required fields.";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        formStatus.textContent = "Please enter a valid 10-digit phone number.";
        return;
    }

    formStatus.textContent =
        "Form validated! Connect a backend to receive enquiries.";

});
