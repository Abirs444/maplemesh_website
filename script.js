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

// ========== LOCATION DATA ==========

// Location data for dropdowns
const locationData = {
    'Canada': {
        provinces: ['Ontario'],
        cities: {
            'Ontario': ['Sudbury']
        }
    },
    'United States': {
        provinces: [],
        cities: {}
    }
};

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

    // ========== LOCATION DROPDOWNS INITIALIZATION ==========

    // Customer Form Location Dropdowns
    const custCountrySelect = document.getElementById('cust_country');
    const custProvinceSelect = document.getElementById('cust_province');
    const custCitySelect = document.getElementById('cust_city');

    if (custCountrySelect && custProvinceSelect && custCitySelect) {
        console.log('Customer location dropdowns initialized');

        // Populate Province/State when Country changes
        custCountrySelect.addEventListener('change', (e) => {
            const selectedCountry = e.target.value;
            console.log('Country selected:', selectedCountry);

            // Clear province and city
            custProvinceSelect.innerHTML = '<option value="">Select Province/State</option>';
            custCitySelect.innerHTML = '<option value="">Select City</option>';

            if (selectedCountry && locationData[selectedCountry]) {
                const provinces = locationData[selectedCountry].provinces;

                provinces.forEach(province => {
                    const option = document.createElement('option');
                    option.value = province;
                    option.textContent = province;
                    custProvinceSelect.appendChild(option);
                });
                console.log('Provinces populated:', provinces);
            }
        });

        // Populate City when Province/State changes
        custProvinceSelect.addEventListener('change', (e) => {
            const selectedCountry = custCountrySelect.value;
            const selectedProvince = e.target.value;
            console.log('Province selected:', selectedProvince);

            // Clear city
            custCitySelect.innerHTML = '<option value="">Select City</option>';

            if (selectedCountry && selectedProvince && locationData[selectedCountry]) {
                const cities = locationData[selectedCountry].cities[selectedProvince] || [];

                cities.forEach(city => {
                    const option = document.createElement('option');
                    option.value = city;
                    option.textContent = city;
                    custCitySelect.appendChild(option);
                });
                console.log('Cities populated:', cities);
            }
        });
    } else {
        console.error('Customer location dropdowns not found');
    }

    // Technician Form Location Dropdowns
    const techCountrySelect = document.getElementById('tech_country');
    const techProvinceSelect = document.getElementById('tech_province');
    const techCitySelect = document.getElementById('tech_city');

    if (techCountrySelect && techProvinceSelect && techCitySelect) {
        console.log('Technician location dropdowns initialized');

        // Populate Province/State when Country changes
        techCountrySelect.addEventListener('change', (e) => {
            const selectedCountry = e.target.value;

            // Clear province and city
            techProvinceSelect.innerHTML = '<option value="">Select Province/State</option>';
            techCitySelect.innerHTML = '<option value="">Select City</option>';

            if (selectedCountry && locationData[selectedCountry]) {
                const provinces = locationData[selectedCountry].provinces;

                provinces.forEach(province => {
                    const option = document.createElement('option');
                    option.value = province;
                    option.textContent = province;
                    techProvinceSelect.appendChild(option);
                });
            }
        });

        // Populate City when Province/State changes
        techProvinceSelect.addEventListener('change', (e) => {
            const selectedCountry = techCountrySelect.value;
            const selectedProvince = e.target.value;

            // Clear city
            techCitySelect.innerHTML = '<option value="">Select City</option>';

            if (selectedCountry && selectedProvince && locationData[selectedCountry]) {
                const cities = locationData[selectedCountry].cities[selectedProvince] || [];

                cities.forEach(city => {
                    const option = document.createElement('option');
                    option.value = city;
                    option.textContent = city;
                    techCitySelect.appendChild(option);
                });
            }
        });
    } else {
        console.error('Technician location dropdowns not found');
    }

    // ========== REAL-TIME EMAIL VALIDATION ==========

    // Customer email validation
    const custEmailInput = document.getElementById('cust_email');
    const custEmailHint = document.getElementById('email_hint');

    if (custEmailInput && custEmailHint) {
        const checkCustomerEmail = debounce(async (email) => {
            if (email && isValidEmail(email)) {
                const exists = await checkEmailExists(email, 'customer');
                if (exists) {
                    custEmailInput.style.borderColor = '#f44336';
                    custEmailHint.textContent = '❌ This email is already registered';
                    custEmailHint.style.color = '#f44336';
                } else {
                    custEmailInput.style.borderColor = '#4CAF50';
                    custEmailHint.textContent = '✓ Email available';
                    custEmailHint.style.color = '#4CAF50';
                }
            } else if (email) {
                custEmailInput.style.borderColor = '#f44336';
                custEmailHint.textContent = 'Please enter a valid email';
                custEmailHint.style.color = '#f44336';
            } else {
                custEmailInput.style.borderColor = '';
                custEmailHint.textContent = '';
            }
        }, 500);

        custEmailInput.addEventListener('input', (e) => {
            checkCustomerEmail(e.target.value);
        });
    }

    // Technician email validation
    const techEmailInput = document.getElementById('tech_email');
    const techEmailHint = document.getElementById('tech_email_hint');

    if (techEmailInput && techEmailHint) {
        const checkTechnicianEmail = debounce(async (email) => {
            if (email && isValidEmail(email)) {
                const exists = await checkEmailExists(email, 'technician');
                if (exists) {
                    techEmailInput.style.borderColor = '#f44336';
                    techEmailHint.textContent = '❌ This email is already registered';
                    techEmailHint.style.color = '#f44336';
                } else {
                    techEmailInput.style.borderColor = '#4CAF50';
                    techEmailHint.textContent = '✓ Email available';
                    techEmailHint.style.color = '#4CAF50';
                }
            } else if (email) {
                techEmailInput.style.borderColor = '#f44336';
                techEmailHint.textContent = 'Please enter a valid email';
                techEmailHint.style.color = '#f44336';
            } else {
                techEmailInput.style.borderColor = '';
                techEmailHint.textContent = '';
            }
        }, 500);

        techEmailInput.addEventListener('input', (e) => {
            checkTechnicianEmail(e.target.value);
        });
    }
});

