// Mobile Menu Navigation Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Interactive Skill Card Alert
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('click', () => {
        const skillName = card.getAttribute('data-skill');
        alert(`You clicked on ${skillName}! You can expand this feature to showcase projects specific to this skill.`);
    });
});

// Contact Form Validation & Success Handling
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevents page reload
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
        formMessage.style.color = '#10b981'; // Green color
        formMessage.textContent = `Thank you, ${name}! Your message has been simulated as sent successfully.`;
        
        // Reset the form inputs
        contactForm.reset();
    } else {
        formMessage.style.color = '#ef4444'; // Red color
        formMessage.textContent = 'Please fill out all fields.';
    }
});