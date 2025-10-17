// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling for anchor links (backup for browsers without CSS scroll-behavior)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Skip if it's just "#" or links to login/signup that don't exist yet
        if (href === '#' || href === '#login') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// Add animation on scroll for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all major sections
document.addEventListener('DOMContentLoaded', () => {
    // Set initial state for animated elements
    const animatedElements = document.querySelectorAll('.step-card, .feature-row, .benefit-card, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Sequential shake animation for step cards on scroll into view
    const stepCards = document.querySelectorAll('.step-card');
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger sequential shake animation
                stepCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('shake');
                        setTimeout(() => {
                            card.classList.remove('shake');
                        }, 500);
                    }, index * 200); // 200ms delay between each card
                });
                stepObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px'
    });

    // Observe the steps grid container
    const stepsGrid = document.querySelector('.steps-grid');
    if (stepsGrid) {
        stepObserver.observe(stepsGrid);
    }

    // Hover behavior: shake hovered card and all cards after it sequentially
    stepCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            // Shake current card and all cards after it sequentially
            for (let i = index; i < stepCards.length; i++) {
                const delay = (i - index) * 150; // 150ms delay between each card
                setTimeout(() => {
                    stepCards[i].classList.add('shake');
                    setTimeout(() => {
                        stepCards[i].classList.remove('shake');
                    }, 500);
                }, delay);
            }
        });
    });

    // Special observer for feature images with drop bounce animation
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-drop');
                imageObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    });

    // Observe feature images and hero image
    const featureImages = document.querySelectorAll('.feature-image img, .hero-image img');
    featureImages.forEach(img => {
        imageObserver.observe(img);
    });
});

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.pageYOffset + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('MapleMesh AutoService website loaded successfully!');

// ========== REGISTRATION MODAL FUNCTIONALITY ==========

// Modal Elements
const customerModal = document.getElementById('customerModal');
const technicianModal = document.getElementById('technicianModal');
const openCustomerBtn = document.getElementById('openCustomerModal');
const openTechnicianBtn = document.getElementById('openTechnicianModal');
const closeCustomerBtn = document.getElementById('closeCustomerModal');
const closeTechnicianBtn = document.getElementById('closeTechnicianModal');

// Open Customer Modal
openCustomerBtn.addEventListener('click', () => {
    customerModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

// Open Technician Modal
openTechnicianBtn.addEventListener('click', () => {
    technicianModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

// Close Customer Modal
closeCustomerBtn.addEventListener('click', () => {
    customerModal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

// Close Technician Modal
closeTechnicianBtn.addEventListener('click', () => {
    technicianModal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
customerModal.addEventListener('click', (e) => {
    if (e.target === customerModal) {
        customerModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

technicianModal.addEventListener('click', (e) => {
    if (e.target === technicianModal) {
        technicianModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// ========== FORM REFERENCES ==========

const customerForm = document.getElementById('customerRegistrationForm');
const technicianForm = document.getElementById('technicianRegistrationForm');

// ========== FORM VALIDATION ==========

function validateCustomerForm() {
    const inputs = customerForm.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#f44336';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });

    // Password validation
    const password = document.getElementById('cust_password').value;
    const confirmPassword = document.getElementById('cust_confirm_password').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        document.getElementById('cust_confirm_password').style.borderColor = '#f44336';
        return false;
    }

    if (password.length < 8) {
        alert('Password must be at least 8 characters long!');
        document.getElementById('cust_password').style.borderColor = '#f44336';
        return false;
    }

    if (!isValid) {
        alert('Please fill in all required fields!');
    }

    return isValid;
}

function validateTechnicianForm() {
    const inputs = technicianForm.querySelectorAll('input[required]:not([type="radio"]):not([type="checkbox"]), select[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#f44336';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });

    // Password validation
    const password = document.getElementById('tech_password').value;
    const confirmPassword = document.getElementById('tech_confirm_password').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        document.getElementById('tech_confirm_password').style.borderColor = '#f44336';
        return false;
    }

    if (password.length < 8) {
        alert('Password must be at least 8 characters long!');
        document.getElementById('tech_password').style.borderColor = '#f44336';
        return false;
    }

    // Check if certified radio is selected
    const isCertified = document.querySelector('input[name="is_certified"]:checked');
    if (!isCertified) {
        alert('Please select whether you are certified!');
        return false;
    }

    // Check expertise areas
    const checkboxes = document.querySelectorAll('input[name="areas_of_expertise"]:checked');
    if (checkboxes.length === 0) {
        alert('Please select at least one area of expertise!');
        return false;
    }

    if (!isValid) {
        alert('Please fill in all required fields!');
    }

    return isValid;
}

// ========== CERTIFICATION FIELDS TOGGLE ==========

const certifiedRadios = document.querySelectorAll('input[name="is_certified"]');
const certificationFields = document.getElementById('certification_fields');

certifiedRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'yes') {
            certificationFields.style.display = 'block';
            document.getElementById('tech_cert_number').required = true;
        } else {
            certificationFields.style.display = 'none';
            document.getElementById('tech_cert_number').required = false;
        }
    });
});

// ========== FORM SUBMISSION ==========

customerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate form
    if (!validateCustomerForm()) {
        return;
    }

    const formData = new FormData(customerForm);
    const data = Object.fromEntries(formData);

    console.log('Customer Registration Data:', data);
    alert('Thank you for registering! Your account has been created successfully. (This is a demo - no data was actually submitted)');

    // Reset form and close modal
    customerForm.reset();
    customerModal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

technicianForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Check terms checkbox
    const termsCheckbox = document.getElementById('tech_terms');
    if (!termsCheckbox.checked) {
        alert('Please agree to the Terms of Service!');
        return;
    }

    // Validate form
    if (!validateTechnicianForm()) {
        return;
    }

    const formData = new FormData(technicianForm);
    const data = Object.fromEntries(formData);

    // Get expertise areas
    const expertiseAreas = Array.from(document.querySelectorAll('input[name="areas_of_expertise"]:checked')).map(cb => cb.value);
    data.areas_of_expertise = expertiseAreas;

    console.log('Technician Registration Data:', data);
    alert('Thank you for registering! Your application will be reviewed by our team. (This is a demo - no data was actually submitted)');

    // Reset form and close modal
    technicianForm.reset();
    technicianModal.classList.remove('show');
    document.body.style.overflow = 'auto';
});
