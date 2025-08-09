// Smooth Scroll for Navigation Links
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Form Submit Alert
document.getElementById("volunteerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for volunteering! We will reach out to you soon.");
    this.reset();
});

// Join Now Button Click
document.getElementById("joinBtn").addEventListener("click", () => {
    document.getElementById("volunteer").scrollIntoView({ behavior: "smooth" });
});