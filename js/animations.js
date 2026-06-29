/* ── animations.js: 스크롤 진입 fadeUp 애니메이션 ── */

(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = parseInt(entry.target.dataset.delay || 0, 10);
        setTimeout(() => {
          entry.target.classList.add('animate-in');
          entry.target.classList.remove('opacity-0-init');
        }, delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.opacity-0-init').forEach(el => observer.observe(el));
})();
