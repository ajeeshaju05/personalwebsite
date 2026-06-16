document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       PAGE LOADER
       ========================================================================== */
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        setTimeout(() => {
            loader.classList.add('fade-out');
        }, 500); // Small timeout to ensure visual smoothness
    });

    /* ==========================================================================
       STICKY HEADER & BACK TO TOP BUTTON
       ========================================================================== */
    const header = document.querySelector('.header');
    const backToTop = document.querySelector('.back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.style.opacity = '1';
                backToTop.style.pointerEvents = 'auto';
            } else {
                backToTop.style.opacity = '0';
                backToTop.style.pointerEvents = 'none';
            }
        }
    });

    /* ==========================================================================
       MOBILE MENU TOGGLE
       ========================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================================================
       TYPING ANIMATION
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    const titles = ["Data Scientist", "Data Analyst", "AI & Data Science Student"];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;

    function typeEffect() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            // Delete character
            typingText.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50; // Deletes faster
        } else {
            // Type character
            typingText.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 150; // Regular typing speed
        }

        // Handle typing state transitions
        if (!isDeleting && charIndex === currentTitle.length) {
            // Finished typing, pause before deleting
            isDeleting = true;
            typeDelay = 2000; 
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting, move to next title
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typeDelay = 500; // Pause before typing next title
        }

        setTimeout(typeEffect, typeDelay);
    }

    if (typingText) {
        // Start typing effect
        setTimeout(typeEffect, 1000);
    }

    /* ==========================================================================
       CANVAS INTERACTIVE PARTICLES
       ========================================================================== */
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;

    if (canvas && ctx) {
        let particlesArray = [];
        let numberOfParticles = 70;

        // Force proper dimensions
        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        }
        
        window.addEventListener('resize', () => {
            resizeCanvas();
            initParticles();
        });
        resizeCanvas();

        // Mouse coordinates for interaction
        const mouse = {
            x: null,
            y: null,
            radius: 120
        };

        window.addEventListener('mousemove', (event) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        });

        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Particle Class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
                this.color = 'rgba(6, 182, 212, 0.45)'; // Semi-transparent cyan
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Bounce off edges
                if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
                if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;

                // Mouse interaction (move away slightly)
                if (mouse.x !== null && mouse.y !== null) {
                    let dx = this.x - mouse.x;
                    let dy = this.y - mouse.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        let forceDirectionX = dx / distance;
                        let forceDirectionY = dy / distance;
                        let maxForce = (mouse.radius - distance) / mouse.radius;
                        let force = maxForce * 0.8;
                        this.x += forceDirectionX * force;
                        this.y += forceDirectionY * force;
                    }
                }
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Initialize particles
        function initParticles() {
            particlesArray = [];
            // Dynamically scale particles count with screen width
            numberOfParticles = Math.floor((canvas.width * canvas.height) / 18000);
            numberOfParticles = Math.min(Math.max(numberOfParticles, 30), 100);

            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        // Connect particles with lines
        function connectParticles() {
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let dx = particlesArray[a].x - particlesArray[b].x;
                    let dy = particlesArray[a].y - particlesArray[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 110) {
                        opacityValue = 1 - (distance / 110);
                        ctx.strokeStyle = `rgba(59, 130, 246, ${opacityValue * 0.15})`; // Soft blue connection
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        // Loop animation
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        }

        initParticles();
        animateParticles();
    }

    /* ==========================================================================
       SCROLL REVEAL & SKILLS PROGRESS ANIMATION
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it is a skill card, trigger progress bar animations inside it
                if (entry.target.classList.contains('skill-category-card')) {
                    animateProgressBars(entry.target);
                }
                
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Function to animate progress bars inside a card
    function animateProgressBars(card) {
        const progressBars = card.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
    }

    /* ==========================================================================
       ACTIVE LINK ON SCROLL
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    const navObserverOptions = {
        threshold: 0.25,
        rootMargin: '0px 0px -25% 0px'
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active-link');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active-link');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => {
        navObserver.observe(section);
    });

    /* ==========================================================================
       CONTACT FORM SUBMIT (WhatsApp Deep Link Integration)
       ========================================================================== */
    // Replace with your phone number including country code (no '+' or spaces)
    // Example: "919000000000" for India (+91)
    const WHATSAPP_PHONE = "918921983428"; 

    // Dynamically update HTML links with the configured phone number
    const whatsappDirectLink = document.getElementById('whatsapp-direct-link');
    const whatsappSocialBtn = document.getElementById('whatsapp-social-btn');
    if (whatsappDirectLink) whatsappDirectLink.href = `https://wa.me/${WHATSAPP_PHONE}`;
    if (whatsappSocialBtn) whatsappSocialBtn.href = `https://wa.me/${WHATSAPP_PHONE}`;

    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');
    const resetFormBtn = document.getElementById('reset-form-btn');

    if (contactForm && formSuccess && submitBtn) {
        
        const showSuccessState = () => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            
            // Transition form view to success view
            contactForm.style.opacity = '0';
            setTimeout(() => {
                contactForm.style.display = 'none';
                formSuccess.classList.add('active');
            }, 400);
        };

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate form
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                alert('Please fill out all fields.');
                return;
            }

            // Trigger loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Construct WhatsApp message text
            const text = `Hello Ajeesh, my name is ${name}.\n` +
                         `Email: ${email}\n\n` +
                         `Message:\n${message}`;

            const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;

            // Simulate slight delay for sending UI feedback, then open WhatsApp link in new tab
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                showSuccessState();
            }, 1200);
        });

        // Reset form button handler
        if (resetFormBtn) {
            resetFormBtn.addEventListener('click', () => {
                contactForm.reset();
                
                // Transition back from success to form view
                formSuccess.classList.remove('active');
                
                setTimeout(() => {
                    contactForm.style.display = 'flex';
                    setTimeout(() => {
                        contactForm.style.opacity = '1';
                    }, 50);
                }, 400);
            });
        }
    }
});
