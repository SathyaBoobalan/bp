document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // WhatsApp Form Handler
    const whatsappForm = document.getElementById('whatsappForm');
    
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('c-name').value;
            const message = document.getElementById('c-msg').value;
            const phoneNumber = "918870850291"; 

            // Simple, direct message for WhatsApp
            const fullMessage = `Hello Sathya, my name is ${name}. I have a PC issue: ${message}`;
            const encodedMessage = encodeURIComponent(fullMessage);

            window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        });
    }
// Fix for Header Overlap and Navbar Background Change
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.padding = '12px 5%'; // Shrink navbar slightly on scroll
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.padding = '20px 5%'; // Original padding
        }
    });

    // Ensure mobile menu closes after clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            navLinks.classList.remove('active');
        });
    });
});