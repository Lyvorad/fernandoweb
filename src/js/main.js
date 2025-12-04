document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Highlight active link based on current URL
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('#nav-menu a');

    navLinks.forEach(link => {
        // Normalize path (remove leading slash for comparison if needed, or handle root)
        const linkPath = link.getAttribute('href');

        // Simple check: if the link matches the path exactly
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else if (currentPath === '/' && linkPath === '/index.html') {
            // Special case for root
            link.classList.add('active');
        }
    });
});
