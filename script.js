const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);
revealEls.forEach((el) => observer.observe(el));

const proteinValue = document.getElementById('proteinValue');
let currentProtein = 0;
const targetProtein = 20;
const proteinInterval = setInterval(() => {
  currentProtein += 1;
  proteinValue.textContent = currentProtein;
  if (currentProtein >= targetProtein) clearInterval(proteinInterval);
}, 80);

const steps = [...document.querySelectorAll('.step')];
let activeStep = 0;
setInterval(() => {
  steps.forEach((step) => step.classList.remove('active'));
  activeStep = (activeStep + 1) % steps.length;
  steps[activeStep].classList.add('active');
}, 1800);

const timer = document.getElementById('timer');
const startTimerBtn = document.getElementById('startTimer');
let timerId;

startTimerBtn.addEventListener('click', () => {
  clearInterval(timerId);
  let seconds = 120;
  timer.textContent = '02:00';

  timerId = setInterval(() => {
    seconds -= 1;
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    timer.textContent = `${m}:${s}`;

    if (seconds <= 0) {
      clearInterval(timerId);
      timer.textContent = 'READY';
    }
  }, 1000);
});
