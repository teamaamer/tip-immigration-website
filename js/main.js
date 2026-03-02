document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                if (entry.target.classList.contains('stat-item')) {
                    animateCounter(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.service-card, .stat-item, .process-step, .testimonial-card, .value-card, .transparency-card, .team-member');
    animatedElements.forEach((el, index) => {
        el.classList.add('stagger-' + ((index % 4) + 1));
        observer.observe(el);
    });
    
    function animateCounter(element) {
        const numberElement = element.querySelector('.stat-number');
        if (!numberElement) return;
        
        const text = numberElement.textContent;
        const hasPlus = text.includes('+');
        const hasDollar = text.includes('$');
        const hasPercent = text.includes('%');
        const numberMatch = text.match(/[\d,\.]+/);
        
        if (!numberMatch) return;
        
        const targetNumber = parseFloat(numberMatch[0].replace(/,/g, ''));
        const duration = 2000;
        const steps = 60;
        const increment = targetNumber / steps;
        let current = 0;
        let step = 0;
        
        const timer = setInterval(() => {
            current += increment;
            step++;
            
            if (step >= steps) {
                current = targetNumber;
                clearInterval(timer);
            }
            
            let displayValue = current;
            if (targetNumber >= 1000) {
                displayValue = current.toFixed(0);
            } else if (targetNumber >= 100) {
                displayValue = current.toFixed(0);
            } else {
                displayValue = current.toFixed(1);
            }
            
            if (hasDollar && targetNumber >= 1000000) {
                displayValue = (current / 1000000).toFixed(1) + 'M';
            } else if (targetNumber >= 1000) {
                displayValue = displayValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            }
            
            let finalText = displayValue;
            if (hasDollar) finalText = '$' + finalText;
            if (hasPlus) finalText += '+';
            if (hasPercent) finalText += '%';
            
            numberElement.textContent = finalText;
        }, duration / steps);
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }
        
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground && currentScroll < 600) {
            heroBackground.style.transform = `translateY(${currentScroll * 0.5}px)`;
            heroBackground.style.opacity = 1 - (currentScroll / 600);
        }
        
        lastScroll = currentScroll;
    });
    
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroContent.style.transition = 'all 0.8s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
    
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach((link, index) => {
        link.style.opacity = '0';
        link.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            link.style.transition = 'all 0.3s ease';
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
        }, 100 + (index * 50));
    });
    
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
