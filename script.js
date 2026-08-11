const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();
const timeline = document.querySelector(".timeline");
const timelineLine = document.querySelector(".timeline-line");

const updateTimeline = () => {

    if (!timeline || !timelineLine) return;

    const rect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    const startPoint = windowHeight * 0.75;
    const distance = startPoint - rect.top;

    let progress = distance / rect.height;

    progress = Math.max(0, Math.min(1, progress));

    timelineLine.style.setProperty(
        "--timeline-progress",
        `${progress * 100}%`
    );

};

window.addEventListener("scroll", updateTimeline);

updateTimeline();
const skillBars = document.querySelectorAll(".skill-progress");

const animateSkills = () => {

    skillBars.forEach((bar) => {

        const barTop = bar.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (barTop < windowHeight - 80) {

            const progress = bar.getAttribute("data-progress");

            bar.style.width = progress + "%";
        }

    });

};

window.addEventListener("scroll", animateSkills);

animateSkills();
const navbar = document.querySelector(".navbar");
const cursorGlow = document.querySelector(".cursor-glow");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});

document.addEventListener("mousemove", (event) => {

    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";

});
const tiltCards = document.querySelectorAll(
    ".info-card, .timeline-card, .education-card, .skills-list, .language-card, .contact-card"
);

tiltCards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;

        card.style.transform =
            `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";

    });

});
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll('.navbar nav a[href^="#"]');

const updateActiveMenu = () => {
    let current = "";

    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        if (
            rect.top <= window.innerHeight * 0.45 &&
            rect.bottom >= window.innerHeight * 0.25
        ) {
            current = section.id;
        }
    });

    // Eng pastga kelganda ALOQA yonadi
    const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

    if (nearBottom) {
        current = "contact";
    }

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
};

window.addEventListener("scroll", updateActiveMenu);
updateActiveMenu();
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);

        const duration = 1400;
        const startTime = performance.now();

        const updateCounter = (time) => {
            const progress = Math.min(
                (time - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            counter.textContent = Math.floor(target * eased);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(counter);
    });
}, {
    threshold: 0.5
});

counters.forEach((counter) => {
    counterObserver.observe(counter);
});
const preloader = document.getElementById("preloader");
const preloaderProgress = document.querySelector(".preloader-progress");
const preloaderPercent = document.querySelector(".preloader-percent");

let loadValue = 0;

const loadingInterval = setInterval(() => {

    loadValue += Math.floor(Math.random() * 9) + 3;

    if (loadValue >= 100) {
        loadValue = 100;
    }

    preloaderProgress.style.width = loadValue + "%";
    preloaderPercent.textContent = loadValue + "%";

    if (loadValue === 100) {

        clearInterval(loadingInterval);

        setTimeout(() => {
            preloader.classList.add("hide");
        }, 400);
    }

}, 60);