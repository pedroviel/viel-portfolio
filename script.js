const translations = {
    it: {
        hero: "Ciao, sono Pedro",
        vision_1: "Un futuro ingegnere informatico, ",
        vision_2: "appassionato di sviluppo software e tecnologia.",
        about_1: "Sono uno sviluppatore backend in formazione, focalizzato su Java e il suo ecosistema con Spring. Ho maturato esperienza come tirocinante nel supporto IT aziendale (Active Directory, gestione ticket, reti e inventario asset).",
        about_2: "Come progetto personale, sto mettendo in pratica i miei studi sviluppando una REST API con architettura MVC, principi OOP e test con JUnit.",
        project_link: "Registration API su GitHub ↗"
    },
    en: {
        hero: "Hi, I'm Pedro",
        vision_1: "A future computer engineer, ",
        vision_2: "passionate about software development and technology.",
        about_1: "I am an aspiring backend developer focusing on Java and its ecosystem using Spring. I have previous experience as a corporate IT support intern (Active Directory, ticketing systems, networking, and asset inventory).",
        about_2: "As a personal project, I am applying my knowledge by building a REST API with MVC architecture, OOP principles, and JUnit testing.",
        project_link: "Registration API on GitHub ↗"
    },
    pt: {
        hero: "Olá, sou Pedro",
        vision_1: "Futuro engenheiro da computação, ",
        vision_2: "apaixonado por desenvolvimento de software e tecnologia.",
        about_1: "Sou um desenvolvedor backend em evolução, onde estou me aprofundando em Java e seu ecossistema, utilizando Spring. Já atuei como estagiário em suporte de TI (AD, tickets, redes e inventário de ativos).",
        about_2: "Como projeto pessoal, estou colocando em prática no desenvolvimento de uma API REST com arquitetura MVC, princípios de OOP e testes com JUnit.",
        project_link: "API de registro no GitHub ↗"
    }
};

const dropdown = document.querySelector(".lang-dropdown");
const langBtn = dropdown.querySelector(".lang-btn");
const langMenu = dropdown.querySelector(".lang-menu");
const selectedLabel = dropdown.querySelector(".selected-lang");
const langOptions = Array.from(langMenu.querySelectorAll("li"));

const hamburgerIcon = document.querySelector(".hamburger-icon");
const navMenu = document.querySelector(".nav-right");

function setLanguage(lang) {
    if (!translations[lang]) return;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    selectedLabel.textContent = lang.toUpperCase();
    langOptions.forEach((opt) => {
        const isSelected = opt.dataset.value === lang;
        opt.setAttribute("aria-selected", isSelected);
    });

    document.documentElement.lang = lang;
    localStorage.setItem("portfolio-lang", lang);
}

function toggleMenu(show) {
    const isOpen = show ?? langMenu.hidden;
    langMenu.hidden = !isOpen;
    langBtn.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        const current = langOptions.find((opt) => opt.getAttribute("aria-selected") === "true") || langOptions[0];
        current.focus();
    }
}

langBtn.addEventListener("click", () => toggleMenu());

langOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
        setLanguage(opt.dataset.value);
        toggleMenu(false);
    });
});

langMenu.addEventListener("keydown", (e) => {
    const index = langOptions.indexOf(document.activeElement);

    if (e.key === "ArrowDown") {
        e.preventDefault();
        langOptions[(index + 1) % langOptions.length].focus();
    } else if (e.key === "ArrowUp") {
        e.preventDefault();
        langOptions[(index - 1 + langOptions.length) % langOptions.length].focus();
    } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        document.activeElement.click();
        langBtn.focus();
    } else if (e.key === "Escape") {
        toggleMenu(false);
        langBtn.focus();
    }
});

document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
        toggleMenu(false);
    }
});

const defaultLang = document.documentElement.lang || "it";
const savedLang = localStorage.getItem("portfolio-lang") || defaultLang;
setLanguage(savedLang);

hamburgerIcon.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    hamburgerIcon.classList.toggle("open");
});

document.addEventListener("click", (e) => {
    if (!navMenu.contains(e.target) && !hamburgerIcon.contains(e.target)) {
        navMenu.classList.remove("open");
        hamburgerIcon.classList.remove("open");
        hamburgerIcon.setAttribute("aria-expanded", "false");
    }
});