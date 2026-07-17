/* =====================================
   TYPING ANIMATION
===================================== */

const roles = [
  "UI/UX Designer",
  "Product Designer",
  "Cloud Engineer",
  "Frontend Developer",
  "Creative Thinker",
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {
  if (!typing) return;

  const current = roles[roleIndex];

  if (!deleting) {
    typing.textContent = current.substring(0, charIndex);

    charIndex++;

    if (charIndex > current.length) {
      deleting = true;

      setTimeout(typeEffect, 1500);

      return;
    }
  } else {
    typing.textContent = current.substring(0, charIndex);

    charIndex--;

    if (charIndex < 0) {
      deleting = false;

      roleIndex++;

      if (roleIndex >= roles.length) {
        roleIndex = 0;
      }
    }
  }

  setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();

/* =====================================
   SCROLL PROGRESS BAR
===================================== */

window.addEventListener("scroll", () => {
  const winScroll =
    document.body.scrollTop || document.documentElement.scrollTop;

  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const scrolled = (winScroll / height) * 100;

  document.getElementById("progress").style.width = scrolled + "%";
});

/* =====================================
   NAVBAR SHADOW
===================================== */

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    nav.style.background = "rgba(8,17,31,.95)";

    nav.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
  } else {
    nav.style.background = "rgba(8,17,31,.75)";

    nav.style.boxShadow = "none";
  }
});

/* =====================================
   SCROLL REVEAL
===================================== */

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 },
);

document
  .querySelectorAll("section,.card,.project,.timeline-item,.skill")
  .forEach((el) => {
    el.classList.add("hidden");

    observer.observe(el);
  });

/* =====================================
   ACTIVE NAVIGATION
===================================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const top = section.offsetTop - 150;

    if (pageYOffset >= top) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") == "#" + current) {
      link.classList.add("active");
    }
  });
});

/* =====================================
   BACK TO TOP BUTTON
===================================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.onclick = () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
};

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    topBtn.style.opacity = "1";

    topBtn.style.pointerEvents = "auto";
  } else {
    topBtn.style.opacity = "0";

    topBtn.style.pointerEvents = "none";
  }
});

/* =====================================
   FLOATING PARTICLES
===================================== */

for (let i = 0; i < 30; i++) {
  let particle = document.createElement("span");

  particle.className = "particle";

  particle.style.left = Math.random() * 100 + "vw";

  particle.style.animationDuration = 5 + Math.random() * 12 + "s";

  particle.style.animationDelay = Math.random() * 5 + "s";

  document.body.appendChild(particle);
}

/* =====================================
   BUTTON RIPPLE EFFECT
===================================== */

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const circle = document.createElement("span");

    circle.classList.add("ripple");

    const diameter = Math.max(this.clientWidth, this.clientHeight);

    circle.style.width = diameter + "px";

    circle.style.height = diameter + "px";

    circle.style.left = e.offsetX - diameter / 2 + "px";

    circle.style.top = e.offsetY - diameter / 2 + "px";

    this.appendChild(circle);

    setTimeout(() => {
      circle.remove();
    }, 600);
  });
});

/* =====================================
   PROJECT CARD TILT
===================================== */

document.querySelectorAll(".project").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const x = e.offsetX / card.clientWidth;

    const y = e.offsetY / card.clientHeight;

    card.style.transform = `
perspective(900px)
rotateY(${(x - 0.5) * 12}deg)
rotateX(${(0.5 - y) * 12}deg)
translateY(-8px)
`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});

/* =====================================
   IMAGE PARALLAX
===================================== */

window.addEventListener("mousemove", (e) => {
  const img = document.querySelector(".hero-right img");

  if (!img) return;

  let x = (window.innerWidth / 2 - e.pageX) / 40;

  let y = (window.innerHeight / 2 - e.pageY) / 40;

  img.style.transform = `translate(${x}px,${y}px)`;
});

/* =====================================
   LOADING ANIMATION
===================================== */

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

console.log("Portfolio Loaded Successfully");
