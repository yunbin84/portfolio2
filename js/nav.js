/* ── nav.js: 스크롤 효과 · 모바일 메뉴 · 활성 링크 ── */

(function () {
  const navbar        = document.getElementById('navbar');
  const mobileBtn     = document.getElementById('mobileMenuBtn');
  const mobileMenu    = document.getElementById('mobileMenu');
  const navLinks      = document.querySelectorAll('.nav-link');
  const sections      = document.querySelectorAll('section[id]');

  /* 스크롤 시 네비바 배경 추가 */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // 초기 실행

  /* 현재 섹션 강조 */
  function updateActiveLink() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + current);
    });
  }

  /* 모바일 메뉴 토글 */
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      mobileBtn.classList.toggle('is-open', isOpen);
      mobileBtn.setAttribute('aria-expanded', isOpen);
    });

    /* 링크 클릭 시 메뉴 닫기 */
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeMenu);
    });
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileBtn.classList.remove('is-open');
    mobileBtn.setAttribute('aria-expanded', 'false');
  }

  /* 외부 클릭 시 닫기 */
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) closeMenu();
  });
})();
