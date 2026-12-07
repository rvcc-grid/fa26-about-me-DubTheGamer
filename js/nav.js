const menuButton = document.querySelector('.navbar-toggle');
const menu = document.getElementById(menuButton.getAttribute('aria-controls'));
const mobileLayout = window.matchMedia('(width < 48rem)');

function setMenuOpen(open) {
    menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});

menu.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !mobileLayout.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
    }

    setMenuOpen(false);
    document.getElementById(link.hash.slice(1)).focus({ preventScroll: true });
});

menuButton.closest('nav').addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileLayout.matches && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
    }
});

mobileLayout.addEventListener('change', () => {
    if (mobileLayout.matches && menu.contains(document.activeElement)) {
        menuButton.focus();
    }
    setMenuOpen(false);
});

menuButton.hidden = false;
