// script.js
const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('site-nav');

function toggleNav() {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open');
}

btn.addEventListener('click', toggleNav);

// Simple progressive enhancement for small screens
const mql = window.matchMedia('(max-width: 800px)');
function updateNav(e) {
    if (e.matches) {
        nav.style.display = 'none';
        nav.classList.remove('is-open');
        btn.style.display = 'inline-block';
    } else {
        nav.style.display = 'block';
        btn.style.display = 'none';
        btn.setAttribute('aria-expanded', 'false');
    }
}
mql.addEventListener('change', updateNav);
updateNav(mql);

// When open on mobile, display nav
const observer = new MutationObserver(() => {
    if (nav.classList.contains('is-open')) nav.style.display = 'block';
    else nav.style.display = 'none';
});
observer.observe(nav, { attributes: true, attributeFilter: ['class'] });

// Hide sticky nav on scroll down (mobile only), show on scroll up
(function () {
    const header = document.querySelector('.header-group');
    if (!header) return;

    const mq = window.matchMedia('(max-width: 900px)');
    let lastY = window.scrollY;
    let ticking = false;

    function applyState() {
        const y = window.scrollY;
        if (mq.matches) {
            if (y > lastY && y > 10) {
                header.classList.add('nav-hidden');   // scrolling down -> hide
            } else {
                header.classList.remove('nav-hidden'); // scrolling up -> show
            }
        } else {
            header.classList.remove('nav-hidden');   // always visible on desktop
        }
        lastY = Math.max(y, 0);
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                applyState();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Re-evaluate if screen size changes
    mq.addEventListener('change', applyState);
    applyState();
})();