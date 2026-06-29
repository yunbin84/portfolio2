/* ── counter.js: 숫자 카운터 애니메이션 ── */

(function () {
  function animateCounter(el, target, duration) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target + '+';
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start) + '+';
      }
    }, 16);
  }

  const section = document.getElementById('home');
  if (!section) return;

  let triggered = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || triggered) return;
      triggered = true;
      section.querySelectorAll('[data-count]').forEach(el => {
        animateCounter(el, parseInt(el.dataset.count, 10), 1800);
      });
      observer.disconnect();
    },
    { threshold: 0.3 }
  );

  observer.observe(section);
})();
