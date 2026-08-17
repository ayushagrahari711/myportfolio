/* =========================================================
   AYUSH AGRAHARI — PORTFOLIO JAVASCRIPT
   ========================================================= */


/* =========================================================
   PRELOADER
   ========================================================= */

window.addEventListener("load", () => {

  const preloader = document.getElementById("preloader");

  setTimeout(() => {
    preloader.classList.add("hide");
  }, 600);

});


/* =========================================================
   NAVBAR
   ========================================================= */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

});


/* =========================================================
   MOBILE MENU
   ========================================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("open");

  const icon = menuBtn.querySelector("i");

  if (navLinks.classList.contains("open")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }

});


document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    const icon = menuBtn.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  });

});


/* =========================================================
   DARK / LIGHT MODE
   ========================================================= */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {

  document.body.classList.add("light");

  themeIcon.classList.remove("fa-moon");
  themeIcon.classList.add("fa-sun");

}


themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light");

  const isLight = document.body.classList.contains("light");

  if (isLight) {

    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");

    localStorage.setItem("portfolio-theme", "light");

  } else {

    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");

    localStorage.setItem("portfolio-theme", "dark");

  }

});


/* =========================================================
   TYPING EFFECT
   ========================================================= */

const typingText = document.getElementById("typingText");

const roles = [
  "B.Tech CSE Student",
  "Aspiring Software Developer",
  "Problem Solver",
  "Technology Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;


function typeEffect() {

  const currentRole = roles[roleIndex];

  if (!deleting) {

    typingText.textContent =
      currentRole.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentRole.length) {

      deleting = true;

      setTimeout(typeEffect, 1800);

      return;

    }

  } else {

    typingText.textContent =
      currentRole.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {

      deleting = false;

      roleIndex++;

      if (roleIndex >= roles.length) {
        roleIndex = 0;
      }

    }

  }

  const speed = deleting ? 45 : 90;

  setTimeout(typeEffect, speed);
}

typeEffect();


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);


revealElements.forEach(element => {
  revealObserver.observe(element);
});


/* =========================================================
   ACTIVE NAVIGATION
   ========================================================= */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {

  let currentSection = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 160;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }

  });


  navItems.forEach(link => {

    link.classList.remove("active");

    if (
      link.getAttribute("href") === `#${currentSection}`
    ) {
      link.classList.add("active");
    }

  });

}

window.addEventListener("scroll", updateActiveNavigation);


/* =========================================================
   BACK TO TOP
   ========================================================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }

});


backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* =========================================================
   CONTACT FORM
   ========================================================= */
/* =========================================================
   CONTACT FORM
   ========================================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get visitor's information
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Your email
    const recipient = "ayushagrahari.711@gmail.com";

    // Subject
    const mailSubject =
      subject || `Portfolio Contact from ${name}`;

    // Email body
    const mailBody =
`Hello Ayush,

You received a new message from your portfolio website.

--------------------------------
VISITOR DETAILS
--------------------------------

Name: ${name}
Email: ${email}

Subject:
${subject || "No subject provided"}

Message:
${message}

--------------------------------

You can reply directly to:
${email}
`;

    /*
      Open Gmail compose window
    */

    const gmailURL =
      "https://mail.google.com/mail/?view=cm" +
      "&fs=1" +
      "&to=" + encodeURIComponent(recipient) +
      "&su=" + encodeURIComponent(mailSubject) +
      "&body=" + encodeURIComponent(mailBody);

    // Open Gmail in a new tab
    window.open(gmailURL, "_blank");

  });

}



/* =========================================================
   CURRENT YEAR
   ========================================================= */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* =========================================================
   PROJECT CARD TILT EFFECT
   ========================================================= */

const projectCards =
  document.querySelectorAll(".project-card");


projectCards.forEach(card => {

  card.addEventListener("mousemove", event => {

    if (window.innerWidth < 800) return;

    const rect = card.getBoundingClientRect();

    const x =
      event.clientX - rect.left;

    const y =
      event.clientY - rect.top;

    const centerX =
      rect.width / 2;

    const centerY =
      rect.height / 2;

    const rotateX =
      ((y - centerY) / centerY) * -2;

    const rotateY =
      ((x - centerX) / centerX) * 2;

    card.style.transform =
      `perspective(900px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)
       translateY(-5px)`;

  });


  card.addEventListener("mouseleave", () => {

    card.style.transform = "";

  });

});


/* =========================================================
   SMOOTH ANCHOR SCROLL
   ========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(event) {

    const targetId =
      this.getAttribute("href");

    if (
      targetId === "#" ||
      !document.querySelector(targetId)
    ) {
      return;
    }

    event.preventDefault();

    document.querySelector(targetId).scrollIntoView({
      behavior: "smooth"
    });

  });

});