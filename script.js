// Ultra Smooth Premium Animation Engine

class AnimationEngine {
    constructor() {
        this.mouse = { x: 0, y: 0 };
        this.smoothMouse = { x: 0, y: 0 };
        this.scrollY = 0;
        this.smoothScrollY = 0;
        this.isTouch = window.matchMedia('(pointer: coarse)').matches;
        
        this.init();
    }

    init() {
        this.setupCustomCursor();
        this.setupMagneticElements();
        this.setupParallax();
        this.setupTextScramble();
        this.setupSmoothScroll();
        this.setupTiltCards();
        this.setupRevealAnimations();
        this.setupPageTransitions();
        this.setupParticleInteraction();
        
        // Start animation loop
        this.animate();
    }

    // Custom Cursor with Smooth Following
    setupCustomCursor() {
        if (this.isTouch) return;

        const dot = document.querySelector('.cursor-dot');
        const outline = document.querySelector('.cursor-outline');
        const trail = document.querySelector('.cursor-trail');

        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        // Hover states for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, [data-magnetic], .tilt-card, .skill-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
        });
    }

    // Magnetic Button Effect
    setupMagneticElements() {
        if (this.isTouch) return;

        const magneticElements = document.querySelectorAll('[data-magnetic]');
        
        magneticElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
                
                // Move icon opposite for depth
                const icon = el.querySelector('.btn-icon');
                if (icon) {
                    icon.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
                }
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translate(0, 0)';
                const icon = el.querySelector('.btn-icon');
                if (icon) icon.style.transform = 'translate(0, 0)';
            });
        });
    }

    // Smooth Momentum Scrolling
    setupSmoothScroll() {
        let lastScroll = 0;
        let scrollVelocity = 0;
        
        window.addEventListener('scroll', () => {
            scrollVelocity = window.scrollY - lastScroll;
            lastScroll = window.scrollY;
            
            // Add scroll-based tilt to sections
            document.querySelectorAll('.section-reveal').forEach(section => {
                const rect = section.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    const centerOffset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
                    section.style.transform = `perspective(1000px) rotateX(${centerOffset * 2}deg)`;
                }
            });
        }, { passive: true });
    }

    // Parallax Effect with Smooth Interpolation
    setupParallax() {
        this.parallaxElements = document.querySelectorAll('[data-parallax]');
    }

    // Text Scramble Effect
    setupTextScramble() {
        const elements = document.querySelectorAll('.scramble-text');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.scrambleText(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        elements.forEach(el => observer.observe(el));
    }

    scrambleText(element) {
        const finalText = element.getAttribute('data-text');
        const chars = '!<>-_\\/[]{}—=+*^?#________';
        let iteration = 0;
        
        const interval = setInterval(() => {
            element.innerText = finalText
                .split('')
                .map((char, index) => {
                    if (index < iteration) return finalText[index];
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');
            
            if (iteration >= finalText.length) clearInterval(interval);
            iteration += 1/3;
        }, 30);
    }

    // 3D Tilt Cards with Smooth Physics
    setupTiltCards() {
        if (this.isTouch) return;

        const cards = document.querySelectorAll('[data-tilt]');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `
                    perspective(1000px) 
                    rotateX(${rotateX}deg) 
                    rotateY(${rotateY}deg) 
                    scale3d(1.02, 1.02, 1.02)
                `;
                
                // Dynamic shadow based on tilt
                card.style.boxShadow = `
                    ${-rotateY}px ${rotateX}px 30px rgba(6, 182, 212, 0.3),
                    0 20px 40px rgba(0,0,0,0.3)
                `;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
                card.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            });
        });
    }

    // Advanced Reveal Animations
    setupRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal');
        const clipReveals = document.querySelectorAll('.clip-reveal');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger delay based on element order
                    setTimeout(() => {
                        entry.target.classList.add('active');
                        
                        if (entry.target.classList.contains('clip-reveal')) {
                            entry.target.classList.add('revealed');
                        }
                        
                        // Animate skill bars
                        const skillBars = entry.target.querySelectorAll('.skill-bar');
                        skillBars.forEach((bar, i) => {
                            setTimeout(() => {
                                bar.style.width = bar.getAttribute('data-width') + '%';
                            }, i * 100);
                        });
                        
                        // Counter animation with easing
                        const counters = entry.target.querySelectorAll('.counter');
                        counters.forEach(counter => {
                            this.animateCounter(counter);
                        });
                        
                    }, index * 100);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => observer.observe(el));
        clipReveals.forEach(el => observer.observe(el));
    }

    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();
        
        const update = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * target);
            
            counter.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        };
        
        requestAnimationFrame(update);
    }

    // Page Load Transition
    setupPageTransitions() {
        const transition = document.querySelector('.page-transition');
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                transition.classList.add('loaded');
            }, 100);
        });

        // Link click transitions
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    transition.classList.remove('loaded');
                    
                    setTimeout(() => {
                        target.scrollIntoView({ behavior: 'smooth' });
                        setTimeout(() => transition.classList.add('loaded'), 500);
                    }, 300);
                }
            });
        });
    }

    // Particle Mouse Interaction
    setupParticleInteraction() {
        const canvas = document.getElementById('particles-canvas');
        if (!canvas || this.isTouch) return;
        
        let mouseInfluence = { x: 0, y: 0 };
        
        document.addEventListener('mousemove', (e) => {
            mouseInfluence.x = e.clientX;
            mouseInfluence.y = e.clientY;
        });

        // Enhance existing particle system
        const originalInit = window.initParticles;
        if (originalInit) {
            window.initParticles = function() {
                originalInit();
                // Add mouse interaction to particles
                if (window.particles) {
                    window.particles.forEach(p => {
                        p.originalX = p.x;
                        p.originalY = p.y;
                    });
                }
            };
        }
    }

    // Main Animation Loop
    animate() {
        // Smooth cursor following
        if (!this.isTouch) {
            this.smoothMouse.x += (this.mouse.x - this.smoothMouse.x) * 0.15;
            this.smoothMouse.y += (this.mouse.y - this.smoothMouse.y) * 0.15;
            
            const dot = document.querySelector('.cursor-dot');
            const outline = document.querySelector('.cursor-outline');
            const trail = document.querySelector('.cursor-trail');
            
            if (dot) {
                dot.style.left = this.mouse.x + 'px';
                dot.style.top = this.mouse.y + 'px';
            }
            if (outline) {
                outline.style.left = this.smoothMouse.x + 'px';
                outline.style.top = this.smoothMouse.y + 'px';
            }
            if (trail) {
                trail.style.left = this.smoothMouse.x + 'px';
                trail.style.top = this.smoothMouse.y + 'px';
            }
        }

        // Parallax update
        if (this.parallaxElements) {
            this.parallaxElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                const speed = parseFloat(el.dataset.parallax) || 0.1;
                const yPos = (window.innerHeight - rect.top) * speed;
                el.style.transform = `translateY(${yPos}px)`;
            });
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize Engine when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new AnimationEngine();
    
    // Re-initialize Lucide icons after dynamic content
    if (window.lucide) {
        lucide.createIcons();
    }
});

