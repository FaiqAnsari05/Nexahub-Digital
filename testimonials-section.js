// Testimonials Section JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all testimonial functionality
    initTestimonials();
});

function initTestimonials() {
    // Elements
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const ratingStars = document.querySelectorAll('.stars i');
    const ctaButtons = document.querySelectorAll('.btn');
    const statsBar = document.querySelector('.stats-bar');
    
    // Initialize animations
    initAnimations();
    
    // Initialize rating system
    initRatingSystem();
    
    // Initialize hover effects
    initHoverEffects();
    
    // Initialize statistics counter
    initStatisticsCounter();
    
    // Initialize CTA button functionality
    initCTAButtons();
    
    // Initialize trust indicators animation
    initTrustIndicators();
}

// Animation Initialization
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // If it's stats bar, start counting
                if (entry.target.classList.contains('stats-bar')) {
                    startStatisticsCounting();
                }
                
                // If it's trust indicators, animate them
                if (entry.target.classList.contains('trust-indicators')) {
                    animateTrustIndicators();
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.testimonial-card, .stats-bar, .trust-indicators, .testimonial-cta'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Rating System
function initRatingSystem() {
    const ratingContainers = document.querySelectorAll('.client-rating');
    
    ratingContainers.forEach(container => {
        const stars = container.querySelectorAll('.stars i');
        const ratingScore = container.querySelector('.rating-score');
        
        // Add hover effect to stars
        stars.forEach((star, index) => {
            star.addEventListener('mouseenter', () => {
                highlightStars(stars, index);
            });
            
            star.addEventListener('mouseleave', () => {
                resetStars(stars, ratingScore);
            });
            
            star.addEventListener('click', () => {
                setRating(stars, ratingScore, index);
            });
        });
    });
}

function highlightStars(stars, hoverIndex) {
    stars.forEach((star, index) => {
        if (index <= hoverIndex) {
            star.classList.add('fas', 'fa-star');
            star.classList.remove('far', 'fa-star-half-alt');
        } else {
            star.classList.add('far', 'fa-star');
            star.classList.remove('fas', 'fa-star-half-alt');
        }
    });
}

function resetStars(stars, ratingScore) {
    const currentRating = parseFloat(ratingScore.textContent);
    setRating(stars, ratingScore, Math.floor(currentRating) - 1);
}

function setRating(stars, ratingScore, clickedIndex) {
    const rating = clickedIndex + 1;
    
    stars.forEach((star, index) => {
        if (index <= clickedIndex) {
            star.classList.add('fas', 'fa-star');
            star.classList.remove('far', 'fa-star-half-alt');
        } else {
            star.classList.add('far', 'fa-star');
            star.classList.remove('fas', 'fa-star-half-alt');
        }
    });
    
    // Update rating score display
    ratingScore.textContent = rating.toFixed(1);
    
    // Save rating (in a real application, this would send to backend)
    console.log(`Rating set to: ${rating}`);
}

// Hover Effects
function initHoverEffects() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    testimonialCards.forEach(card => {
        const avatar = card.querySelector('.client-avatar');
        const quoteIcon = card.querySelector('.quote-icon');
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', () => {
            // Add pulse animation to featured cards
            if (card.classList.contains('featured')) {
                card.style.animation = 'pulseGlow 2s infinite';
            }
            
            // Scale avatar
            if (avatar) {
                avatar.style.transform = 'scale(1.1)';
                avatar.style.borderColor = 'var(--primary-color)';
            }
            
            // Rotate quote icon
            if (quoteIcon) {
                quoteIcon.style.transform = 'rotate(10deg) scale(1.1)';
                quoteIcon.style.background = 'var(--primary-color)';
                quoteIcon.style.color = 'var(--white)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            // Remove pulse animation
            card.style.animation = '';
            
            // Reset avatar
            if (avatar) {
                avatar.style.transform = 'scale(1)';
                avatar.style.borderColor = 'var(--light-color)';
            }
            
            // Reset quote icon
            if (quoteIcon) {
                quoteIcon.style.transform = 'rotate(0deg) scale(1)';
                quoteIcon.style.background = 'var(--light-color)';
                quoteIcon.style.color = 'var(--primary-color)';
            }
        });
    });
}

