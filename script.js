// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = navToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            });
        });
    }
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrollTop = window.pageYOffset;
    
    if (scrollTop > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.program-card, .feature-card, .testimonial-card, .success-step, .venue-image');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Video lazy loading
document.addEventListener('DOMContentLoaded', function() {
    const videoContainers = document.querySelectorAll('.video-container');
    
    const videoObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const iframe = entry.target.querySelector('iframe');
                if (iframe && iframe.dataset.src) {
                    iframe.src = iframe.dataset.src;
                    iframe.removeAttribute('data-src');
                }
            }
        });
    }, { threshold: 0.1 });
    
    videoContainers.forEach(container => {
        videoObserver.observe(container);
    });
});

// WhatsApp integration
function openWhatsApp(message = 'Halo, saya tertarik dengan program Akademi CPNS. Bisa dijelaskan lebih detail?') {
    const phoneNumber = '6282112064499';
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

// Add WhatsApp click handlers
document.addEventListener('DOMContentLoaded', function() {
    const whatsappButtons = document.querySelectorAll('a[href*="#tanya-program"], a[href*="#daftar-skb"], a[href*="#hubungi-kami"], a[href*="#ambil-langkah"]');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            let message = 'Halo, saya tertarik dengan program Akademi CPNS. Bisa dijelaskan lebih detail?';
            
            // Customize message based on button context
            if (this.textContent.includes('SKB')) {
                message = 'Halo, saya tertarik dengan program Privat SKB Akademi CPNS. Bisa dijelaskan lebih detail?';
            } else if (this.textContent.includes('Karantina')) {
                message = 'Halo, saya tertarik dengan program Karantina CPNS Bergaransi. Bisa dijelaskan lebih detail?';
            } else if (this.textContent.includes('Privat')) {
                message = 'Halo, saya tertarik dengan program Privat Master Intensif. Bisa dijelaskan lebih detail?';
            } else if (this.textContent.includes('Intensif')) {
                message = 'Halo, saya tertarik dengan program Intensif Class. Bisa dijelaskan lebih detail?';
            } else if (this.textContent.includes('Online')) {
                message = 'Halo, saya tertarik dengan program Online Class. Bisa dijelaskan lebih detail?';
            }
            
            openWhatsApp(message);
        });
    });
});

// Form validation (if forms are added later)
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#dc2626';
            isValid = false;
        } else {
            input.style.borderColor = '#d1d5db';
        }
    });
    
    return isValid;
}

// Loading animation
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }
});

// Counter animation for statistics (if added later)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Testimonial carousel
class TestimonialCarousel {
    constructor(container) {
        this.container = container;
        this.slides = container.querySelectorAll('.testimonial-card');
        this.currentIndex = 0;
        this.totalSlides = this.slides.length;
        this.isMobile = window.innerWidth <= 768;
        
        this.init();
    }
    
    init() {
        if (this.totalSlides <= 1) return;
        
        this.setupSlides();
        this.startAutoPlay();
        this.handleResize();
    }
    
    setupSlides() {
        this.slides.forEach((slide, index) => {
            if (this.isMobile) {
                slide.classList.add('mobile');
                slide.style.display = index === 0 ? 'block' : 'none';
            } else {
                slide.classList.add('desktop');
                slide.style.display = (index < 2) ? 'block' : 'none';
            }
        });
    }
    
    showSlides() {
        if (this.isMobile) {
            // Mobile: show one card at a time
            this.slides.forEach((slide, index) => {
                slide.style.display = index === this.currentIndex ? 'block' : 'none';
            });
        } else {
            // Desktop: show two cards at a time
            this.slides.forEach((slide, index) => {
                const shouldShow = (index >= this.currentIndex && index < this.currentIndex + 2);
                slide.style.display = shouldShow ? 'block' : 'none';
            });
        }
    }
    
    nextSlide() {
        if (this.isMobile) {
            // Mobile: cycle through all 4 cards
            this.currentIndex = (this.currentIndex + 1) % this.totalSlides;
        } else {
            // Desktop: cycle through pairs (0-1, 2-3, 0-1, 2-3)
            if (this.currentIndex === 0) {
                this.currentIndex = 2; // Show cards 2-3
            } else {
                this.currentIndex = 0; // Show cards 0-1
            }
        }
        this.showSlides();
    }
    
    startAutoPlay() {
        setInterval(() => {
            this.nextSlide();
        }, 5000);
    }
    
    handleResize() {
        window.addEventListener('resize', () => {
            const wasMobile = this.isMobile;
            this.isMobile = window.innerWidth <= 768;
            
            if (wasMobile !== this.isMobile) {
                this.currentIndex = 0;
                this.setupSlides();
                this.showSlides();
            }
        });
    }
}

// Initialize carousel if testimonials section exists
document.addEventListener('DOMContentLoaded', function() {
    const testimonialsSection = document.querySelector('.testimonials-section');
    if (testimonialsSection) {
        new TestimonialCarousel(testimonialsSection);
    }
});

// Back to top button
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'back-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top when clicked
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize back to top button
document.addEventListener('DOMContentLoaded', createBackToTopButton);

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(function() {
    // Scroll-based animations and effects
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);


// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

