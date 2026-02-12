// Скрол
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

const startDate = new Date(2020, 6, 12, 0, 0, 0); // 12 липня 2020 (місяці з 0)

function calculateTimeTogether() {
  const now = new Date();

  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  /*блок загальні місяці */
  // Загальна кількість місяців
  let totalMonths =
    (now.getFullYear() - startDate.getFullYear()) * 12 +
    (now.getMonth() - startDate.getMonth());

  // Якщо поточний день менший за день старту — місяць ще не повний
  if (now.getDate() < startDate.getDate()) {
    totalMonths--;
  }

  const diffMs = now - startDate;
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const totalSeconds = Math.floor(diffMs / 1000);

  return {
    years,
    totalMonths,
    totalDays,
    totalHours,
    totalMinutes,
    totalSeconds
  };
}

function animateValue(id, endValue, duration = 3000, callback) {
  const element = document.getElementById(id);
  let startValue = 0;
  const increment = endValue / (duration / 16);
  
  function update() {
    startValue += increment;
    if (startValue >= endValue) {
      element.textContent = endValue.toLocaleString();
      if (callback) callback();
      return;
    }
    element.textContent = Math.floor(startValue).toLocaleString();
    requestAnimationFrame(update);
  }

  update();
}

function updateLiveSeconds() {
  const data = calculateTimeTogether();
  document.getElementById("totalSeconds").textContent =
    data.totalSeconds.toLocaleString();
}

function runCounter() {
  const data = calculateTimeTogether();

  animateValue("years", data.years);
  animateValue("months", data.totalMonths);
  animateValue("totalDays", data.totalDays);
  animateValue("totalHours", data.totalHours);
  animateValue("totalMinutes", data.totalMinutes);
  // для секунд: після анімації запускаємо live-оновлення
  animateValue("totalSeconds", data.totalSeconds, 3000, () => {
    setInterval(updateLiveSeconds, 1000);
  });
}

let counterStarted = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counterStarted) {
      counterStarted = true;
      runCounter();
    }
  });
}, {
  threshold: 0.9
});

observer.observe(document.getElementById("timer"));



// Блок вдячності

const gratitudeList = [
  "даруєш мені справжнє кохання❤️",
  "намагаєшся мене зрозуміти,\n навіть коли я сама не можу цього зробити❤️",
  "за всі емоції, прожиті разом❤️",
  "доводиш мене до шалених оргазмів❤️",
  "дозволяєш бути частинкою\n твого внутрішнього світу❤️",
  "ти завжди на моєму боці❤️",
  "з тобою я розквітаю❤️",
  "відкриваєш для мене цей світ 🚀",
  "за сінабони, квіточки, подарунки, і все,\n що нагадує мені про твою любов❤️"
];

function populateGratitudeCards() {
  const container = document.querySelector(".gratitude-container");
  gratitudeList.forEach(text => {
    const card = document.createElement("div");
    card.className = "gratitude-card";
    card.textContent = text;
    container.appendChild(card);
  });
}

// викликаємо при завантаженні сторінки
window.addEventListener("load", populateGratitudeCards);


function initFlipCards() {
  const cards = document.querySelectorAll(".flip-card");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });
}

window.addEventListener("load", initFlipCards);


// Міні-квест
function finalMessage() {
  document.getElementById("quiz-result").textContent =
    "Навіть мільярди слів не опишуть мого кохання до тебе. Я обожнюю кожен міліметр твого тіла, захоплююсь усіма твоїми думками та ідеями, ціную кожну рису твого характеру і вдячна за все, що ти робиш для мене ❤️";
  document.getElementById("final").scrollIntoView({ behavior: "smooth" });
}

// Падаючі сердечка
const heartContainer = document.querySelector(".hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (3 + Math.random() * 5) + "s";
  heartContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(createHeart, 500);
