// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    // Handle navigation button clicks
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetView = this.getAttribute('data-view');

            // Remove active class from all buttons and sections
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            // Add active class to clicked button and corresponding section
            this.classList.add('active');
            document.getElementById(targetView).classList.add('active');

            // Smooth scroll to top of content
            document.querySelector('main').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Add hover effects to argument cards
    const argumentCards = document.querySelectorAll('.argument-card');
    argumentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });

    // Add animation to stats when they come into view
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease';
            }
        });
    }, observerOptions);

    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => observer.observe(card));

    // Add click animation to nav buttons
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });

    // Console message for developers
    console.log('%c⚛️ Nuclear Energy Website', 'color: #3498db; font-size: 20px; font-weight: bold;');
    console.log('%cExploring both sides of the nuclear debate', 'color: #7f8c8d; font-size: 14px;');
    console.log('%cData sources: IAEA, IEA, and peer-reviewed research', 'color: #27ae60; font-size: 12px;');
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const navButtons = Array.from(document.querySelectorAll('.nav-btn'));
    const activeButton = document.querySelector('.nav-btn.active');
    const currentIndex = navButtons.indexOf(activeButton);

    if (e.key === 'ArrowRight' && currentIndex < navButtons.length - 1) {
        navButtons[currentIndex + 1].click();
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        navButtons[currentIndex - 1].click();
    }
});

// Add smooth scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
