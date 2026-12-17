(() => {
    const appleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    // iPadOS can report a Mac user agent when requesting desktop sites.
    const desktopModeIPad = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;

    if (!appleMobile && !desktopModeIPad) return;

    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Bitcount:wght@100..900&display=swap';
    document.head.append(font);
    document.documentElement.classList.add('ios-heading-font');
})();
