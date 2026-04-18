const buttons = document.querySelectorAll(".card-buttons button");
const sections = document.querySelectorAll(".card-section");
const card = document.querySelector(".card");
const userTime = document.querySelector("#user-time");

const updateUserTime = () => {
  if (!userTime) {
    return;
  }

  const now = Date.now();
  userTime.textContent = String(now);
  userTime.setAttribute("datetime", new Date(now).toISOString());
};

const handleButtonClick = (e) => {
  const targetSection = e.currentTarget.getAttribute("data-section");
  const section = document.querySelector(targetSection);

  if (!section || !card) {
    return;
  }

  targetSection !== "#about" ? card.classList.add("is-active") : card.classList.remove("is-active");
  card.setAttribute("data-state", targetSection);
  sections.forEach((s) => s.classList.remove("is-active"));
  buttons.forEach((b) => b.classList.remove("is-active"));
  e.currentTarget.classList.add("is-active");
  section.classList.add("is-active");
};

buttons.forEach((btn) => {
  btn.addEventListener("click", handleButtonClick);
});

updateUserTime();
window.setInterval(updateUserTime, 1000);
