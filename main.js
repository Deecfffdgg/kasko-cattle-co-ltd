/* ── Google Translate ── */
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,fr',
        autoDisplay: false,
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    }, 'google_translate_element');
}

/* ── Mobile nav ── */
function toggleNav() {
    document.getElementById('main-nav').classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#main-nav a').forEach(a => {
        a.addEventListener('click', () => document.getElementById('main-nav').classList.remove('open'));
    });

    /* ── Scroll reveal ── */
    const revealEls = document.querySelectorAll('.reveal');
    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObs.observe(el));
});

/* ── Sticky header shrink ── */
window.addEventListener('scroll', () => {
    const h = document.getElementById('main-header');
    if (!h) return;
    if (window.scrollY > 100) {
        h.style.height = '60px';
        h.style.background = 'rgba(12, 4, 2, 0.99)';
    } else {
        h.style.height = '72px';
        h.style.background = 'rgba(26, 11, 5, 0.97)';
    }
}, { passive: true });
