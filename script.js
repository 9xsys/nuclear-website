// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    // Handle navigation button clicks with enhanced effects
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetView = this.getAttribute('data-view');

            // Remove active class from all buttons and sections
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            // Add active class to clicked button and corresponding section
            this.classList.add('active');
            const targetSection = document.getElementById(targetView);
            targetSection.classList.add('active');

            // Smooth scroll to top of content
            document.querySelector('main').scrollIntoView({ behavior: 'smooth' });

            // Create ripple effect
            createRipple(this, event);
        });
    });

    // Create ripple effect on click
    function createRipple(element, event) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(0, 255, 136, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        element.style.position = 'relative';
        element.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }

    // Add ripple animation to CSS dynamically
    if (!document.querySelector('#ripple-animation')) {
        const style = document.createElement('style');
        style.id = 'ripple-animation';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Enhanced hover effects for argument cards
    const argumentCards = document.querySelectorAll('.argument-card');
    argumentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // Add parallax effect on mouse move
    document.addEventListener('mousemove', function(e) {
        const cards = document.querySelectorAll('.stat-card, .argument-card');
        const x = (window.innerWidth / 2 - e.pageX) / 100;
        const y = (window.innerHeight / 2 - e.pageY) / 100;

        cards.forEach(card => {
            if (card.matches(':hover')) {
                card.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${y}deg) scale(1.05)`;
            }
        });
    });

    // Reset transform when mouse leaves cards
    document.querySelectorAll('.stat-card, .argument-card').forEach(card => {
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // Add animation to stats when they come into view
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards
    const allCards = document.querySelectorAll('.stat-card, .argument-card, .compare-box, .info-box');
    allCards.forEach((card, index) => {
        card.style.transform = 'translateY(30px)';
        setTimeout(() => observer.observe(card), index * 50);
    });

    // Add glowing cursor trail effect
    let trail = [];
    const trailLength = 20;

    document.addEventListener('mousemove', function(e) {
        // Create trail dot
        const dot = document.createElement('div');
        dot.className = 'cursor-trail';
        dot.style.left = e.pageX + 'px';
        dot.style.top = e.pageY + 'px';
        document.body.appendChild(dot);

        trail.push(dot);

        if (trail.length > trailLength) {
            const oldDot = trail.shift();
            oldDot.remove();
        }

        // Remove after animation
        setTimeout(() => {
            dot.remove();
            trail = trail.filter(d => d !== dot);
        }, 500);
    });

    // Add cursor trail CSS
    if (!document.querySelector('#cursor-trail-style')) {
        const style = document.createElement('style');
        style.id = 'cursor-trail-style';
        style.textContent = `
            .cursor-trail {
                position: absolute;
                width: 8px;
                height: 8px;
                background: radial-gradient(circle, rgba(0, 255, 136, 0.8), rgba(57, 255, 20, 0.3));
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                animation: trailFade 0.5s ease-out forwards;
                box-shadow: 0 0 10px rgba(0, 255, 136, 0.8);
            }
            @keyframes trailFade {
                to {
                    transform: scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Add floating particles effect
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 5000);
    }

    // Create particles periodically
    setInterval(createParticle, 300);

    // Add particle CSS
    if (!document.querySelector('#particle-style')) {
        const style = document.createElement('style');
        style.id = 'particle-style';
        style.textContent = `
            .floating-particle {
                position: fixed;
                bottom: -10px;
                width: 3px;
                height: 3px;
                background: var(--primary-green);
                border-radius: 50%;
                pointer-events: none;
                z-index: 0;
                animation: floatUp 5s ease-in infinite;
                box-shadow: 0 0 10px var(--primary-green);
                opacity: 0.6;
            }
            @keyframes floatUp {
                0% {
                    transform: translateY(0) translateX(0);
                    opacity: 0;
                }
                10% {
                    opacity: 0.6;
                }
                90% {
                    opacity: 0.6;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Enhanced console messages
    const consoleStyles = {
        title: 'background: linear-gradient(135deg, #00ff88, #39ff14); color: #0a0e0d; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 5px;',
        subtitle: 'color: #00ff88; font-size: 16px; font-weight: 600;',
        info: 'color: #e0ffe0; font-size: 14px;'
    };

    console.log('%c⚛️ NUCLEAR ENERGY DEBATE', consoleStyles.title);
    console.log('%c✨ Exploring both sides with style', consoleStyles.subtitle);
    console.log('%c📊 Data sources: IAEA, IEA, peer-reviewed research', consoleStyles.info);
    console.log('%c🎨 Design: Neon Green Theme with Advanced Animations', consoleStyles.info);

    // Add stat counter animation
    const statNumbers = document.querySelectorAll('.stat-card h3');
    statNumbers.forEach(stat => {
        const text = stat.textContent;
        const hasNumber = text.match(/\d+/);
        if (hasNumber) {
            const targetNumber = parseInt(hasNumber[0]);
            animateCounter(stat, targetNumber, text);
        }
    });

    function animateCounter(element, target, fullText) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    let current = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            element.textContent = fullText;
                            clearInterval(timer);
                        } else {
                            const prefix = fullText.match(/\d/) ? fullText.slice(0, fullText.indexOf(Math.floor(current).toString())) : '';
                            const suffix = fullText.slice(fullText.indexOf(hasNumber[0]) + hasNumber[0].length);
                            element.textContent = prefix + Math.floor(current) + suffix;
                        }
                    }, 30);
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(element);
    }
});

// Keyboard navigation with visual feedback
document.addEventListener('keydown', function(e) {
    const navButtons = Array.from(document.querySelectorAll('.nav-btn'));
    const activeButton = document.querySelector('.nav-btn.active');
    const currentIndex = navButtons.indexOf(activeButton);

    if (e.key === 'ArrowRight' && currentIndex < navButtons.length - 1) {
        navButtons[currentIndex + 1].click();
        showKeyboardHint('→');
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        navButtons[currentIndex - 1].click();
        showKeyboardHint('←');
    }
});

function showKeyboardHint(arrow) {
    const hint = document.createElement('div');
    hint.textContent = arrow;
    hint.style.cssText = `
        position: fixed;
        top: 50%;
        ${arrow === '→' ? 'right: 20px' : 'left: 20px'};
        font-size: 3rem;
        color: var(--primary-green);
        animation: keyHint 0.5s ease-out;
        z-index: 9999;
        pointer-events: none;
        text-shadow: 0 0 20px var(--primary-green);
    `;

    if (!document.querySelector('#key-hint-style')) {
        const style = document.createElement('style');
        style.id = 'key-hint-style';
        style.textContent = `
            @keyframes keyHint {
                0% {
                    transform: scale(0) translateY(-50%);
                    opacity: 0;
                }
                50% {
                    opacity: 1;
                }
                100% {
                    transform: scale(2) translateY(-50%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(hint);
    setTimeout(() => hint.remove(), 500);
}

// Add smooth scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Add scroll progress indicator
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary-green), var(--neon-green));
    z-index: 10000;
    transition: width 0.1s ease;
    box-shadow: 0 0 10px var(--primary-green);
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
});
