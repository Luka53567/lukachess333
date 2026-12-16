
// LUKACHESS333 WEBSITE JAVASCRIPT

// 1. UPDATE COPYRIGHT YEAR

const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} LukaChess333. All rights reserved.`;
}


// 2. SMOOTH NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// 3. ANIMATE SECTIONS WHEN THEY APPEAR

const animatedElements = document.querySelectorAll(
    ".section, .prize-card, .champion-card"
);

animatedElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition =
        "opacity 0.8s ease, transform 0.8s ease";
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

animatedElements.forEach(element => {
    observer.observe(element);
});


// 4. TROPHY HOVER EFFECT

const trophy = document.querySelector(".trophy");

if (trophy) {
    trophy.addEventListener("mouseenter", () => {
        trophy.style.transform = "scale(1.2) rotate(-5deg)";
        trophy.style.transition = "transform 0.3s ease";
    });

    trophy.addEventListener("mouseleave", () => {
        trophy.style.transform = "scale(1) rotate(0deg)";
    });
}


// 5. WELCOME MESSAGE

console.log(
    "%c LUKACHESS333 ",
    "background: #d4af37; color: black; font-size: 20px; font-weight: bold;"
);

console.log("Welcome to the Hall of Champions!");
console.log("The next Honoured Champion could be YOU.");


// 6. ACTIVE NAVIGATION EFFECT

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    document.querySelectorAll("main section").forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.style.color =
            link.getAttribute("href") === `#${currentSection}`
                ? "#d4af37"
                : "";
    });
});


// WEBSITE READY

console.log("LukaChess333 website loaded successfully!");
