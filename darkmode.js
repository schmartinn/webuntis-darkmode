// TODO: fix the colors for if a class is cancelled or something changed or a exam / test is planned

(function() {
    const ID_NAME = 'dark-mode-active'; 
    let observer;

    function enableDarkMode() {
        const html = document.documentElement;
        
        if (html.id !== ID_NAME) {
            html.id = ID_NAME;
        }

        nukeInlineStyles();

        if (!observer) {
            startObserver();
        }
    }

    function nukeInlineStyles() {
        const elements = document.querySelectorAll('[style]');
        elements.forEach(el => {
            if (el.style.backgroundColor || el.style.background) {
                el.style.backgroundColor = ''; 
            }
            if (el.style.color) {
                el.style.color = '';
            }
        });
    }

    function startObserver() {
        observer = new MutationObserver((mutations) => {
            nukeInlineStyles();
        });
        
        observer.observe(document.body, { 
            childList: true, 
            subtree: true 
        });
    }

    
    enableDarkMode();

    window.addEventListener('DOMContentLoaded', enableDarkMode);

    setTimeout(enableDarkMode, 500);

})();