// Add active state to navigation links based on scroll position - DEBOUNCED
const updateActiveNavLink = () => {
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
};

// Throttle function for better performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttled scroll listener (runs max once every 100ms)
window.addEventListener('scroll', throttle(updateActiveNavLink, 100));

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('MapleMesh AutoService website loaded successfully!');

// ========== TOAST NOTIFICATION SYSTEM ==========

function showToast(message, type = 'info', title = '') {
    const toastContainer = document.getElementById('toastContainer');

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };

    const titles = {
        success: title || 'Success',
        error: title || 'Error',
        warning: title || 'Warning',
        info: title || 'Info'
    };

    toast.innerHTML = `
        <div class="toast-icon">${icons[type]}</div>
        <div class="toast-content">
            <div class="toast-title">${titles[type]}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;

    toastContainer.appendChild(toast);

    // Auto remove after 5 seconds
    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 5000);
}

// ========== LOADING SPINNER ==========

function showSpinner(text = 'Processing your registration...') {
    const spinner = document.getElementById('spinnerOverlay');
    const spinnerText = spinner.querySelector('.spinner-text');
    if (spinnerText) {
        spinnerText.textContent = text;
    }
    spinner.classList.add('show');
}

function hideSpinner() {
    const spinner = document.getElementById('spinnerOverlay');
    spinner.classList.remove('show');
}

// ========== URL PARAMETER HANDLING FOR SHAREABLE LINKS ==========

// Check URL parameters on page load to auto-open modals
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const registerType = urlParams.get('register');
    const serviceType = urlParams.get('service');

    if (registerType === 'customer') {
        // Wait for modals to be initialized
        setTimeout(() => {
            const customerModal = document.getElementById('customerModal');
            const modalTitle = document.getElementById('customerModalTitle');
            const winterTireMessage = document.getElementById('winterTireMessage');
            const serviceSelect = document.getElementById('cust_service_required');

            if (customerModal) {
                customerModal.classList.add('show');
                document.body.style.overflow = 'hidden';

                // Show winter tire message if service=tire parameter exists
                if (serviceType === 'tire') {
                    if (modalTitle) {
                        modalTitle.textContent = 'Winter Tire Change Registration';
                    }
                    if (winterTireMessage) {
                        winterTireMessage.style.display = 'block';
                    }
                    if (serviceSelect) {
                        serviceSelect.value = 'Tire Change';
                    }
                } else {
                    if (modalTitle) {
                        modalTitle.textContent = 'Register as Car Owner';
                    }
                    if (winterTireMessage) {
                        winterTireMessage.style.display = 'none';
                    }
                }
            }
        }, 500);
    } else if (registerType === 'technician') {
        setTimeout(() => {
            const technicianModal = document.getElementById('technicianModal');
            if (technicianModal) {
                technicianModal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        }, 500);
    }
});

// ========== GOOGLE APPS SCRIPT CONFIGURATION ==========

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyQ3nTLTU0CpZrInpnJ0hIjG7IQQrVgNPVe_IatGH6j16-jj0HXSHYRP2QYo8DtPK8O/exec';

// ========== REGISTRATION MODAL FUNCTIONALITY ==========

// Initialize modal functionality when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeModals();
});

function initializeModals() {
    // Modal Elements
    const customerModal = document.getElementById('customerModal');
    const technicianModal = document.getElementById('technicianModal');
    const openCustomerBtn = document.getElementById('openCustomerModal');
    const openTechnicianBtn = document.getElementById('openTechnicianModal');
    const closeCustomerBtn = document.getElementById('closeCustomerModal');
    const closeTechnicianBtn = document.getElementById('closeTechnicianModal');

    // Check if elements exist before adding listeners
    if (!customerModal || !technicianModal || !openCustomerBtn || !openTechnicianBtn) {
        console.error('Modal elements not found');
        return;
    }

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
    if (closeCustomerBtn) {
        closeCustomerBtn.addEventListener('click', () => {
            customerModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        });
    }

    // Close Technician Modal
    if (closeTechnicianBtn) {
        closeTechnicianBtn.addEventListener('click', () => {
            technicianModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        });
    }

    // Prevent modal content clicks from closing modal
    const customerModalContent = customerModal.querySelector('.modal-content');
    const technicianModalContent = technicianModal.querySelector('.modal-content');

    if (customerModalContent) {
        customerModalContent.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent clicks inside modal from bubbling
        });
    }

    if (technicianModalContent) {
        technicianModalContent.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent clicks inside modal from bubbling
        });
    }

    // Close modal when clicking outside (on backdrop only)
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

    // Close modals with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Esc') {
            if (customerModal.classList.contains('show')) {
                customerModal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
            if (technicianModal.classList.contains('show')) {
                technicianModal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        }
    });

    // Initialize form handlers
    initializeFormHandlers();
}

// ========== FORM HANDLER INITIALIZATION ==========

function initializeFormHandlers() {
    // Get form references
    const customerForm = document.getElementById('customerRegistrationForm');
    const technicianForm = document.getElementById('technicianRegistrationForm');

    if (!customerForm || !technicianForm) {
        console.error('Registration forms not found');
        return;
    }

    // Initialize certification field toggle
    initializeCertificationToggle();

    // Add form submission handlers
    setupFormSubmissionHandlers(customerForm, technicianForm);
}

// ========== HELPER FUNCTIONS ==========

// Show loading state
function showLoading(button) {
    button.disabled = true;
    button.dataset.originalText = button.textContent;
    button.innerHTML = '<span class="spinner"></span> Submitting...';
}

// Hide loading state
function hideLoading(button) {
    button.disabled = false;
    button.textContent = button.dataset.originalText || 'Submit';
}

// Submit data to Google Apps Script with retry logic
async function submitToGoogleSheets(data, formType, retryCount = 0) {
    const maxRetries = 3;
    const retryDelay = 1000; // Start with 1 second delay

    try {
        const payload = {
            ...data,
            form_type: formType
        };

        console.log('=== SUBMISSION DEBUG ===');
        console.log('1. Payload being sent:', payload);
        console.log('2. Form Type:', formType);
        console.log('3. Target URL:', GOOGLE_SCRIPT_URL);
        console.log('4. Payload as JSON:', JSON.stringify(payload));
        console.log('5. Attempt:', retryCount + 1, 'of', maxRetries + 1);

        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify(payload)
        });

        console.log('6. Response received');
        console.log('7. Response status:', response.status);
        console.log('8. Response ok:', response.ok);

        // Check if response is OK
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Try to read response
        const responseText = await response.text();
        console.log('9. Response text:', responseText);

        try {
            const responseData = JSON.parse(responseText);
            console.log('10. Parsed response:', responseData);

            if (responseData.result === 'success') {
                console.log('✅ SUCCESS: Data saved to row', responseData.row, 'in sheet', responseData.sheet);
                return { success: true, data: responseData };
            } else {
                console.error('❌ ERROR from server:', responseData.error);
                return { success: false, error: responseData.error };
            }
        } catch (parseError) {
            console.log('11. Could not parse as JSON, treating as success');
            return { success: true };
        }

    } catch (error) {
        console.error('❌ SUBMISSION ERROR:', error);
        console.error('Error details:', error.message);

        // Retry logic with exponential backoff
        if (retryCount < maxRetries) {
            const delay = retryDelay * Math.pow(2, retryCount); // Exponential backoff
            console.log(`⏳ Retrying in ${delay}ms... (Attempt ${retryCount + 2} of ${maxRetries + 1})`);

            await new Promise(resolve => setTimeout(resolve, delay));
            return submitToGoogleSheets(data, formType, retryCount + 1);
        }

        return { success: false, error: error.message };
    }
}

// Enhanced email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Check if email already exists in Google Sheets
async function checkEmailExists(email, formType) {
    try {
        console.log('Checking email:', email, 'for form type:', formType);

        const payload = {
            action: 'check_email',
            email: email,
            form_type: formType
        };

        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        console.log('Email check response:', data);

        return data.exists;
    } catch (error) {
        console.error('Email check error:', error);
        return false;
    }
}

// Check if username already exists in Google Sheets
async function checkUsernameExists(username, formType) {
    try {
        console.log('Checking username:', username, 'for form type:', formType);

        const payload = {
            action: 'check_username',
            username: username,
            form_type: formType
        };

        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        console.log('Username check response:', data);

        return data.exists;
    } catch (error) {
        console.error('Username check error:', error);
        return false;
    }
}

// Debounce function for email checking
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced phone validation (supports various formats) - STRENGTHENED
function isValidPhone(phone) {
    // Remove all non-digit characters
    const digitsOnly = phone.replace(/\D/g, '');

    // Must have exactly 10 or 11 digits (11 for numbers with country code like +1)
    if (digitsOnly.length < 10 || digitsOnly.length > 11) {
        return false;
    }

    // Check format is valid (only allows digits, spaces, dashes, parentheses, and plus)
    const phoneRegex = /^[\d\s\-\(\)\+]+$/;
    if (!phoneRegex.test(phone)) {
        return false;
    }

    // Ensure it's not all the same digit (like 0000000000)
    const allSameDigit = /^(\d)\1+$/.test(digitsOnly);
    if (allSameDigit) {
        return false;
    }

    return true;
}

// Calculate age from date of birth
function calculateAge(dateString) {
    const today = new Date();
    const birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    // Adjust if birthday hasn't occurred this year
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age;
}

// Password strength validation
function validatePasswordStrength(password) {
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const isLongEnough = password.length >= 8;

    return {
        isValid: hasLetter && hasNumber && isLongEnough,
        hasLetter,
        hasNumber,
        isLongEnough
    };
}

// ========== FORM VALIDATION ==========

async function validateCustomerForm() {
    const customerForm = document.getElementById('customerRegistrationForm');
    const inputs = customerForm.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    let errorMessages = [];

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#f44336';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });

    // Email validation with race condition fix
    const email = document.getElementById('cust_email').value;
    if (email && !isValidEmail(email)) {
        document.getElementById('cust_email').style.borderColor = '#f44336';
        errorMessages.push('Please enter a valid email address');
        isValid = false;
    } else if (email) {
        // FIXED: Wait for email check to complete before proceeding
        try {
            const emailExists = await checkEmailExists(email, 'customer');
            if (emailExists) {
                document.getElementById('cust_email').style.borderColor = '#f44336';
                errorMessages.push('This email is already registered');
                isValid = false;
            }
        } catch (error) {
            console.error('Email validation error:', error);
            errorMessages.push('Could not verify email. Please try again.');
            isValid = false;
        }
    }

    // Username validation - check uniqueness
    const username = document.getElementById('cust_username').value;
    if (username) {
        try {
            const usernameExists = await checkUsernameExists(username, 'customer');
            if (usernameExists) {
                document.getElementById('cust_username').style.borderColor = '#f44336';
                errorMessages.push('This username is already taken');
                isValid = false;
            }
        } catch (error) {
            console.error('Username validation error:', error);
        }
    }

    // Age validation (must be 18+)
    const dob = document.getElementById('cust_dob').value;
    if (dob) {
        const age = calculateAge(dob);
        if (age < 18) {
            document.getElementById('cust_dob').style.borderColor = '#f44336';
            errorMessages.push('You must be at least 18 years old to register');
            isValid = false;
        }
    }

    // Phone validation
    const phone = document.getElementById('cust_phone').value;
    if (phone && !isValidPhone(phone)) {
        document.getElementById('cust_phone').style.borderColor = '#f44336';
        errorMessages.push('Please enter a valid phone number (at least 10 digits)');
        isValid = false;
    }

    // Password validation
    const password = document.getElementById('cust_password').value;
    const confirmPassword = document.getElementById('cust_confirm_password').value;
    const passwordCheck = validatePasswordStrength(password);

    if (!passwordCheck.isValid) {
        document.getElementById('cust_password').style.borderColor = '#f44336';
        if (!passwordCheck.isLongEnough) {
            errorMessages.push('Password must be at least 8 characters long');
        }
        if (!passwordCheck.hasLetter) {
            errorMessages.push('Password must contain at least one letter');
        }
        if (!passwordCheck.hasNumber) {
            errorMessages.push('Password must contain at least one number');
        }
        isValid = false;
    }

    if (password !== confirmPassword) {
        document.getElementById('cust_confirm_password').style.borderColor = '#f44336';
        errorMessages.push('Passwords do not match');
        isValid = false;
    }

    if (!isValid) {
        showToast(errorMessages.join('\n'), 'error', 'Validation Error');
    }

    return isValid;
}

async function validateTechnicianForm() {
    const technicianForm = document.getElementById('technicianRegistrationForm');
    const inputs = technicianForm.querySelectorAll('input[required]:not([type="radio"]):not([type="checkbox"]), select[required], textarea[required]');
    let isValid = true;
    let errorMessages = [];

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#f44336';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });

    // Email validation with race condition fix
    const email = document.getElementById('tech_email').value;
    if (email && !isValidEmail(email)) {
        document.getElementById('tech_email').style.borderColor = '#f44336';
        errorMessages.push('Please enter a valid email address');
        isValid = false;
    } else if (email) {
        // FIXED: Wait for email check to complete before proceeding
        try {
            const emailExists = await checkEmailExists(email, 'technician');
            if (emailExists) {
                document.getElementById('tech_email').style.borderColor = '#f44336';
                errorMessages.push('This email is already registered');
                isValid = false;
            }
        } catch (error) {
            console.error('Email validation error:', error);
            errorMessages.push('Could not verify email. Please try again.');
            isValid = false;
        }
    }

    // Username validation - check uniqueness
    const username = document.getElementById('tech_username').value;
    if (username) {
        try {
            const usernameExists = await checkUsernameExists(username, 'technician');
            if (usernameExists) {
                document.getElementById('tech_username').style.borderColor = '#f44336';
                errorMessages.push('This username is already taken');
                isValid = false;
            }
        } catch (error) {
            console.error('Username validation error:', error);
        }
    }

    // Age validation (must be 18+)
    const dob = document.getElementById('tech_dob').value;
    if (dob) {
        const age = calculateAge(dob);
        if (age < 18) {
            document.getElementById('tech_dob').style.borderColor = '#f44336';
            errorMessages.push('You must be at least 18 years old to register');
            isValid = false;
        }
    }

    // Phone validation
    const phone = document.getElementById('tech_phone').value;
    if (phone && !isValidPhone(phone)) {
        document.getElementById('tech_phone').style.borderColor = '#f44336';
        errorMessages.push('Please enter a valid phone number (at least 10 digits)');
        isValid = false;
    }

    // Password validation
    const password = document.getElementById('tech_password').value;
    const confirmPassword = document.getElementById('tech_confirm_password').value;
    const passwordCheck = validatePasswordStrength(password);

    if (!passwordCheck.isValid) {
        document.getElementById('tech_password').style.borderColor = '#f44336';
        if (!passwordCheck.isLongEnough) {
            errorMessages.push('Password must be at least 8 characters long');
        }
        if (!passwordCheck.hasLetter) {
            errorMessages.push('Password must contain at least one letter');
        }
        if (!passwordCheck.hasNumber) {
            errorMessages.push('Password must contain at least one number');
        }
        isValid = false;
    }

    if (password !== confirmPassword) {
        document.getElementById('tech_confirm_password').style.borderColor = '#f44336';
        errorMessages.push('Passwords do not match');
        isValid = false;
    }

    // Check if certified radio is selected
    const isCertified = document.querySelector('input[name="is_certified"]:checked');
    if (!isCertified) {
        errorMessages.push('Please select whether you are certified');
        isValid = false;
    }

    // Validate certification expiry date (if certified)
    if (isCertified && isCertified.value === 'yes') {
        const certExpiry = document.getElementById('tech_cert_expiry');
        if (certExpiry && certExpiry.value) {
            const expiryDate = new Date(certExpiry.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0); // Reset time to start of day

            if (expiryDate < today) {
                certExpiry.style.borderColor = '#f44336';
                errorMessages.push('Certification expiry date must be in the future');
                isValid = false;
            }
        }
    }

    // Check expertise areas
    const checkboxes = document.querySelectorAll('input[name="areas_of_expertise"]:checked');
    if (checkboxes.length === 0) {
        errorMessages.push('Please select at least one area of expertise');
        isValid = false;
    }

    if (!isValid) {
        showToast(errorMessages.join('\n'), 'error', 'Validation Error');
    }

    return isValid;
}

// ========== CONGRATULATIONS POPUP ==========

const congratsPopup = document.getElementById('congratsPopup');
const closeCongratsBtn = document.getElementById('closeCongratsPopup');
const congratsMessage = document.getElementById('congratsMessage');

function showCongratsPopup(type, serviceType = null) {
    let message = '';

    if (type === 'technician') {
        message = "Thank you for joining the MapleMesh Technician Network.\n\nOur team will review your profile and reach out shortly to verify your details. Once approved, you'll be ready to connect with customers and start offering your services.";
    } else if (type === 'customer') {
        if (serviceType === 'Tire Change') {
            message = "Your spot for this season's Winter Tire Change is confirmed. Let's get your car winter-ready with MapleMesh AutoService.\n\nOur MapleMesh representative will reach out shortly to confirm your schedule and ensure a smooth service experience.";
        } else if (serviceType === 'Other Service') {
            message = "Thank you for registering with MapleMesh AutoService Inc.\n\nA MapleMesh representative will contact you soon to confirm your service details and ensure a smooth, hassle-free experience.";
        }
    }

    // FIXED: Use textContent instead of innerHTML to prevent XSS
    congratsMessage.textContent = message;
    // Preserve line breaks with CSS white-space: pre-line
    congratsMessage.style.whiteSpace = 'pre-line';
    congratsPopup.classList.add('show');
}

// Close congrats popup when clicking X
closeCongratsBtn.addEventListener('click', () => {
    congratsPopup.classList.remove('show');
});

// Close congrats popup when clicking outside
congratsPopup.addEventListener('click', (e) => {
    if (e.target === congratsPopup) {
        congratsPopup.classList.remove('show');
    }
});

// ========== CERTIFICATION FIELDS TOGGLE ==========

function initializeCertificationToggle() {
    const certifiedRadios = document.querySelectorAll('input[name="is_certified"]');
    const certificationFields = document.getElementById('certification_fields');

    if (!certificationFields) {
        console.error('Certification fields not found');
        return;
    }

    certifiedRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'yes') {
                certificationFields.style.display = 'block';
                const certNumberField = document.getElementById('tech_cert_number');
                if (certNumberField) {
                    certNumberField.required = true;
                }
            } else {
                certificationFields.style.display = 'none';
                const certNumberField = document.getElementById('tech_cert_number');
                if (certNumberField) {
                    certNumberField.required = false;
                }
            }
        });
    });
}

// ========== FORM SUBMISSION ==========

function setupFormSubmissionHandlers(customerForm, technicianForm) {
    customerForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Check customer agreement checkbox
        const agreementCheckbox = document.getElementById('cust_agreement');
        if (!agreementCheckbox.checked) {
            showToast('Please read and agree to the MapleMesh Customer Agreement to continue.', 'warning', 'Agreement Required');
            return;
        }

        // Validate form
        if (!(await validateCustomerForm())) {
            return;
        }

        // Get submit button
        const submitButton = customerForm.querySelector('button[type="submit"]');

        // Show loading state and spinner
        showLoading(submitButton);
        showSpinner('Processing your registration...');

        try {
            const formData = new FormData(customerForm);
            const data = Object.fromEntries(formData);

            console.log('Customer Registration Data:', data);

            // Submit to Google Sheets
            const result = await submitToGoogleSheets(data, 'customer');

            if (result.success) {
                // Show congratulations popup based on service type
                showCongratsPopup('customer', data.service_required);
                showToast('Registration successful! Check your email for confirmation.', 'success');

                // Reset form and close modal
                customerForm.reset();
                const customerModal = document.getElementById('customerModal');
                if (customerModal) {
                    customerModal.classList.remove('show');
                    document.body.style.overflow = 'auto';
                }
            } else {
                showToast('There was an error submitting your registration. Please try again.\n\nError: ' + (result.error || 'Unknown error'), 'error', 'Submission Failed');
            }

        } catch (error) {
            console.error('Submission error:', error);
            showToast('An unexpected error occurred. Please try again later.', 'error', 'Unexpected Error');
        } finally {
            // Hide loading state and spinner
            hideLoading(submitButton);
            hideSpinner();
        }
    });

    technicianForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Check terms checkbox
        const termsCheckbox = document.getElementById('tech_terms');
        if (!termsCheckbox.checked) {
            showToast('Please agree to the Terms of Service, Privacy Policy, and Service Provider Guidelines!', 'warning', 'Terms Required');
            return;
        }

        // Validate form
        if (!(await validateTechnicianForm())) {
            return;
        }

        // Get submit button
        const submitButton = technicianForm.querySelector('button[type="submit"]');

        // Show loading state and spinner
        showLoading(submitButton);
        showSpinner('Processing your application...');

        try {
            const formData = new FormData(technicianForm);
            const data = Object.fromEntries(formData);

            // Get expertise areas (array of checked values)
            const expertiseAreas = Array.from(document.querySelectorAll('input[name="areas_of_expertise"]:checked')).map(cb => cb.value);
            data.areas_of_expertise = expertiseAreas;

            console.log('Technician Registration Data:', data);

            // Submit to Google Sheets
            const result = await submitToGoogleSheets(data, 'technician');

            if (result.success) {
                // Show congratulations popup for technician
                showCongratsPopup('technician');
                showToast('Application submitted successfully! We will review and contact you soon.', 'success');

                // Reset form and close modal
                technicianForm.reset();
                const technicianModal = document.getElementById('technicianModal');
                if (technicianModal) {
                    technicianModal.classList.remove('show');
                    document.body.style.overflow = 'auto';
                }

                // Reset certification fields visibility
                const certificationFields = document.getElementById('certification_fields');
                if (certificationFields) {
                    certificationFields.style.display = 'none';
                }
            } else {
                showToast('There was an error submitting your application. Please try again.\n\nError: ' + (result.error || 'Unknown error'), 'error', 'Submission Failed');
            }

        } catch (error) {
            console.error('Submission error:', error);
            showToast('An unexpected error occurred. Please try again later.', 'error', 'Unexpected Error');
        } finally {
            // Hide loading state and spinner
            hideLoading(submitButton);
            hideSpinner();
        }
    });
}
