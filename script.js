document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================
    // 1. MOBILE MENU LOGIC
    // =========================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        // Toggle menu on hamburger click
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when any link inside it is clicked (for single-page navigation)
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // =========================================
    // 2. SMOOTH SCROLL REVEAL (Animation)
    // =========================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    // Observe all sections for fade-in effect
    document.querySelectorAll('section').forEach((el) => observer.observe(el));


    // =========================================
    // 3. PC BUILDER LOGIC (Safe Check)
    // =========================================
    const ramInput = document.getElementById('ram-range');
    const ssdInput = document.getElementById('ssd-range');
    const hddInput = document.getElementById('hdd-range');
    
    // Only run this logic if the PC Builder elements actually exist on the page
    if (ramInput && ssdInput && hddInput) {
        
        const ramVal = document.getElementById('ram-val');
        const ssdVal = document.getElementById('ssd-val');
        const hddVal = document.getElementById('hdd-val');
        
        const outRam = document.getElementById('out-ram');
        const outSsd = document.getElementById('out-ssd');
        const outHdd = document.getElementById('out-hdd');
        const iconElement = document.querySelector('.glow-icon');

        function formatStorage(value) {
            if (value >= 1000) {
                return (value / 1000) + " TB";
            }
            return value + " GB";
        }

        function updateBuilder() {
            // RAM Logic
            let rVal = ramInput.value;
            if(ramVal) ramVal.innerText = rVal + " GB";
            if(outRam) outRam.innerText = rVal + " GB DDR4/DDR5";

            // SSD Logic
            let sVal = ssdInput.value;
            let sText = formatStorage(sVal);
            if(ssdVal) ssdVal.innerText = sText;
            if(outSsd) outSsd.innerText = sText + " NVMe Gen4";

            // HDD Logic
            let hVal = hddInput.value;
            let hText = hVal == 0 ? "None" : formatStorage(hVal);
            if(hddVal) hddVal.innerText = hText;
            if(outHdd) outHdd.innerText = hVal == 0 ? "Not Selected" : hText + " SATA";

            // Dynamic Glow Effect
            if (iconElement) {
                if (rVal >= 32 || sVal >= 2000) {
                    iconElement.style.color = "#00f2ff"; // Neon Cyan
                    iconElement.style.textShadow = "0 0 30px #00f2ff";
                } else {
                    iconElement.style.color = "#333";
                    iconElement.style.textShadow = "none";
                }
            }
        }

        // Attach listeners
        ramInput.addEventListener('input', updateBuilder);
        ssdInput.addEventListener('input', updateBuilder);
        hddInput.addEventListener('input', updateBuilder);
        
        // Run once on load to set initial values
        updateBuilder();
    }


    // =========================================
    // 4. WHATSAPP FORM SUBMISSION
    // =========================================
    const contactForm = document.getElementById('whatsappForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop standard form submission

            const name = document.getElementById('c-name').value;
            const email = document.getElementById('c-email').value;
            const message = document.getElementById('c-msg').value;

            // Format message for WhatsApp (using %0A for line breaks)
            const formattedText = `*New Inquiry from Website* %0A%0A` + 
                                  `*Name:* ${name} %0A` + 
                                  `*Email:* ${email} %0A` + 
                                  `*Issue:* ${message}`;

            // Open WhatsApp
            const whatsappURL = `https://wa.me/918870850291?text=${formattedText}`;
            window.open(whatsappURL, '_blank');
        });
    }

});
