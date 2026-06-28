/**
 * TechNova Solutions - Premium Website JavaScript
 * Modern, performant, and accessible interactions
 */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    Loader.init();
    Theme.init();
    Navigation.init();
    ScrollProgress.init();
    TypingEffect.init();
    CounterAnimation.init();
    ScrollReveal.init();
    FAQ.init();
    Forms.init();
    BackToTop.init();
});

/**
 * Loading Screen Module
 */
const Loader = {
    init() {
        const loader = document.getElementById('loader');
        if (!loader) return;

        // Hide loader after page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
                // Enable scroll after loader hides
                document.body.style.overflow = '';
            }, 500);
        });

        // Prevent scroll while loading
        document.body.style.overflow = 'hidden';
    }
};

/**
 * Dark Mode / Theme Module
 */
const Theme = {
    init() {
        const toggleBtn = document.getElementById('darkModeToggle');
        const icon = toggleBtn?.querySelector('i');

        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
            this.updateIcon(icon, savedTheme);
        } else {
            // Prefer dark mode if system prefers it
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                document.documentElement.setAttribute('data-theme', 'dark');
                this.updateIcon(icon, 'dark');
            }
        }

        // Toggle theme on button click
        toggleBtn?.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            this.updateIcon(icon, newTheme);
        });
    },

    updateIcon(icon, theme) {
        if (!icon) return;
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
};

/**
 * Navigation Module
 */
const Navigation = {
    init() {
        this.header = document.getElementById('header');
        this.nav = document.getElementById('nav');
        this.mobileMenuBtn = document.getElementById('mobileMenuBtn');
        this.mobileNav = document.getElementById('mobileNav');
        this.mobileNavClose = document.getElementById('mobileNavClose');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

        this.bindEvents();
        this.setupSmoothScroll();
        this.setupActiveHighlight();
    },

    bindEvents() {
        // Mobile menu toggle
        this.mobileMenuBtn?.addEventListener('click', () => this.toggleMobileNav());
        this.mobileNavClose?.addEventListener('click', () => this.closeMobileNav());

        // Close mobile nav when clicking a link
        this.mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMobileNav());
        });

        // Close mobile nav on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMobileNav();
            }
        });

        // Close mobile nav when clicking outside
        document.addEventListener('click', (e) => {
            if (this.mobileNav?.classList.contains('active') &&
                !this.mobileNav.contains(e.target) &&
                !this.mobileMenuBtn?.contains(e.target)) {
                this.closeMobileNav();
            }
        });

        // Header scroll effect
        window.addEventListener('scroll', () => this.handleScroll());
    },

    toggleMobileNav() {
        this.mobileMenuBtn?.classList.toggle('active');
        this.mobileNav?.classList.toggle('active');
        document.body.style.overflow = this.mobileNav?.classList.contains('active') ? 'hidden' : '';
    },

    closeMobileNav() {
        this.mobileMenuBtn?.classList.remove('active');
        this.mobileNav?.classList.remove('active');
        document.body.style.overflow = '';
    },

    handleScroll() {
        const scrollY = window.scrollY;

        // Add scrolled class to header
        if (scrollY > 50) {
            this.header?.classList.add('scrolled');
        } else {
            this.header?.classList.remove('scrolled');
        }
    },

    setupSmoothScroll() {
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    const headerHeight = this.header?.offsetHeight || 0;
                    const targetPosition = targetElement.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    },

    setupActiveHighlight() {
        const sections = document.querySelectorAll('section[id]');

        const highlightNav = () => {
            const scrollY = window.scrollY;
            const headerHeight = this.header?.offsetHeight || 0;

            sections.forEach(section => {
                const sectionTop = section.offsetTop - headerHeight - 100;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    // Remove active class from all links
                    this.navLinks.forEach(link => link.classList.remove('active'));
                    this.mobileNavLinks.forEach(link => link.classList.remove('active'));

                    // Add active class to matching links
                    document.querySelectorAll(`a[href="#${sectionId}"]`).forEach(link => {
                        link.classList.add('active');
                    });
                }
            });
        };

        window.addEventListener('scroll', highlightNav);
        highlightNav(); // Run on initial load
    }
};

/**
 * Scroll Progress Module
 */
const ScrollProgress = {
    init() {
        this.progressBar = document.getElementById('scrollProgress');
        if (!this.progressBar) return;

        window.addEventListener('scroll', () => this.updateProgress());
        this.updateProgress();
    },

    updateProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        this.progressBar.style.width = `${Math.min(scrollPercent, 100)}%`;
    }
};

