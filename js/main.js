document.addEventListener('DOMContentLoaded', () => {

    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const isMobile = mediaQuery.matches;

    /* === */

    /* Resize Transitions */
    
    const resizeElements = document.querySelectorAll('.lorem');
    let resizeTimer;
    window.addEventListener('resize', () => {
        resizeElements.forEach(el => el.style.transition = 'none');
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            resizeElements.forEach(el => el.style.transition = '');
        }, 100);
    });

    /* === */

});