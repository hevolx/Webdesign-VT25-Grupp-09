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

    // Optional: Set active based on current URL
    const currentPath = window.location.hash;
    navLinks.forEach(link => {
        const href = link.querySelector('a').getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        }
    });
});