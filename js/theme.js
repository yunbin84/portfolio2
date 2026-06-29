/* ── theme.js: 다크모드 토글 ── */

(function () {
  const html       = document.documentElement;
  const btn        = document.getElementById('darkToggle');
  const icon       = document.getElementById('darkIcon');

  function setDark(on) {
    html.classList.toggle('dark', on);
    if (icon) icon.textContent = on ? '☀️' : '🌙';
    localStorage.setItem('theme', on ? 'dark' : 'light');
  }

  // 초기 테마: 저장값 → 시스템 설정 순
  const saved      = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setDark(saved ? saved === 'dark' : prefersDark);

  if (btn) {
    btn.addEventListener('click', () => {
      setDark(!html.classList.contains('dark'));
    });
  }
})();
