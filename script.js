/* ==========================================================================
   AKSHA PORTFOLIO ENGINE - JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. MOBILE RESPONSIVE NAVIGATION
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Set active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Sticky Header Scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // 2. THEME SWITCHER LOGIC
    // ==========================================================================
    const themeButtons = document.querySelectorAll('.theme-btn');
    
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme');
            
            // Remove current theme classes
            document.body.className = '';
            document.body.classList.add(theme);
            
            // Toggle active button
            themeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Trigger redrawing of particles with new accent colors
            updateParticleColor();
        });
    });

    // ==========================================================================
    // 3. INTERACTIVE MOUSE GLOW & SCROLL PROGRESS
    // ==========================================================================
    const mouseGlow = document.getElementById('mouse-glow');
    const scrollProgress = document.getElementById('scroll-progress');
    
    window.addEventListener('mousemove', (e) => {
        mouseGlow.style.left = `${e.clientX}px`;
        mouseGlow.style.top = `${e.clientY}px`;
    });

    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScroll > 0) {
            const progress = (window.pageYOffset / totalScroll) * 100;
            scrollProgress.style.width = `${progress}%`;
        }
        
        // Active Nav Link highlight on Scroll
        let currentSection = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (pageYOffset >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // 4. ANIMATED TYPING ENGINE
    // ==========================================================================
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = [
        "ECE Engineering Student",
        "Electronics & IoT Developer",
        "Frontend Development Enthusiast",
        "Logic & Circuits Explorer"
    ];
    const typingSpeed = 100;
    const erasingSpeed = 60;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    // Start typing on load
    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    // ==========================================================================
    // 5. VECTOR INTERACTIVE PARTICLE CANVAS
    // ==========================================================================
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    
    let particlesArray = [];
    let particleCount = 70;
    let maxDistance = 120;
    
    // Adjust size dynamically
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Adjust counts depending on viewport width
        if (window.innerWidth < 768) {
            particleCount = 30;
            maxDistance = 80;
        } else {
            particleCount = 75;
            maxDistance = 125;
        }
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle constructor
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce off borders
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
        }

        draw() {
            ctx.fillStyle = getAccentColor();
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Retrieve active theme color variable
    function getAccentColor() {
        return getComputedStyle(document.body).getPropertyValue('--accent-color').trim() || '#6366f1';
    }

    function initParticles() {
        particlesArray = [];
        for (let i = 0; i < particleCount; i++) {
            particlesArray.push(new Particle());
        }
    }
    initParticles();

    function updateParticleColor() {
        // Triggers visual updates if needed; particles pull dynamically
    }

    // Connect node lines
    function connectParticles() {
        const accentColorStr = getAccentColor();
        
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                const dx = particlesArray[a].x - particlesArray[b].x;
                const dy = particlesArray[a].y - particlesArray[b].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    const opacity = 1 - (distance / maxDistance);
                    ctx.strokeStyle = accentColorStr.replace(')', `, ${opacity * 0.15})`).replace('#', 'rgba(');
                    // Conversion check if HEX format
                    if (accentColorStr.startsWith('#')) {
                        const r = parseInt(accentColorStr.slice(1, 3), 16);
                        const g = parseInt(accentColorStr.slice(3, 5), 16);
                        const bVal = parseInt(accentColorStr.slice(5, 7), 16);
                        ctx.strokeStyle = `rgba(${r}, ${g}, ${bVal}, ${opacity * 0.15})`;
                    }
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        connectParticles();
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ==========================================================================
    // 6. CARD 3D TILT EFFECT
    // ==========================================================================
    const tiltElements = document.querySelectorAll('[data-tilt]');

    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left; // Mouse relative X
            const y = e.clientY - rect.top;  // Mouse relative Y
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -8; // Limits max rotate angle
            const rotateY = ((x - centerX) / centerX) * 8;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
        
        // Add dynamic CSS transition to prevent snapping back
        el.style.transition = 'transform 0.15s ease-out, border-color var(--transition-quick), box-shadow var(--transition-quick)';
    });

    // ==========================================================================
    // 7. SCROLL REVEAL / INTERSECTION OBSERVERS
    // ==========================================================================
    const scrollRevealItems = document.querySelectorAll('.scroll-reveal');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const skillBarFills = document.querySelectorAll('.skill-bar-fill');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    scrollRevealItems.forEach(item => revealObserver.observe(item));

    const timelineObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach(item => timelineObserver.observe(item));

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetBar = entry.target;
                // Read inline styles and trigger animation
                const styleVal = targetBar.style.width;
                targetBar.style.width = '0%';
                setTimeout(() => {
                    targetBar.style.width = styleVal;
                }, 100);
                observer.unobserve(targetBar);
            }
        });
    }, { threshold: 0.5 });

    skillBarFills.forEach(bar => skillObserver.observe(bar));

    // ==========================================================================
    // 8. INTERACTIVE BIO VIRTUAL TERMINAL WIDGET
    // ==========================================================================
    const terminalScreen = document.getElementById('terminal-screen');
    const terminalInput = document.getElementById('terminal-input');
    const quickCmdButtons = document.querySelectorAll('.quick-cmd-btn');

    // Terminal Commands Parser
    const terminalCommands = {
        help: () => {
            return `Available system commands:
  <span class="cmd-highlight">about</span>      - Introduction & objective
  <span class="cmd-highlight">education</span>  - Detailed qualifications & timelines
  <span class="cmd-highlight">skills</span>     - Technology capabilities & ratings
  <span class="cmd-highlight">contact</span>    - Ways to get in touch with me
  <span class="cmd-highlight">clear</span>      - Clear the console screen
  <span class="cmd-highlight">theme</span>      - Current accent color
  <span class="cmd-highlight">date</span>       - Query local network time`;
        },
        about: () => {
            return `Akshansh | Personal Profile Overview
--------------------------------------------------
Academic focus: Pursuing Electronics & Communication Engineering (ECE).
College: Acropolis Institute of Technology (2nd Year B.Tech).
Goal: To bridge the power of hardware logic, microcontrollers, and IoT systems with gorgeous frontend web architectures.
Attributes: Detail-oriented, analytical thinker, hardware-software synthesizer.`;
        },
        education: () => {
            return `Academic Timeline & Highlights:
--------------------------------------------------
[2024 - Present] B.Tech in Electronics & Communication (2nd Year)
  - Location: Acropolis Institute of Technology
  - Core Focus: Signals & Systems, Microcontrollers (8051/Arduino), Digital Electronics, Frontend Coding
  
[2022 - 2024] Higher Secondary Education (Class 12th)
  - Board: Board of Secondary Education, Bhopal (MPBSE)
  - Score: 74% (Physics, Chemistry & Math Major)
  
[2022] High School (Class 10th)
  - Board: Board of Secondary Education, Bhopal (MPBSE)
  - Score: 81% (Distinction)`;
        },
        skills: () => {
            return `Core Skill Matrix:
--------------------------------------------------
Frontend Engineering  - HTML5, CSS3 Grid, JavaScript (ES6+), RWD (Excellent)
Languages & Systems   - C / C++, Embedded Systems, IoT Protocols, Digital Logic (Advanced)
Tools & Frameworks    - Git, VS Code, Arduino IDE, Figma (Familiar)`;
        },
        contact: () => {
            return `Contact Information:
--------------------------------------------------
Email    : akshanshsinghbaghel@gmail.com
Phone    : +91 7247298614
Location : Indore, India
GitHub   : github.com/aksha`;
        },
        theme: () => {
            const currentAccent = getAccentColor();
            return `Active Visual Theme: <span class="cmd-highlight">${currentAccent} Accent</span>`;
        },
        date: () => {
            return `System Clock: ${new Date().toString()}`;
        }
    };

    function appendLine(text, className = '') {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        line.innerHTML = text;
        terminalScreen.appendChild(line);
        terminalScreen.scrollTop = terminalScreen.scrollHeight;
    }

    function processCommand(cmdRaw) {
        const cmdClean = cmdRaw.trim().toLowerCase();
        
        // Dynamic Echo Input
        appendLine(`guest@aksha:~$ ${cmdRaw}`, 'text-input-echo');

        if (cmdClean === '') return;

        if (cmdClean === 'clear') {
            terminalScreen.innerHTML = '';
            appendLine('Console screen cleared. Type <span class="cmd-highlight">help</span> for commands.', 'text-system');
            return;
        }

        if (terminalCommands.hasOwnProperty(cmdClean)) {
            const resultHtml = terminalCommands[cmdClean]();
            appendLine(resultHtml, 'text-success');
        } else {
            appendLine(`bash: command not found: ${cmdRaw}. Type <span class="cmd-highlight">help</span> to view all commands.`, 'text-error');
        }
    }

    // Input submission
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value;
            processCommand(command);
            terminalInput.value = '';
        }
    });

    // Quick Command buttons hover click
    quickCmdButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.getAttribute('data-cmd');
            processCommand(cmd);
            terminalInput.focus();
        });
    });

    // Keep focus inside terminal on click of body
    terminalScreen.parentElement.addEventListener('click', () => {
        terminalInput.focus();
    });

});
