/* ── contact.js: 문의 폼 유효성 검사 · 제출 ── */

(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = form.querySelector('[name="contact-name"]');
    const email   = form.querySelector('[name="contact-email"]');
    const message = form.querySelector('[name="contact-message"]');
    let valid = true;

    [name, email, message].forEach(el => {
      if (!el) return;
      const empty = !el.value.trim();
      el.style.borderColor = empty ? '#ef4444' : '';
      if (empty) valid = false;
    });

    if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.style.borderColor = '#ef4444';
      valid = false;
    }

    if (!valid) return;

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = '전송 중...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = '✓ 전송 완료!';
      btn.style.background = '#16a34a';
      form.reset();
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1200);
  });

  /* 입력 시 에러 테두리 초기화 */
  form.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => { el.style.borderColor = ''; });
  });
})();
