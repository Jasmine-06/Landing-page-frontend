document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if(savedTheme) {
        body.classList.add(savedTheme);
        updateToggleIcon();
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        // save preferrence
        if(body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark-mode');
        } else {
            localStorage.removeItem('theme');
        }
         
        updateToggleIcon();
    });

    function updateToggleIcon() {
        if(body.classList.contains('dark-mode')) {
            themeToggle.textContent = '⭐';
            themeToggle.setAttribute('aria-label', 'Switch to Light Mode');
        } else {
            themeToggle.textContent = '🌙';

        themeToggle.setAttribute('aria-label', 'Switch to Dark Mode');
        }
    }
});