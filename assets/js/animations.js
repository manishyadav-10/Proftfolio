// Scroll Reveal
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
}

// Add reveal class to elements
document.querySelectorAll('section').forEach(section => {
    section.classList.add('reveal');
});

document.querySelectorAll('.project-card, .skill-category, .about-image').forEach(element => {
    element.classList.add('reveal');
});

// Listen for scroll
window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// Smooth scroll polyfill
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
