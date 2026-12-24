(() => {
  const toggle = document.getElementById('languageToggle');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  const headerCv = document.getElementById('headerCv');
  const heroCv = document.getElementById('heroCv');
  let language = 'en';

  const applyLanguage = (nextLanguage) => {
    language = nextLanguage === 'fi' ? 'fi' : 'en';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-en][data-fi]').forEach((element) => {
      element.textContent = element.dataset[language];
    });
    toggle.textContent = language === 'en' ? 'FI' : 'EN';
    toggle.setAttribute('aria-label', language === 'en' ? 'Switch to Finnish' : 'Vaihda englantiin');
    const cv = language === 'en' ? 'assets/Md-Sultan-Shahriar-CV-English.pdf' : 'assets/Md-Sultan-Shahriar-CV-Finnish.pdf';
    headerCv.href = cv;
    heroCv.href = cv;
    try { localStorage.setItem('shahriar-site-language', language); } catch (_) {}
  };

  toggle.addEventListener('click', () => applyLanguage(language === 'en' ? 'fi' : 'en'));
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));
  document.getElementById('year').textContent = new Date().getFullYear();
  try {
    const saved = localStorage.getItem('shahriar-site-language');
    if (saved === 'fi') applyLanguage('fi');
  } catch (_) {}
})();
