/* ── skills.js: 스킬 바 너비 애니메이션 ── */

(function () {
  const section = document.getElementById('skills');
  if (!section) return;

  let triggered = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || triggered) return;
      triggered = true;
      section.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = (bar.dataset.width || 0) + '%';
      });
      observer.disconnect();
    },
    { threshold: 0.25 }
  );

  observer.observe(section);
})();
