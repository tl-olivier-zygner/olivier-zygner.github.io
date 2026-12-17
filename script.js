// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Typing effect in the hero: cycles through the words in data-words
const typed = document.querySelector(".typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typed) {
const words = typed.dataset.words.split("|");
if (reduceMotion) {
  typed.textContent = words[0];
} else {
  let word = 0, char = 0, deleting = false;
  function tick() {
    const current = words[word];
    char += deleting ? -1 : 1;
    typed.textContent = current.slice(0, char);

    let delay = deleting ? 35 : 70;
    if (!deleting && char === current.length) { deleting = true; delay = 1800; }
    else if (deleting && char === 0) { deleting = false; word = (word + 1) % words.length; delay = 300; }
    setTimeout(tick, delay);
  }
  tick();
}
}

// Fade sections in as you scroll to them
const items = document.querySelectorAll(".section, .card");
items.forEach((el) => el.classList.add("reveal"));
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
items.forEach((el) => observer.observe(el));

// "Email me" button: reveal the address instead of opening a mail app.
// The address is assembled here so it isn't sitting in the page as plain text.
const emailBtn = document.getElementById("email-btn");
if (emailBtn) {
  const address = emailBtn.dataset.user + "@" + emailBtn.dataset.domain;
  const reveal = document.getElementById("email-reveal");
  const text = document.getElementById("email-text");
  const copy = document.getElementById("email-copy");
  emailBtn.addEventListener("click", () => {
    text.textContent = address;
    reveal.hidden = false;
    emailBtn.hidden = true;
  });
  copy.addEventListener("click", () => {
    const done = () => { copy.textContent = "Copied ✓"; setTimeout(() => (copy.textContent = "Copy"), 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(address).then(done, () => {});
    else done();
  });
}
