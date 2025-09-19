// Automatic typing effect
const texts = [
  "I am Mizanul Hoque.",
  "Welcome to my portfolio.",
  "Web Developer.",
  "AI Enthusiast.",
  "Cloud Computing | Software Engineer."
];
let i = 0, j = 0, currentText = "", isDeleting = false;

function typeAnim() {
  document.querySelector('.auto-type').innerHTML = currentText;
  if (!isDeleting && j <= texts[i].length) {
    currentText = texts[i].slice(0, j++);
    setTimeout(typeAnim, 80);
  } else if (isDeleting && j > 0) {
    currentText = texts[i].slice(0, --j);
    setTimeout(typeAnim, 42);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) i = (i + 1) % texts.length;
    setTimeout(typeAnim, isDeleting ? 1000 : 800);
  }
}
typeAnim();

// Technical skills with icons
const technicalSkills = [
  { name: "C", logo: '<i class="fab fa-cuttlefish" style="color:#2973ab"></i>' },
  { name: "Java", logo: '<i class="fab fa-java" style="color:#ed8b00"></i>' },
  { name: "HTML", logo: '<i class="fab fa-html5" style="color:#e34c26"></i>' },
  { name: "CSS", logo: '<i class="fab fa-css3-alt" style="color:#1572b6"></i>' },
  { name: "JavaScript", logo: '<i class="fab fa-js" style="color:#f7e018"></i>' },
  { name: "Python", logo: '<i class="fab fa-python" style="color:#396e9c"></i>' },
  { name: "Node.js", logo: '<i class="fab fa-node-js" style="color:#93c53e"></i>' }
];

// Non-technical skills (text only)
const nonTechnicalSkills = [
  "Communication",
  "Teamwork",
  "Problem Solving",
  "Adaptability",
  "Time Management",
  "Critical Thinking",
  "Leadership"
];

function showSkillsOneByOne() {
  const techGrid = document.getElementById('technical-skills-grid');
  const nontechGrid = document.getElementById('nontechnical-skills-grid');
  if (!techGrid || !nontechGrid) return;

  techGrid.innerHTML = "";
  nontechGrid.innerHTML = "";

  let delay = 0;

  technicalSkills.forEach((skill) => {
    setTimeout(() => {
      let el = document.createElement('div');
      el.className = "tech-skill-card";
      el.innerHTML = '<span class="skill-logo">' + skill.logo + '</span>' + skill.name;
      techGrid.appendChild(el);
    }, delay);
    delay += 300;
  });

  const nonTechStartDelay = delay + 300;

  nonTechnicalSkills.forEach((skill, idx) => {
    setTimeout(() => {
      let el = document.createElement('div');
      el.className = "nontech-skill-card";
      el.textContent = skill;
      nontechGrid.appendChild(el);
    }, nonTechStartDelay + idx * 300);
  });
}