// Preserve existing functionality while enhancing
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle (preserve existing)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Typing effect (preserve existing)
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const texts = [
            "Software Developer",
            "Full Stack Engineer", 
            "UI/UX Enthusiast",
            "Problem Solver",
            "NIT Rourkela Student"
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }
        type();
    }

    // Contact form handling (preserve existing)
    // Ultra Smooth Premium Animation Engine

class AnimationEngine {
    constructor() {
        this.mouse = { x: 0, y: 0 };
        this.smoothMouse = { x: 0, y: 0 };
        this.scrollY = 0;
        this.smoothScrollY = 0;
        this.isTouch = window.matchMedia('(pointer: coarse)').matches;
        
        this.init();
    }

    init() {
        this.setupCustomCursor();
        this.setupMagneticElements();
        this.setupParallax();
        this.setupTextScramble();
        this.setupSmoothScroll();
        this.setupTiltCards();
        this.setupRevealAnimations();
        this.setupPageTransitions();
        this.setupParticleInteraction();
        
        // Start animation loop
        this.animate();
    }

    // Custom Cursor with Smooth Following
    setupCustomCursor() {
        if (this.isTouch) return;

        const dot = document.querySelector('.cursor-dot');
        const outline = document.querySelector('.cursor-outline');
        const trail = document.querySelector('.cursor-trail');

        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        // Hover states for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, [data-magnetic], .tilt-card, .skill-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
        });
    }

    // Magnetic Button Effect
    setupMagneticElements() {
        if (this.isTouch) return;

        const magneticElements = document.querySelectorAll('[data-magnetic]');
        
        magneticElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
                
                // Move icon opposite for depth
                const icon = el.querySelector('.btn-icon');
                if (icon) {
                    icon.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
                }
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translate(0, 0)';
                const icon = el.querySelector('.btn-icon');
                if (icon) icon.style.transform = 'translate(0, 0)';
            });
        });
    }

    // Smooth Momentum Scrolling
    setupSmoothScroll() {
        let lastScroll = 0;
        let scrollVelocity = 0;
        
        window.addEventListener('scroll', () => {
            scrollVelocity = window.scrollY - lastScroll;
            lastScroll = window.scrollY;
            
            // Add scroll-based tilt to sections
            document.querySelectorAll('.section-reveal').forEach(section => {
                const rect = section.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    const centerOffset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
                    section.style.transform = `perspective(1000px) rotateX(${centerOffset * 2}deg)`;
                }
            });
        }, { passive: true });
    }

    // Parallax Effect with Smooth Interpolation
    setupParallax() {
        this.parallaxElements = document.querySelectorAll('[data-parallax]');
    }

    // Text Scramble Effect
    setupTextScramble() {
        const elements = document.querySelectorAll('.scramble-text');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.scrambleText(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        elements.forEach(el => observer.observe(el));
    }

    scrambleText(element) {
        const finalText = element.getAttribute('data-text');
        const chars = '!<>-_\\/[]{}—=+*^?#________';
        let iteration = 0;
        
        const interval = setInterval(() => {
            element.innerText = finalText
                .split('')
                .map((char, index) => {
                    if (index < iteration) return finalText[index];
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');
            
            if (iteration >= finalText.length) clearInterval(interval);
            iteration += 1/3;
        }, 30);
    }

    // 3D Tilt Cards with Smooth Physics
    setupTiltCards() {
        if (this.isTouch) return;

        const cards = document.querySelectorAll('[data-tilt]');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `
                    perspective(1000px) 
                    rotateX(${rotateX}deg) 
                    rotateY(${rotateY}deg) 
                    scale3d(1.02, 1.02, 1.02)
                `;
                
                // Dynamic shadow based on tilt
                card.style.boxShadow = `
                    ${-rotateY}px ${rotateX}px 30px rgba(6, 182, 212, 0.3),
                    0 20px 40px rgba(0,0,0,0.3)
                `;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
                card.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            });
        });
    }

    // Advanced Reveal Animations
    setupRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal');
        const clipReveals = document.querySelectorAll('.clip-reveal');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger delay based on element order
                    setTimeout(() => {
                        entry.target.classList.add('active');
                        
                        if (entry.target.classList.contains('clip-reveal')) {
                            entry.target.classList.add('revealed');
                        }
                        
                        // Animate skill bars
                        const skillBars = entry.target.querySelectorAll('.skill-bar');
                        skillBars.forEach((bar, i) => {
                            setTimeout(() => {
                                bar.style.width = bar.getAttribute('data-width') + '%';
                            }, i * 100);
                        });
                        
                        // Counter animation with easing
                        const counters = entry.target.querySelectorAll('.counter');
                        counters.forEach(counter => {
                            this.animateCounter(counter);
                        });
                        
                    }, index * 100);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => observer.observe(el));
        clipReveals.forEach(el => observer.observe(el));
    }

    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();
        
        const update = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * target);
            
            counter.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        };
        
        requestAnimationFrame(update);
    }

    // Page Load Transition
    setupPageTransitions() {
        const transition = document.querySelector('.page-transition');
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                transition.classList.add('loaded');
            }, 100);
        });

        // Link click transitions
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    transition.classList.remove('loaded');
                    
                    setTimeout(() => {
                        target.scrollIntoView({ behavior: 'smooth' });
                        setTimeout(() => transition.classList.add('loaded'), 500);
                    }, 300);
                }
            });
        });
    }

    // Particle Mouse Interaction
    setupParticleInteraction() {
        const canvas = document.getElementById('particles-canvas');
        if (!canvas || this.isTouch) return;
        
        let mouseInfluence = { x: 0, y: 0 };
        
        document.addEventListener('mousemove', (e) => {
            mouseInfluence.x = e.clientX;
            mouseInfluence.y = e.clientY;
        });

        // Enhance existing particle system
        const originalInit = window.initParticles;
        if (originalInit) {
            window.initParticles = function() {
                originalInit();
                // Add mouse interaction to particles
                if (window.particles) {
                    window.particles.forEach(p => {
                        p.originalX = p.x;
                        p.originalY = p.y;
                    });
                }
            };
        }
    }

    // Main Animation Loop
    animate() {
        // Smooth cursor following
        if (!this.isTouch) {
            this.smoothMouse.x += (this.mouse.x - this.smoothMouse.x) * 0.15;
            this.smoothMouse.y += (this.mouse.y - this.smoothMouse.y) * 0.15;
            
            const dot = document.querySelector('.cursor-dot');
            const outline = document.querySelector('.cursor-outline');
            const trail = document.querySelector('.cursor-trail');
            
            if (dot) {
                dot.style.left = this.mouse.x + 'px';
                dot.style.top = this.mouse.y + 'px';
            }
            if (outline) {
                outline.style.left = this.smoothMouse.x + 'px';
                outline.style.top = this.smoothMouse.y + 'px';
            }
            if (trail) {
                trail.style.left = this.smoothMouse.x + 'px';
                trail.style.top = this.smoothMouse.y + 'px';
            }
        }

        // Parallax update
        if (this.parallaxElements) {
            this.parallaxElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                const speed = parseFloat(el.dataset.parallax) || 0.1;
                const yPos = (window.innerHeight - rect.top) * speed;
                el.style.transform = `translateY(${yPos}px)`;
            });
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize Engine when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new AnimationEngine();
    
    // Re-initialize Lucide icons after dynamic content
    if (window.lucide) {
        lucide.createIcons();
    }
});

