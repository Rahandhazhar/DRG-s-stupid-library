// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe all book cards
document.querySelectorAll('.book-card').forEach(card => {
    observer.observe(card);
});

// Observe stat cards
document.querySelectorAll('.stat-card').forEach(card => {
    observer.observe(card);
});

// Counter animation for stats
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

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const originalText = statNumber.textContent;
            
            if (originalText.includes('%')) {
                animateCounter(statNumber, 100);
                setTimeout(() => {
                    statNumber.textContent = '100%';
                }, 2000);
            } else if (originalText.includes('+')) {
                // Handle "50+" case
                const baseNumber = parseInt(originalText.replace('+', ''));
                let start = 0;
                const duration = 2000;
                const increment = baseNumber / (duration / 16);
                
                function updatePlusCounter() {
                    start += increment;
                    if (start < baseNumber) {
                        statNumber.textContent = Math.floor(start);
                        requestAnimationFrame(updatePlusCounter);
                    } else {
                        statNumber.textContent = baseNumber + '+';
                    }
                }
                
                updatePlusCounter();
            } else {
                const targetValue = parseFloat(originalText);
                if (targetValue > 10) {
                    animateCounter(statNumber, targetValue);
                } else {
                    // For decimal numbers like 9.26
                    let start = 0;
                    const duration = 2000;
                    const increment = targetValue / (duration / 16);
                    
                    function updateDecimalCounter() {
                        start += increment;
                        if (start < targetValue) {
                            statNumber.textContent = start.toFixed(2);
                            requestAnimationFrame(updateDecimalCounter);
                        } else {
                            statNumber.textContent = targetValue.toFixed(2);
                        }
                    }
                    
                    updateDecimalCounter();
                }
            }
            
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});

// Book card hover effects
document.querySelectorAll('.book-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Dynamic rating stars based on rating
document.querySelectorAll('.book-card').forEach(card => {
    const rating = parseFloat(card.dataset.rating);
    const stars = card.querySelectorAll('.stars i');
    const fullStars = Math.floor(rating / 2);
    const hasHalfStar = (rating / 2) % 1 >= 0.5;
    
    stars.forEach((star, index) => {
        if (index < fullStars) {
            star.className = 'fas fa-star';
        } else if (index === fullStars && hasHalfStar) {
            star.className = 'fas fa-star-half-alt';
        } else {
            star.className = 'far fa-star';
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate hero elements
    setTimeout(() => {
        document.querySelector('.hero-title').style.animation = 'slideInLeft 1s ease-out';
    }, 100);
    
    setTimeout(() => {
        document.querySelector('.hero-subtitle').style.animation = 'typewriter 3s steps(15) both';
    }, 500);
    
    setTimeout(() => {
        document.querySelector('.hero-description').style.animation = 'fadeInUp 1s ease-out both';
    }, 1000);
    
    setTimeout(() => {
        document.querySelector('.hero-buttons').style.animation = 'fadeInUp 1s ease-out both';
    }, 1500);
    
    // Add image loading effects
    document.querySelectorAll('.book-image').forEach((img, index) => {
        img.addEventListener('load', () => {
            img.style.opacity = '0';
            img.style.transform = 'scale(0.8)';
            setTimeout(() => {
                img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                img.style.opacity = '1';
                img.style.transform = 'scale(1)';
            }, index * 100);
        });
    });
});

// Add click effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add image hover effects for book covers
document.querySelectorAll('.book-front').forEach(bookFront => {
    const img = bookFront.querySelector('.book-image');
    const overlay = bookFront.querySelector('.book-overlay');
    
    bookFront.addEventListener('mouseenter', () => {
        img.style.filter = 'brightness(0.7)';
    });
    
    bookFront.addEventListener('mouseleave', () => {
        img.style.filter = 'brightness(1)';
    });
});

// Add ripple effect CSS
const style = document.createElement('style');
style.textContent = `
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
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s infinite';
        
        // Make all book images spin
        document.querySelectorAll('.book-image').forEach(img => {
            img.style.animation = 'spin 1s ease-in-out';
        });
        
        setTimeout(() => {
            document.body.style.animation = '';
            document.querySelectorAll('.book-image').forEach(img => {
                img.style.animation = '';
            });
            alert('🎉 Easter egg found! You\'ve read 50+ amazing books! 📚✨');
        }, 2000);
        konamiCode = [];
    }
});

// Add rainbow animation for easter egg
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.1); }
        100% { transform: rotate(360deg) scale(1); }
    }
`;
document.head.appendChild(rainbowStyle);