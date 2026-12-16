(() => {
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  if (!btn || !menu) return;

  // Panel is hidden by visibility/transform in CSS, so drop [hidden] to let the slide play.
  menu.removeAttribute('hidden');
  menu.inert = true;
  menu.setAttribute('aria-hidden', 'true');

  const here = location.pathname.split('/').pop() || 'index.html';
  menu.querySelectorAll('a[href]').forEach((a) => {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });

  const isOpen = () => menu.classList.contains('open');

  function open() {
    menu.inert = false;
    menu.removeAttribute('aria-hidden');
    menu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    btn.textContent = 'CLOSE';
    menu.querySelector('a').focus();
  }

  function close(returnFocus) {
    menu.classList.remove('open');
    menu.inert = true;
    menu.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'MENU';
    if (returnFocus) btn.focus();
  }

  btn.addEventListener('click', () => (isOpen() ? close(true) : open()));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) close(false); });
  document.addEventListener('click', (e) => {
    if (isOpen() && !menu.contains(e.target) && !btn.contains(e.target)) close(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) close(true);
  });
})();
