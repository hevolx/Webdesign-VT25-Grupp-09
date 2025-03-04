document.addEventListener('DOMContentLoaded', () => {
    const resizeBtn = document.getElementById('resize');
    const navLinks = document.querySelector('.header-nav-links');
    const body = document.body;

    resizeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        body.classList.toggle('nav-expanded'); // Öppnar/stänger hamburgarmenyn
        navLinks.classList.toggle('hide-nav'); // Döljer menyvalen i mitten
    });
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


// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Get the heart icon
    const heartIcons = document.querySelectorAll('.mosaic-block-header img');
    heartIcons.forEach(icon => {

        // Add click event listener
        icon.addEventListener('click', () => {
            // Toggle the 'active' class
            icon.classList.toggle('active');
        });
    });
});

