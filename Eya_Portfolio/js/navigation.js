'use strict';

// Short transition for internal page links.
if (!reduceMotion) {
    const curtain = document.createElement('div');
    curtain.className = 'page-transition';
    curtain.setAttribute('aria-hidden', 'true');
    document.body.append(curtain);
    let navigating = false;
    document.addEventListener('click', event => {
        const link = event.target.closest('nav a, a.category, a.return');
        if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        if (link.href === location.href || navigating) return;
        event.preventDefault();
        navigating = true;
        curtain.classList.add('is-active');
        setTimeout(() => location.assign(link.href), 250);
    });
    window.addEventListener('pageshow', () => {
        navigating = false;
        curtain.classList.remove('is-active');
    });
}