// Preserve existing functionality while enhancing
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle (preserve existing)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Typing effect (preserve existing)
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const texts = [
            "Software Developer",
            "Full Stack Engineer", 
            "UI/UX Enthusiast",
            "Problem Solver",
            "NIT Rourkela Student"
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }
        type();
    }

    // Contact form handling (preserve existing)
   const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = contactForm.querySelector('button');
        const originalHTML = btn.innerHTML;

        btn.innerHTML = "Sending...";
        btn.disabled = true;

        const formData = new FormData(contactForm);

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            btn.innerHTML = "Message Sent!";
            btn.classList.add('bg-green-500');
            contactForm.reset();
        } else {
            btn.innerHTML = "Error!";
            btn.classList.add('bg-red-500');
        }

        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.disabled = false;
            btn.classList.remove('bg-green-500', 'bg-red-500');
        }, 3000);
    });
}
    // Navbar scroll effect (preserve existing)
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('py-2');
                navbar.classList.remove('py-4');
            } else {
                navbar.classList.add('py-4');
                navbar.classList.remove('py-2');
            }
        }, { passive: true });
    }
});

    // Navbar scroll effect (preserve existing)
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('py-2');
                navbar.classList.remove('py-4');
            } else {
                navbar.classList.add('py-4');
                navbar.classList.remove('py-2');
            }
        }, { passive: true });
    }
});