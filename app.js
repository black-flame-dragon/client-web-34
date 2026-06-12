document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. Navbar Scroll Transition
    // ---------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run initially in case page loaded scrolled down

    // ---------------------------------------------------------
    // 2. Active Section Link Indicator on Scroll
    // ---------------------------------------------------------
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');

    const updateActiveNavLink = () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', updateActiveNavLink);

    // ---------------------------------------------------------
    // 3. Mobile Navigation Drawer Toggle
    // ---------------------------------------------------------
    const menuToggle = document.getElementById('menuToggle');
    const closeDrawer = document.getElementById('closeDrawer');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerLinks = document.querySelectorAll('.drawer-item');

    const toggleDrawer = () => {
        mobileDrawer.classList.toggle('active');
        document.body.style.overflow = mobileDrawer.classList.contains('active') ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', toggleDrawer);
    closeDrawer.addEventListener('click', toggleDrawer);

    // Close drawer when clicking a menu link
    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ---------------------------------------------------------
    // 4. Reveal Elements on Scroll (Intersection Observer)
    // ---------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---------------------------------------------------------
    // 5. Stat Counter Animation
    // ---------------------------------------------------------
    const statNumbers = document.querySelectorAll('.stat-number');
    const statObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endValue = parseInt(target.getAttribute('data-target'), 10);
                animateCounter(target, endValue);
                observer.unobserve(target);
            }
        });
    }, {
        threshold: 0.5
    });

    const animateCounter = (element, end) => {
        let start = 0;
        const duration = 1500; // 1.5s
        const startTime = performance.now();

        const update = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            // Ease out quad formula
            const easeProgress = progress * (2 - progress);
            const currentValue = Math.floor(easeProgress * end);
            
            element.textContent = currentValue + (element.getAttribute('data-target') === '99' ? '%' : '');
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = end + (element.getAttribute('data-target') === '99' ? '%' : '');
            }
        };

        requestAnimationFrame(update);
    };

    statNumbers.forEach(num => statObserver.observe(num));

    // ---------------------------------------------------------
    // 6. Interactive Card Mouse Glow Effect
    // ---------------------------------------------------------
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });

    // ---------------------------------------------------------
    // 7. Mock Contact Form Submission Feedback
    // ---------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';
            
            setTimeout(() => {
                // Success feedback
                submitBtn.style.background = '#27c93f';
                submitBtn.style.color = '#fff';
                submitBtn.innerHTML = 'Message Sent ✓';
                contactForm.reset();
                
                // Restore state after 3 seconds
                setTimeout(() => {
                    submitBtn.style.background = '';
                    submitBtn.style.color = '';
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
});