// Statistics Counter Animation
function initStatisticsCounter() {
    // This will be triggered when stats bar comes into view
}

function startStatisticsCounting() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = getTargetNumber(stat.textContent);
        let current = 0;
        const increment = target / 50; // Adjust speed
        const duration = 2000; // 2 seconds
        const stepTime = duration / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = formatNumber(current, stat.textContent);
        }, stepTime);
    });
}

function getTargetNumber(text) {
    // Extract number from text (handles formats like "50+", "4.9/5", "98%")
    const match = text.match(/(\d+\.?\d*)/);
    return match ? parseFloat(match[1]) : 0;
}

function formatNumber(number, originalText) {
    if (originalText.includes('+')) {
        return Math.floor(number) + '+';
    } else if (originalText.includes('/')) {
        return number.toFixed(1) + '/5';
    } else if (originalText.includes('%')) {
        return Math.floor(number) + '%';
    } else {
        return Math.floor(number);
    }
}

// CTA Button Functionality
function initCTAButtons() {
    const ctaButtons = document.querySelectorAll('.btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const buttonType = this.classList.contains('btn-primary') ? 'primary' : 'secondary';
            handleCTAClick(buttonType, this);
        });
        
        // Add ripple effect
        button.addEventListener('mousedown', function(e) {
            createRippleEffect(e, this);
        });
    });
}

function handleCTAClick(buttonType, button) {
    // Show loading state
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    button.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        button.innerHTML = originalText;
        button.disabled = false;
        
        // Show success message based on button type
        if (buttonType === 'primary') {
            showScheduleModal();
        } else {
            showContactModal();
        }
    }, 1500);
}

function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Trust Indicators Animation
function initTrustIndicators() {
    // This will be triggered when trust indicators come into view
}

function animateTrustIndicators() {
    const trustLogos = document.querySelectorAll('.trust-logo');
    
    trustLogos.forEach((logo, index) => {
        logo.style.animationDelay = (index * 0.2) + 's';
        logo.classList.add('animate-in');
    });
}

// Modal Functions
function showScheduleModal() {
    // Create schedule modal
    const modal = createModal(
        'Schedule a Call',
        'Choose your preferred date and time for a consultation call with our experts.',
        'schedule'
    );
    
    // Add calendar form to modal
    const modalContent = modal.querySelector('.modal-content');
    const form = createScheduleForm();
    modalContent.appendChild(form);
    
    document.body.appendChild(modal);
    showModal(modal);
}

function showContactModal() {
    // Create contact modal
    const modal = createModal(
        'Send Us a Message',
        'Fill out the form below and we\'ll get back to you within 24 hours.',
        'contact'
    );
    
    // Add contact form to modal
    const modalContent = modal.querySelector('.modal-content');
    const form = createContactForm();
    modalContent.appendChild(form);
    
    document.body.appendChild(modal);
    showModal(modal);
}

