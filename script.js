/**
 * Matrix360 - AI Consulting Landing Page
 * JavaScript for interactivity and form validation
 */

(function () {
    'use strict';

    // ========================================
    // DOM Elements
    // ========================================
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    // Form fields
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    // Error message elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    // ========================================
    // Navbar Scroll Effect
    // ========================================
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);

    // ========================================
    // Mobile Menu Toggle
    // ========================================
    function toggleMobileMenu() {
        navLinks.classList.toggle('active');

        // Animate hamburger to X
        const lines = mobileMenuBtn.querySelectorAll('.hamburger-line');
        if (navLinks.classList.contains('active')) {
            lines[0].style.transform = 'rotate(45deg) translateY(7px)';
            lines[1].style.opacity = '0';
            lines[2].style.transform = 'rotate(-45deg) translateY(-7px)';
        } else {
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            if (navLinks.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // ========================================
    // Smooth Scroll for Navigation Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                // Get dynamic navbar height
                const navHeight = navbar.offsetHeight;

                // Use offsetTop for stable positioning + 1px for visual perfection
                const offsetPosition = target.offsetTop - navHeight + 1;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // Form Validation Helpers
    // ========================================
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
    }

    function validateName() {
        const value = nameInput.value.trim();
        if (!value) {
            showError(nameInput, nameError, 'Please enter your name.');
            return false;
        }
        if (value.length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters.');
            return false;
        }
        clearError(nameInput, nameError);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        if (!value) {
            showError(emailInput, emailError, 'Please enter your email address.');
            return false;
        }
        if (!isValidEmail(value)) {
            showError(emailInput, emailError, 'Please enter a valid email address.');
            return false;
        }
        clearError(emailInput, emailError);
        return true;
    }

    function validateMessage() {
        const value = messageInput.value.trim();
        if (!value) {
            showError(messageInput, messageError, 'Please enter your message.');
            return false;
        }
        if (value.length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters.');
            return false;
        }
        clearError(messageInput, messageError);
        return true;
    }

    // ========================================
    // Real-time Validation on Input
    // ========================================
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    messageInput.addEventListener('blur', validateMessage);

    // Clear errors on input
    nameInput.addEventListener('input', function () {
        if (nameInput.classList.contains('error')) {
            validateName();
        }
    });

    emailInput.addEventListener('input', function () {
        if (emailInput.classList.contains('error')) {
            validateEmail();
        }
    });

    messageInput.addEventListener('input', function () {
        if (messageInput.classList.contains('error')) {
            validateMessage();
        }
    });

    // ========================================
    // Form Submission
    // ========================================
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isNameValid && isEmailValid && isMessageValid) {
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate API delay
            setTimeout(function () {
                // Hide form fields
                contactForm.querySelectorAll('.form-group').forEach(function (group) {
                    group.style.display = 'none';
                });
                submitBtn.style.display = 'none';

                // Show success message
                formSuccess.classList.add('show');

                // Reset form
                contactForm.reset();

                // Optional: Reset form after 5 seconds
                setTimeout(function () {
                    contactForm.querySelectorAll('.form-group').forEach(function (group) {
                        group.style.display = 'block';
                    });
                    submitBtn.style.display = 'block';
                    submitBtn.textContent = 'Send Message';
                    submitBtn.disabled = false;
                    formSuccess.classList.remove('show');
                }, 5000);
            }, 1000);
        }
    });

    // ========================================
    // Intersection Observer for Animations
    // ========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                animateOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.service-card, .why-card, .process-step').forEach(function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        animateOnScroll.observe(el);
    });

    // Add animated class styles
    const style = document.createElement('style');
    style.textContent = `
        .service-card.animated,
        .why-card.animated,
        .process-step.animated {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Stagger animation for cards
    document.querySelectorAll('.services-grid .service-card').forEach(function (card, index) {
        card.style.transitionDelay = (index * 0.1) + 's';
    });

    document.querySelectorAll('.why-us-grid .why-card').forEach(function (card, index) {
        card.style.transitionDelay = (index * 0.1) + 's';
    });

    document.querySelectorAll('.process-step').forEach(function (step, index) {
        step.style.transitionDelay = (index * 0.15) + 's';
    });

})();
