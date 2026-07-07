// MOBILE MENU
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// DARK MODE
const themeBtn = document.getElementById("theme-toggle");
const themeIcon = themeBtn.querySelector("i");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");

}
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");
        localStorage.setItem("theme", "light");
    }
});
// TYPING ANIMATION
const typingElement = document.getElementById("typing");
const words = [
    "Computer Science Student",
    "Web Developer",
    "Frontend Developer",
    "AI Enthusiast",
    "Software Developer"
];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;
function typeEffect() {
    const currentWord = words[wordIndex];
    if (!deleting) {
        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            deleting = false;
            wordIndex++;
            if (wordIndex >= words.length)
                wordIndex = 0;
        }
    }
    setTimeout(typeEffect, deleting ? 60 : 120);
}
typeEffect();
// SCROLL TO TOP BUTTON


const scrollBtn = document.getElementById("scrollTop");
if (scrollBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    });
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// FADE-IN ANIMATION
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: .15
});
document.querySelectorAll("section").forEach(section => {
    section.classList.add("fade");
    observer.observe(section);
});
// ACTIVE NAV LINK
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });
    navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});
// NAVBAR SHADOW
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";
    } else {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.05)";
    }
});
// PRELOADER (OPTIONAL)
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});
document.body.style.opacity = "0";
document.body.style.transition = ".5s";



// ======================
// EMAILJS
// ======================

emailjs.init("fvfaEfvz3kNl6P756");

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(

        "service_wxalcvc",

        "template_28l23u6",

        this

    )

    .then(() => {

        alert("Message sent successfully!");

        form.reset();

    })

    .catch((error) => {
    console.log(error);
    alert(error.text || error.message || JSON.stringify(error));
});

});