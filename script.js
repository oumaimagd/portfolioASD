let portfolioData = null;

let currentLanguage =
  localStorage.getItem("portfolio-language") === "en"
    ? "en"
    : "fr";


// Traductions du portfolio

const translations = {

  fr: {
    home: "Accueil",
    about: "À propos",
    projects: "Projets",
    contact: "Contact",

    hero: 'Administratrice Systèmes & <span class="gradient-text">DevOps.</span>',

    available: "À la recherche d'un stage",
    explore: "Explorer mes projets",
    contactMe: "Me contacter",
    projectCount: "Projets réalisés",
    technologies: "Technologies",
    curiosity: "Curiosité",
    aboutKicker: "À PROPOS",

    aboutHeading: 'Administrer. <span class="gradient-text">Automatiser.</span><br>Innover.',

    stack: "STACK TECHNIQUE",
    skills: "Mes compétences",
    achievements: "RÉALISATIONS",

    projectsHeading: 'Mes <span class="gradient-text">projets</span>',

    work: "Une sélection de mon travail",

    contactHeading: 'Une opportunité ?<br><span class="gradient-text">Parlons-en.</span>',

    emailForm: "✉ Envoyer un e-mail",
    emailHint: "Indiquez votre nom, votre e-mail et votre message.",
    smsForm: "☏ Envoyer un SMS",
    name: "Nom",
    email: "E-mail",
    message: "Message",
    sendSMS: "Envoyer par SMS",
    viewProject: "Voir le projet ↗",
    loading: "Chargement des projets...",
    error: "Impossible de charger les projets.",
    backTop: "Retour en haut ↑",
    theme: "Mode clair"
  },

  en: {
    home: "Home",
    about: "About",
    projects: "Projects",
    contact: "Contact",

    hero: 'Systems & <span class="gradient-text">DevOps Administrator.</span>',

    available: "Looking for an internship",
    explore: "Explore my projects",
    contactMe: "Contact me",
    projectCount: "Completed projects",
    technologies: "Technologies",
    curiosity: "Curiosity",
    aboutKicker: "ABOUT ME",

    aboutHeading: 'Manage. <span class="gradient-text">Automate.</span><br>Innovate.',

    stack: "TECH STACK",
    skills: "My skills",
    achievements: "ACHIEVEMENTS",

    projectsHeading: 'My <span class="gradient-text">projects</span>',

    work: "A selection of my work",

    contactHeading: 'An opportunity?<br><span class="gradient-text">Let’s talk.</span>',

    emailForm: "✉ Send an email",
    emailHint: "Enter your name, email and message.",
    smsForm: "☏ Send an SMS",
    name: "Name",
    email: "Email",
    message: "Message",
    sendSMS: "Send by SMS",
    viewProject: "View project ↗",
    loading: "Loading projects...",
    error: "Unable to load projects.",
    backTop: "Back to top ↑",
    theme: "Light mode"
  }

};


// Charger les données depuis data.json

async function loadPortfolio() {

  const grid = document.getElementById("project-grid");

  try {

    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Impossible de charger data.json");
    }

    const data = await response.json();

    portfolioData = data;

    document.title =
      data.profile.name + " | Portfolio";

    document.getElementById("email-link").href =
      "mailto:" + data.profile.email;

    document.getElementById("project-count").textContent =
      String(data.projects.length).padStart(2, "0");

    document.getElementById("skill-count").textContent =
      String(data.skills.length).padStart(2, "0");


    // Afficher les technologies

    const tags = document.getElementById("skill-tags");

    tags.innerHTML = data.skills.map(skill => `

      <span>${escapeHTML(skill.name)}</span>

    `).join("");


    // Afficher les barres de compétences

    const skillsList =
      document.getElementById("skills-list");

    skillsList.innerHTML = data.skills.map(skill => {

      const level =
        Math.max(0, Math.min(100, Number(skill.level) || 0));

      return `

        <div class="skill-row">

          <span>${escapeHTML(skill.name)}</span>

          <span>${level}%</span>

          <div class="skill-bar">
            <i style="width:${level}%"></i>
          </div>

        </div>

      `;

    }).join("");

    changeLanguage(currentLanguage);

  } catch (error) {

    grid.innerHTML = `
      <p class="loading" data-i18n="error">
        ${translations[currentLanguage].error}
      </p>
    `;

    console.error(error);

  }

}


// Traduire un projet ou le profil

function translateItem(item) {

  return {
    ...item,
    ...(item.translations?.[currentLanguage] || {})
  };

}


// Afficher les projets

function displayProjects() {

  if (!portfolioData) return;

  const grid =
    document.getElementById("project-grid");

  grid.innerHTML =
    portfolioData.projects.map(item => {

      const project = translateItem(item);

      const validLink =
        /^https?:\/\//i.test(project.link || "") &&
        !/^https?:\/\/github\.com\/?$/i.test(project.link);

      return `

        <article class="project-card">

          <div class="project-image">

            <span class="image-code">
              ${escapeHTML(project.symbol)}
            </span>

          </div>

          <div class="project-content">

            <h3>${escapeHTML(project.title)}</h3>

            <p>${escapeHTML(project.description)}</p>

            <div class="project-footer">

              <div class="project-tech">

                ${project.technologies.map(tech =>
                  `<span>${escapeHTML(tech)}</span>`
                ).join("")}

              </div>

              ${validLink ? `

                <a class="project-link"
                   href="${safeURL(project.link)}"
                   target="_blank"
                   rel="noopener noreferrer">

                  ${translations[currentLanguage].viewProject}

                </a>

              ` : ""}

            </div>

          </div>

        </article>

      `;

    }).join("");

}


// Changer la langue du portfolio

function changeLanguage(language) {

  currentLanguage = language;

  localStorage.setItem("portfolio-language", language);

  document.documentElement.lang = language;

  const t = translations[language];


  // Traduire les textes

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    element.textContent = t[key];

  });


  // Traduire les titres avec dégradés

  document.querySelectorAll("[data-i18n-html]").forEach(element => {

    const key = element.dataset.i18nHtml;

    element.innerHTML = t[key];

  });


  // Indiquer la langue sélectionnée

  document.getElementById("lang-fr")
    .setAttribute("aria-pressed", String(language === "fr"));

  document.getElementById("lang-en")
    .setAttribute("aria-pressed", String(language === "en"));

  document.getElementById("theme-toggle")
    .setAttribute("aria-label", t.theme);


  // Traduire les données JSON

  if (portfolioData) {

    const profile = translateItem(portfolioData.profile);

    document.getElementById("intro").textContent =
      profile.intro;

    document.getElementById("about-description").textContent =
      profile.about;

    document.getElementById("contact-text").textContent =
      profile.contactText;

    displayProjects();

  }

}


// Mode clair / sombre

const themeToggle =
  document.getElementById("theme-toggle");

themeToggle.checked =
  localStorage.getItem("portfolio-theme") === "light";

function applyTheme() {

  const theme = themeToggle.checked
    ? "light"
    : "dark";

  document.documentElement.dataset.theme = theme;

  localStorage.setItem("portfolio-theme", theme);

}

themeToggle.addEventListener("change", applyTheme);


// Protection du contenu HTML

function escapeHTML(value) {

  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

}


// Vérifier les liens

function safeURL(value) {

  const url = String(value || "#");

  return /^(https?:\/\/|mailto:|#)/i.test(url)
    ? escapeHTML(url)
    : "#";

}


// Afficher l'année

document.getElementById("year").textContent =
  new Date().getFullYear();


// Initialisation

applyTheme();

changeLanguage(currentLanguage);

loadPortfolio();