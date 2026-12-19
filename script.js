// MOBILE NAVIGATION MENU

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// CLOSE MENU AFTER CLICKING A LINK

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("Padma Sri").value;

    const email = document.getElementById("padmasri77186@gmail.com").value;

    const subject = document.getElementById("Artificial Intelligence").value;

    const message = document.getElementById("Hello, I am interested in your work and would like to connect with you.").value;

    const myEmail = "your-email@example.com";

    const mailSubject = encodeURIComponent(subject);

    const mailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    window.location.href =
        "mailto:" + myEmail +
        "?subject=" + mailSubject +
        "&body=" + mailBody;

});