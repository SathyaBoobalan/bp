// --- MOBILE MENU TOGGLE ---
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('active');
    });
});

// --- SMOOTH SCROLL REVEAL (Animation) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

// --- PC BUILDER LOGIC ---

// Get Inputs
const ramInput = document.getElementById('ram-range');
const ssdInput = document.getElementById('ssd-range');
const hddInput = document.getElementById('hdd-range');

// Get Display Values (next to sliders)
const ramVal = document.getElementById('ram-val');
const ssdVal = document.getElementById('ssd-val');
const hddVal = document.getElementById('hdd-val');

// Get Output Values (in the preview box)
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
    if (!ramInput) return; // Safety check if elements don't exist

    // RAM Logic
    let rVal = ramInput.value;
    ramVal.innerText = rVal + " GB";
    outRam.innerText = rVal + " GB DDR4/DDR5";

    // SSD Logic
    let sVal = ssdInput.value;
    let sText = formatStorage(sVal);
    ssdVal.innerText = sText;
    outSsd.innerText = sText + " NVMe Gen4";

    // HDD Logic
    let hVal = hddInput.value;
    let hText = hVal == 0 ? "None" : formatStorage(hVal);
    hddVal.innerText = hText;
    outHdd.innerText = hVal == 0 ? "Not Selected" : hText + " SATA";

    // Dynamic Glow Effect based on Power
    if(rVal >= 32 || sVal >= 2000) {
        if(iconElement) {
            iconElement.style.color = "#00f2ff"; // Cyan for high end
            iconElement.style.textShadow = "0 0 30px #00f2ff";
        }
    } else {
        if(iconElement) {
            iconElement.style.color = "#333";
            iconElement.style.textShadow = "none";
        }
    }
}

// Listen for slider moves (only if elements exist)
if(ramInput) {
    ramInput.addEventListener('input', updateBuilder);
    ssdInput.addEventListener('input', updateBuilder);
    hddInput.addEventListener('input', updateBuilder);
}

// Mobile Menu Event Listeners (Duplicate protection check)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if(hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// --- WHATSAPP FORM SUBMISSION LOGIC ---
const contactForm = document.getElementById('whatsappForm');

if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevents the page from reloading

        // 1. Get values from the input fields
        const name = document.getElementById('c-name').value;
        const email = document.getElementById('c-email').value;
        const message = document.getElementById('c-msg').value;

        // 2. Format the message for WhatsApp
        const formattedText = `*New Inquiry from Website* %0A%0A` + 
                              `*Name:* ${name} %0A` + 
                              `*Email:* ${email} %0A` + 
                              `*Issue:* ${message}`;

        // 3. Open WhatsApp with your number (918870850291)
        const whatsappURL = `https://wa.me/918870850291?text=${formattedText}`;

        window.open(whatsappURL, '_blank');
    });
}