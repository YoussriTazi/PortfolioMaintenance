// JavaScript for Enhanced Interactions and Form Handling

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive elements
    initParticleAnimation();
    initFormHandling();
    initScrollAnimations();
    initGlitchEffects();
    
    console.log('🚀 Maintenance page loaded successfully');
});

/**
 * Enhanced particle animation system
 */
function initParticleAnimation() {
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach((particle, index) => {
        // Add random delays and durations for more organic movement
        const baseDelay = index * 0.5;
        const randomDelay = Math.random() * 2;
        const randomDuration = 6 + Math.random() * 4;
        
        particle.style.animationDelay = `${baseDelay + randomDelay}s`;
        particle.style.animationDuration = `${randomDuration}s`;
        
        // Add subtle random positioning variations
        const currentTop = parseFloat(particle.style.top);
        const currentLeft = parseFloat(particle.style.left);
        const topVariation = (Math.random() - 0.5) * 10;
        const leftVariation = (Math.random() - 0.5) * 10;
        
        particle.style.top = `${currentTop + topVariation}%`;
        particle.style.left = `${currentLeft + leftVariation}%`;
    });
}

/**
 * Form handling with validation and feedback
 */
function initFormHandling() {
    const form = document.getElementById('emailForm');
    const emailInput = document.getElementById('emailInput');
    const submitBtn = form.querySelector('.submit-btn');
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Real-time validation
    emailInput.addEventListener('input', function() {
        const email = this.value.trim();
        
        if (email === '') {
            resetInputState();
        } else if (emailRegex.test(email)) {
            setInputState('valid');
        } else {
            setInputState('invalid');
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address', 'error');
            setInputState('invalid');
            return;
        }
        
        // Simulate form submission
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        
        // Simulate API call
        setTimeout(() => {
            showMessage('Thanks! You\'ll be notified when we\'re back online.', 'success');
            emailInput.value = '';
            resetInputState();
            
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Notify Me';
        }, 2000);
    });
    
    function setInputState(state) {
        emailInput.classList.remove('valid', 'invalid');
        if (state !== 'normal') {
            emailInput.classList.add(state);
        }
    }
    
    function resetInputState() {
        emailInput.classList.remove('valid', 'invalid');
    }
}

/**
 * Scroll-based animations and effects
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all glass cards
    document.querySelectorAll('.glass-card').forEach(card => {
        observer.observe(card);
    });
}

/**
 * Enhanced glitch effects for interactive elements
 */
function initGlitchEffects() {
    const glitchElements = document.querySelectorAll('.glitch-text');
    
    glitchElements.forEach(element => {
        // Add random glitch intensity
        const intensity = Math.random() * 0.5 + 0.5;
        element.style.setProperty('--glitch-intensity', intensity);
        
        // Trigger intensive glitch on hover
        element.addEventListener('mouseenter', function() {
            this.classList.add('glitch-intense');
            setTimeout(() => {
                this.classList.remove('glitch-intense');
            }, 1000);
        });
    });
}

/**
 * Display user feedback messages
 */
function showMessage(text, type = 'info') {
    // Remove existing messages
    const existingMessage = document.querySelector('.user-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const message = document.createElement('div');
    message.className = `user-message user-message-${type}`;
    message.textContent = text;
    
    // Style the message
    Object.assign(message.style, {
        position: 'fixed',
        top: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        background: type === 'error' ? 'rgba(239, 68, 68, 0.9)' : 'rgba(16, 185, 129, 0.9)',
        color: 'white',
        padding: '1rem 2rem',
        borderRadius: '0.5rem',
        zIndex: '1000',
        fontWeight: '500',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        animation: 'slideDown 0.3s ease-out'
    });
    
    // Add to DOM
    document.body.appendChild(message);
    
    // Remove after delay
    setTimeout(() => {
        message.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => message.remove(), 300);
    }, 4000);
}

/**
 * Add keyboard navigation support
 */
document.addEventListener('keydown', function(e) {
    // Enable keyboard navigation for email link
    if (e.key === 'Enter' && document.activeElement.classList.contains('email-link')) {
        window.location.href = document.activeElement.href;
    }
});

/**
 * Performance optimization: Reduce animations on slow devices
 */
function optimizeForPerformance() {
    // Detect slow devices and reduce animations
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    
    if (connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g')) {
        document.documentElement.style.setProperty('--reduce-motion', '1');
        document.querySelectorAll('.particle').forEach(particle => {
            particle.style.animation = 'none';
        });
    }
}

// Initialize performance optimizations
optimizeForPerformance();

/**
 * Add additional CSS for enhanced states
 */
const additionalStyles = `
    .user-message {
        font-family: var(--font-sans);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
    
    .email-input.valid {
        border-color: var(--emerald-500);
        box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
    }
    
    .email-input.invalid {
        border-color: var(--red-500);
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }
    
    .glitch-intense::before {
        animation: glitch 0.1s infinite;
    }
    
    .glitch-intense::after {
        animation: glitch 0.1s infinite reverse;
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease-out;
    }
    
    @media (prefers-reduced-motion: reduce) {
        .particle {
            animation: none !important;
        }
        
        .glitch-text::before,
        .glitch-text::after {
            animation: none !important;
        }
        
        .logo {
            animation: pulse-slow 3s ease-in-out infinite !important;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);