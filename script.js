document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Pre-fill Inquiry Form when clicking Computer option buttons
    const buildButtons = document.querySelectorAll('.build-select-btn');
    const serviceSelect = document.getElementById('c-service');
    const msgTextarea = document.getElementById('c-msg');

    buildButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const serviceName = btn.getAttribute('data-service');
            const detailName = btn.getAttribute('data-detail');
            if (serviceSelect && serviceName) {
                serviceSelect.value = serviceName;
            }
            if (msgTextarea && detailName) {
                msgTextarea.value = `Hello Sathya, I would like to enquire about a ${detailName}.`;
            }
        });
    });

    // WhatsApp Form Handler
    const whatsappForm = document.getElementById('whatsappForm');
    
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('c-name').value.trim();
            const service = document.getElementById('c-service').value;
            const message = document.getElementById('c-msg').value.trim();
            const phoneNumber = "918870850291"; 

            const fullMessage = `Hello Sathya, my name is ${name}.\nService: ${service}\nRequirement: ${message}`;
            const encodedMessage = encodeURIComponent(fullMessage);

            window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        });
    }

    // Navbar Background Change on Scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.padding = '12px 5%';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.padding = '20px 5%';
        }
    });

    // Close mobile menu after clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks) {
                navLinks.classList.remove('active');
            }
        });
    });
});