/**
 * Typing Effect Module
 */
const TypingEffect = {
    init() {
        const element = document.getElementById('heroTitle');
        if (!element) return;

        const text = 'Empowering Businesses Through Innovative Technology';
        this.typeText(element, text, 50);
    },

    typeText(element, text, speed) {
        let index = 0;

        const type = () => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, speed);
            }
        };

        // Start typing after a short delay
        setTimeout(type, 500);
    }
};

/**
 * Counter Animation Module
 */
const CounterAnimation = {
    init() {
        this.counters = document.querySelectorAll('.stat-number');
        this.observers = [];
        this.animateCounters();
    },

    animateCounters() {
        const animateValue = (counter, start, end, duration) => {
            const range = end - start;
            const increment = end > start ? 1 : -1;
            const stepTime = Math.abs(Math.floor(duration / range));
            let current = start;

            const timer = setInterval(() => {
                current += increment;
                counter.textContent = current;

                if (current === end) {
                    clearInterval(timer);
                }
            }, stepTime);
        };

        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    animateValue(counter, 0, target, 2000);
                    observer.unobserve(counter);
                }
            });
        }, observerOptions);

        this.counters.forEach(counter => observer.observe(counter));
    }
};

/**
 * Scroll Reveal Module
 */
const ScrollReveal = {
    init() {
        this.revealElements = document.querySelectorAll(
            '.section-header, .about-content, .why-card, .service-card, ' +
            '.solution-card, .industry-card, .tech-category, .course-card, ' +
            '.duration-card, .placement-services .service-item, .stat-card, ' +
            '.process-step, .portfolio-card, .team-card, .testimonial-card, ' +
            '.partner-card, .timeline-item, .blog-card, .career-card, .faq-item, ' +
            '.contact-card, .values-list .value-item, .benefits-list li'
        );

        this.setupObserver();
    },

    setupObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Add staggered delay for multiple elements
                    setTimeout(() => {
                        entry.target.classList.add('reveal', 'active');
                    }, index * 50);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        this.revealElements.forEach(element => {
            element.classList.add('reveal');
            observer.observe(element);
        });
    }
};

/**
 * FAQ Accordion Module
 */
const FAQ = {
    init() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.bindEvents();
    },

    bindEvents() {
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');

            question?.addEventListener('click', () => {
                // Close all other items
                this.faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                        otherItem.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
                const isExpanded = item.classList.contains('active');
                question.setAttribute('aria-expanded', isExpanded);
            });
        });
    }
};

/**
 * Forms Module
 */
const Forms = {
    init() {
        this.contactForm = document.getElementById('contactForm');
        this.newsletterForm = document.getElementById('newsletterForm');

        this.bindEvents();
    },

    bindEvents() {
        this.contactForm?.addEventListener('submit', (e) => this.handleContactSubmit(e));
        this.newsletterForm?.addEventListener('submit', (e) => this.handleNewsletterSubmit(e));
    },

    handleContactSubmit(e) {
        e.preventDefault();

        const formData = new FormData(this.contactForm);
        const data = Object.fromEntries(formData);

        // Simulate form submission
        const submitBtn = this.contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            this.contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    },

    handleNewsletterSubmit(e) {
        e.preventDefault();

        const emailInput = this.newsletterForm.querySelector('input[type="email"]');
        const email = emailInput?.value;

        if (email) {
            // Simulate subscription
            alert('Thank you for subscribing to our newsletter!');
            this.newsletterForm.reset();
        }
    }
};

/**
 * Back to Top Button Module
 */
const BackToTop = {
    init() {
        this.button = document.getElementById('backToTop');
        if (!this.button) return;

        window.addEventListener('scroll', () => this.toggleVisibility());
        this.button.addEventListener('click', () => this.scrollToTop());
    },

    toggleVisibility() {
        if (window.scrollY > 500) {
            this.button.classList.add('visible');
        } else {
            this.button.classList.remove('visible');
        }
    },

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
};

// Expose modules for debugging if needed
window.TechNova = {
    Loader,
    Theme,
    Navigation,
    ScrollProgress,
    TypingEffect,
    CounterAnimation,
    ScrollReveal,
    FAQ,
    Forms,
    BackToTop
};
