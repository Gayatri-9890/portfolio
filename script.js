/* ===========================
   PORTFOLIO WEBSITE - JAVASCRIPT
   =========================== */

// ==========================================
// DOM ELEMENTS
// ==========================================
const navbar = document.querySelector('.navbar');
const navbarMenu = document.getElementById('navbarMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const scrollToTopBtn = document.getElementById('scrollToTop');
const contactForm = document.getElementById('contactForm');
const sections = document.querySelectorAll('section[id]');

// ==========================================
// MOBILE MENU MANAGEMENT
// ==========================================

/**
 * Toggle mobile menu open/closed
 */
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navbarMenu.classList.toggle('active');
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
    hamburger.classList.remove('active');
    navbarMenu.classList.remove('active');
}

// Toggle menu on hamburger click
hamburger.addEventListener('click', toggleMobileMenu);

// Close menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// Close menu when clicking outside navbar
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && navbarMenu.classList.contains('active')) {
        closeMobileMenu();
    }
});

// ==========================================
// ACTIVE NAVBAR HIGHLIGHT ON SCROLL
// ==========================================

/**
 * Update active nav link based on current scroll position
 */
function updateActiveNavLink() {
    let currentSection = '';

    // Find which section is currently in viewport
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        // Check if section is in viewport (with offset for navbar)
        if (window.scrollY >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });

    // Remove active class from all links
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Add active class to current section's link
    if (currentSection) {
        const activeLink = document.querySelector(`.nav-link[href="#${currentSection}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
}

// Update active link on scroll
window.addEventListener('scroll', updateActiveNavLink);

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

/**
 * Add shadow to navbar when scrolling down
 */
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleNavbarScroll);

// ==========================================
// SMOOTH SCROLL BEHAVIOR
// ==========================================

/**
 * Smooth scroll to section with offset for navbar
 */
function smoothScrollToSection(e) {
    const href = this.getAttribute('href');

    // Only handle internal links
    if (!href.startsWith('#')) return;

    const targetSection = document.querySelector(href);
    
    if (targetSection) {
        e.preventDefault();
        
        const targetPosition = targetSection.offsetTop - 80; // 80px for navbar height
        const scrollDuration = 800; // milliseconds
        const startPosition = window.scrollY;
        const distance = targetPosition - startPosition;
        let startTime = null;

        /**
         * Easing function for smooth animation
         */
        function easeInOutQuad(time, start, distance, duration) {
            time /= duration / 2;
            if (time < 1) return (distance / 2) * time * time + start;
            time--;
            return -(distance / 2) * (time * (time - 2) - 1) + start;
        }

        /**
         * Animation frame callback
         */
        function scroll(currentTime) {
            if (startTime === null) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const position = easeInOutQuad(elapsed, startPosition, distance, scrollDuration);

            window.scrollTo(0, position);

            if (elapsed < scrollDuration) {
                requestAnimationFrame(scroll);
            }
        }

        requestAnimationFrame(scroll);
    }
}

// Add smooth scroll to all navigation links
navLinks.forEach(link => {
    link.addEventListener('click', smoothScrollToSection);
});

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

/**
 * Show/hide scroll to top button based on scroll position
 */
function handleScrollToTopButton() {
    if (window.scrollY > 500) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
}

/**
 * Scroll to top with smooth animation
 */
function scrollToTop() {
    const scrollDuration = 600;
    const startPosition = window.scrollY;
    const distance = -startPosition;
    let startTime = null;

    function easeOutQuad(time, start, distance, duration) {
        time /= duration;
        return -distance * time * (time - 2) + start;
    }

    function scroll(currentTime) {
        if (startTime === null) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const position = easeOutQuad(elapsed, startPosition, distance, scrollDuration);

        window.scrollTo(0, position);

        if (elapsed < scrollDuration) {
            requestAnimationFrame(scroll);
        }
    }

    requestAnimationFrame(scroll);
}

window.addEventListener('scroll', handleScrollToTopButton);
scrollToTopBtn.addEventListener('click', scrollToTop);

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

/**
 * Configuration for Intersection Observer
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

/**
 * Callback for Intersection Observer
 */
function handleIntersection(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add animation class to trigger CSS animation
            entry.target.classList.add('animate');
            
            // Stop observing this element
            observer.unobserve(entry.target);
        }
    });
}

/**
 * Create Intersection Observer instance
 */
const observer = new IntersectionObserver(handleIntersection, observerOptions);

/**
 * Observe all elements that should animate on scroll
 */
function initScrollAnimations() {
    const animatableElements = document.querySelectorAll(
        '.skill-category, .project-card, .stat-item, .resume-item, .footer-section'
    );

    animatableElements.forEach(element => {
        element.classList.add('scroll-animate');
        observer.observe(element);
    });
}

// ==========================================
// FORM HANDLING
// ==========================================

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate form fields
 */
function validateForm(formData) {
    if (!formData.name || !formData.name.trim()) {
        return { valid: false, message: 'Please enter your name' };
    }

    if (!formData.email || !formData.email.trim()) {
        return { valid: false, message: 'Please enter your email' };
    }

    if (!isValidEmail(formData.email)) {
        return { valid: false, message: 'Please enter a valid email address' };
    }

    if (!formData.subject || !formData.subject.trim()) {
        return { valid: false, message: 'Please enter a subject' };
    }

    if (!formData.message || !formData.message.trim()) {
        return { valid: false, message: 'Please enter a message' };
    }

    return { valid: true, message: 'Form is valid' };
}

/**
 * Get form data from form element
 */
function getFormData(form) {
    return {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
}

/**
 * Show notification toast
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const backgroundColor = type === 'success' ? '#10b981' : 
                           type === 'error' ? '#ef4444' : '#3b82f6';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${backgroundColor};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.4s ease-out;
        max-width: 400px;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease-in forwards';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

/**
 * Simulate form submission (replace with real backend call)
 */
function simulateFormSubmission(formData) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Form submitted with data:', formData);
            // TODO: Replace this with actual backend API call
            // Example:
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(formData)
            // })
            resolve();
        }, 1500);
    });
}

/**
 * Handle form submission
 */
async function handleFormSubmit(e) {
    e.preventDefault();

    const formData = getFormData(contactForm);
    const validation = validateForm(formData);

    if (!validation.valid) {
        showNotification(validation.message, 'error');
        return;
    }

    try {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Submit form
        await simulateFormSubmission(formData);

        // Reset form
        contactForm.reset();
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');

        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    } catch (error) {
        showNotification('Error sending message. Please try again.', 'error');
    }
}

// Add form submit listener
if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
}

// ==========================================
// PARALLAX EFFECT
// ==========================================

/**
 * Apply parallax effect to hero image
 */
function initParallaxEffect() {
    const heroImage = document.querySelector('.profile-img');

    if (heroImage) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            const parallaxSpeed = 0.5;
            heroImage.style.transform = `translateY(${scrollPosition * parallaxSpeed}px)`;
        });
    }
}

// ==========================================
// ANIMATED COUNTERS
// ==========================================

/**
 * Animate counter from 0 to target number
 */
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

/**
 * Initialize counter animations on scroll
 */
function initCounterAnimations() {
    const stats = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target.querySelector('.stat-number');
                
                if (number && !number.dataset.animated) {
                    const targetValue = parseInt(number.textContent);
                    animateCounter(number, targetValue);
                    number.dataset.animated = 'true';
                    statsObserver.unobserve(entry.target);
                }
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => {
        const parent = stat.closest('.stat-item');
        if (parent) statsObserver.observe(parent);
    });
}

// ==========================================
// RIPPLE EFFECT FOR BUTTONS
// ==========================================

/**
 * Add ripple effect on button click
 */
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    // Remove previous ripple
    const previousRipple = button.querySelector('.ripple');
    if (previousRipple) previousRipple.remove();
    
    button.appendChild(ripple);
}

/**
 * Initialize ripple effect on all buttons
 */
function initRippleEffect() {
    document.querySelectorAll('.btn, .social-link').forEach(element => {
        element.addEventListener('click', createRipple);
    });
}

// ==========================================
// SKILL ITEM STAGGER ANIMATIONS
// ==========================================

/**
 * Add stagger animation to skill items on category hover
 */
function initSkillAnimations() {
    document.querySelectorAll('.skill-category').forEach(category => {
        category.addEventListener('mouseenter', function() {
            const items = this.querySelectorAll('.skill-item');
            items.forEach((item, index) => {
                item.style.animation = 'none';
                item.offsetHeight; // Trigger reflow
                item.style.animation = `fadeInUp 0.4s ease-out ${index * 0.05}s forwards`;
            });
        });
    });
}

// ==========================================
// ENHANCED LINK INTERACTIONS
// ==========================================

/**
 * Add smooth color transition to info links
 */
function enhanceLinkInteractions() {
    const infoLinks = document.querySelectorAll('.info-link');
    
    infoLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

// ==========================================
// PAGE VISIBILITY ANIMATIONS
// ==========================================

/**
 * Trigger animations when page regains focus
 */
function handlePageVisibility() {
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            document.body.style.opacity = '1';
        } else {
            document.body.style.animation = 'none';
            document.body.offsetHeight; // Trigger reflow
            document.body.style.animation = 'fadeInUp 0.6s ease-out';
        }
    });
}

/**
 * Initialize all portfolio features
 */
function initPortfolio() {
    // Initialize scroll animations
    initScrollAnimations();

    // Initialize parallax effect
    initParallaxEffect();

    // Initialize counter animations
    initCounterAnimations();

    // Initialize keyboard accessibility
    initKeyboardAccessibility();

    // Initialize ripple effect
    initRippleEffect();

    // Initialize skill animations
    initSkillAnimations();

    // Enhance link interactions
    enhanceLinkInteractions();

    // Handle page visibility
    handlePageVisibility();

    console.log('%c✨ Portfolio loaded successfully!', 'color: #6366f1; font-size: 14px; font-weight: bold;');
}

/**
 * Run initialization when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
    initPortfolio();
}

// ==========================================
// DEBUGGING & WELCOME MESSAGE
// ==========================================

console.log('%c🚀 Welcome to my portfolio!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%c📝 Code is well-documented and modular. Feel free to customize!', 'color: #ec4899; font-size: 12px;');