function createModal(title, description, type) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>${description}</p>
                <div class="modal-form-container">
                    <!-- Form will be inserted here -->
                </div>
            </div>
        </div>
    `;
    
    // Add close functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => hideModal(modal));
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal(modal);
        }
    });
    
    return modal;
}

function createScheduleForm() {
    const form = document.createElement('form');
    form.className = 'schedule-form';
    form.innerHTML = `
        <div class="form-group">
            <label for="schedule-name">Full Name *</label>
            <input type="text" id="schedule-name" name="name" required>
        </div>
        <div class="form-group">
            <label for="schedule-email">Email Address *</label>
            <input type="email" id="schedule-email" name="email" required>
        </div>
        <div class="form-group">
            <label for="schedule-date">Preferred Date *</label>
            <input type="date" id="schedule-date" name="date" required>
        </div>
        <div class="form-group">
            <label for="schedule-time">Preferred Time *</label>
            <select id="schedule-time" name="time" required>
                <option value="">Select a time</option>
                <option value="09:00">9:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="14:00">2:00 PM</option>
                <option value="15:00">3:00 PM</option>
                <option value="16:00">4:00 PM</option>
            </select>
        </div>
        <div class="form-group">
            <label for="schedule-message">Additional Notes</label>
            <textarea id="schedule-message" name="message" rows="3" placeholder="Any specific topics you'd like to discuss..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary">
            <i class="fas fa-calendar-check"></i>
            Schedule Call
        </button>
    `;
    
    form.addEventListener('submit', handleScheduleSubmit);
    return form;
}

function createContactForm() {
    const form = document.createElement('form');
    form.className = 'contact-form';
    form.innerHTML = `
        <div class="form-group">
            <label for="contact-name">Full Name *</label>
            <input type="text" id="contact-name" name="name" required>
        </div>
        <div class="form-group">
            <label for="contact-email">Email Address *</label>
            <input type="email" id="contact-email" name="email" required>
        </div>
        <div class="form-group">
            <label for="contact-company">Company Name</label>
            <input type="text" id="contact-company" name="company">
        </div>
        <div class="form-group">
            <label for="contact-service">Service Interested In</label>
            <select id="contact-service" name="service">
                <option value="">Select a service</option>
                <option value="web-development">Web Development</option>
                <option value="ui-ux-design">UI/UX Design</option>
                <option value="digital-marketing">Digital Marketing</option>
                <option value="ecommerce">E-commerce Solutions</option>
                <option value="mobile-apps">Mobile Apps</option>
            </select>
        </div>
        <div class="form-group">
            <label for="contact-message">Your Message *</label>
            <textarea id="contact-message" name="message" rows="4" placeholder="Tell us about your project..." required></textarea>
        </div>
        <button type="submit" class="btn btn-primary">
            <i class="fas fa-paper-plane"></i>
            Send Message
        </button>
    `;
    
    form.addEventListener('submit', handleContactSubmit);
    return form;
}

function handleScheduleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate API call
    console.log('Scheduling call:', data);
    
    // Show success message
    showSuccessMessage('Call scheduled successfully! We\'ll send a confirmation email shortly.');
    hideModal(e.target.closest('.modal'));
}

function handleContactSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate API call
    console.log('Sending message:', data);
    
    // Show success message
    showSuccessMessage('Message sent successfully! We\'ll get back to you within 24 hours.');
    hideModal(e.target.closest('.modal'));
}

function showModal(modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Add animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function hideModal(modal) {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        modal.remove();
    }, 300);
}

function showSuccessMessage(message) {
    const toast = document.createElement('div');
    toast.className = 'success-toast';
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Additional CSS for JavaScript features (to be added to CSS file)
function injectAdditionalStyles() {
    const styles = `
        /* Ripple Effect */
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        /* Modal Styles */
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 1000;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .modal.active {
            opacity: 1;
        }
        
        .modal-content {
            background: white;
            border-radius: 20px;
            padding: 30px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: scale(0.9);
            transition: transform 0.3s ease;
        }
        
        .modal.active .modal-content {
            transform: scale(1);
        }
        
        .modal-header {
            display: flex;
            justify-content: between;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .modal-header h3 {
            margin: 0;
            color: var(--dark-color);
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: var(--text-color);
        }
        
        /* Form Styles */
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: var(--dark-color);
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 12px;
            border: 2px solid var(--border-color);
            border-radius: 8px;
            font-family: inherit;
            transition: border-color 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: var(--primary-color);
        }
        
        /* Success Toast */
        .success-toast {
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--success-color);
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            transform: translateX(100%);
            transition: transform 0.3s ease;
            z-index: 1001;
        }
        
        .success-toast.show {
            transform: translateX(0);
        }
        
        /* Pulse Animation for Featured Cards */
        @keyframes pulseGlow {
            0% {
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            }
            50% {
                box-shadow: 0 10px 30px rgba(74, 108, 247, 0.3);
            }
            100% {
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            }
        }
        
        /* Trust Indicators Animation */
        .trust-logo.animate-in {
            animation: slideInUp 0.6s ease forwards;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}

// Initialize additional styles when DOM is loaded
document.addEventListener('DOMContentLoaded', injectAdditionalStyles);

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initTestimonials,
        initRatingSystem,
        startStatisticsCounting,
        handleCTAClick
    };
}