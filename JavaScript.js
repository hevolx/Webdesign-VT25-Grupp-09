const resizeBtn = document.getElementById('resize');

resizeBtn.addEventListener('click', function (e) {
    e.preventDefault();
    document.body.classList.toggle('nav-expanded');
});

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.dashboard-navbar li');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Remove active class from all items
            navLinks.forEach(item => item.classList.remove('active'));
            // Add active class to clicked item
            e.currentTarget.classList.add('active');
        });
    });
});

function handleClick(e) {
    // Fallback for browsers that don't support this API:
    if (!document.startViewTransition) {
        updateTheDOMSomehow();
        return;
    }

    // With a View Transition:
    document.startViewTransition(() => updateTheDOMSomehow());
}