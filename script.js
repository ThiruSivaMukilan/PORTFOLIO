/**
 * Portfolio Interactivity Script
 * Thiru Siva Mukilan S
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Navigation Scroll Progress & Sticky Effects
    // ----------------------------------------------------
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scroll-progress');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky header class injection
        if (window.scrollY > 50) {
            header.classList.add('scroll-nav');
        } else {
            header.classList.remove('scroll-nav');
        }

        // Scroll Progress Bar Calculator
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolledPercentage = (window.scrollY / windowHeight) * 100;
        scrollProgress.style.width = `${scrolledPercentage}%`;

        // Active State Link Selector Spy
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ----------------------------------------------------
    // 2. Mobile Nav Toggle
    // ----------------------------------------------------
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close mobile drawer when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // ----------------------------------------------------
    // 3. Dynamic Typing Effect (Hero Subtitle)
    // ----------------------------------------------------

    const typingText = document.getElementById('typing-text');
    const professions = [
        'Computer Science Graduate',
        'Machine Learning Enthusiast',
        'Full-Stack Developer'
    ];
    
    let professionIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentText = professions[professionIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Speed up deleting
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        // Handlers for switching typing/deleting modes
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at the end of typing
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            professionIndex = (professionIndex + 1) % professions.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typingSpeed);
    }
    
    // Initialise typing
    if (typingText) {
        setTimeout(typeEffect, 1000);
    }

    // ----------------------------------------------------
    // 4. Project Filters Setup
    // ----------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Manage active buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Small opacity slide-in effect
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transition = 'opacity 0.4s ease-in-out';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ----------------------------------------------------
    // 5. Interactive Details Modal
    // ----------------------------------------------------
    const projectData = {
        adaptive: {
            title: "Adaptive Categorisation System for Effective Storage Management",
            description: "Developed an intelligent file classification system designed to dynamically organize and cache structured and unstructured files based on content analytics.",
            bullets: [
                "<strong>ML Categorisation Engine:</strong> Implemented mathematical vectorisation models utilizing Python to tag files based on descriptive content rules.",
                "<strong>Multi-Tiered Storage:</strong> Programmed high-efficiency pathways for instant access caches (SQLite) and long-term structures (PostgreSQL).",
                "<strong>Decision Logic Control:</strong> Established uncertainty evaluation thresholds, allowing high-risk classification tasks to fall back to administrative review loops to prevent erroneous categorisation."
            ],
            tech: ["Python", "Machine Learning", "SQLite", "PostgreSQL", "Data Analytics"]
        },
        fitness: {
            title: "Fitness Center Landing Page",
            description: "A premium, fully responsive, dark-themed promotional portal built to showcase modern layouts, structured navigation systems, and interactive UI grids.",
            bullets: [
                "<strong>Semantic HTML5 Grid Layout:</strong> Styled custom, clean section wrappers featuring zero CSS framework dependencies, guaranteeing maximum page rendering velocity.",
                "<strong>Interactive DOM Controls:</strong> Built responsive dropdown containers, smooth-scrolling sliders, and micro-interactive elements.",
                "<strong>Optimized Content Loading:</strong> Formatted layout components to score excellent page speeds by using modern font linking and responsive inline-svg designs."
            ],
            tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "Web Performance"]
        },
        maintenance: {
            title: "Predictive Maintenance of Ball Bearings Using Machine Learning",
            description: "An AI-driven diagnostics model capable of detecting mechanical anomalies in vibration patterns of rotating equipment before catastrophic breakdowns occur.",
            bullets: [
                "<strong>Feature Engineering Pipeline:</strong> Extracted time-domain metrics and spectral features (Fast Fourier Transforms) to isolate bearing degradation patterns.",
                "<strong>Classification Models:</strong> Implemented classifiers to accurately diagnose fault severity grades (inner race, outer race, or ball defects).",
                "<strong>Industrial Value Path:</strong> Proved a reduction in unexpected maintenance down-times by transforming raw accelerometer feeds into actionable diagnostics."
            ],
            tech: ["Python", "Machine Learning", "Signal Processing", "Fourier Analysis", "Data Mining"]
        },
        internship: {
            title: "Internship Performance Prediction & Analytics System",
            description: "A comprehensive, end-to-end Machine Learning web application designed to track, analyze, and predict the final performance of interns based on various highly granular performance metrics.",
            bullets: [
                "<strong>ML Prediction Core:</strong> Formulated predictive classification models based on historical datasets mapping task metrics to successful intern graduation states.",
                "<strong>Granular Metric Tracking:</strong> Programmed feature vectors checking sprint completion rates, task quality ratios, punctuality records, and attendance counts.",
                "<strong>Dynamic Analytics Dashboard:</strong> Designed streamlit analytics views containing progress trackers and alert triggers for early-intervention mentorship needs."
            ],
            tech: ["Python", "Machine Learning", "Streamlit", "Pandas", "Feature Engineering", "Data Analytics"]
        }
    };

    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-content-body');
    const detailButtons = document.querySelectorAll('.btn-card-details');

    function openModal(projectId) {
        const data = projectData[projectId];
        if (!data) return;

        // Build bullet points
        const bulletMarkup = data.bullets.map(bullet => `<li>${bullet}</li>`).join('');
        // Build tech tags
        const techMarkup = data.tech.map(tag => `<span>${tag}</span>`).join('');

        modalBody.innerHTML = `
            <h2>${data.title}</h2>
            <p>${data.description}</p>
            <div class="modal-bullets-container">
                <p class="modal-bullets-title">Key Contributions & Architecture:</p>
                <ul class="modal-bullets">
                    ${bulletMarkup}
                </ul>
            </div>
            <div class="modal-tech-container">
                <p class="modal-bullets-title" style="margin-bottom: 0.3rem;">Technologies Employed:</p>
                <div class="modal-tech-list">
                    ${techMarkup}
                </div>
            </div>
        `;

        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    }

    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }

    detailButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            openModal(projectId);
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close modal on clicking backdrop background
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // ----------------------------------------------------
    // 6. Contact Form Validation & Simulated Submission
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('btn-submit');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Fetch field nodes
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !subject || !message) {
                showStatus('Please fill in all inputs.', 'error');
                return;
            }

            // Trigger submit button loader
            const btnTextNode = submitBtn.querySelector('span');
            const originalBtnText = btnTextNode.textContent;
            btnTextNode.textContent = 'Sending Message...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            // Simulate server network request delay
            setTimeout(() => {
                // Success state simulated
                showStatus(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
                contactForm.reset();

                // Reset button parameters
                btnTextNode.textContent = originalBtnText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }, 1800);
        });
    }

    function showStatus(text, type) {
        formStatus.textContent = text;
        formStatus.className = `form-status ${type}`;

        // Automatically hide notification after 5 seconds
        setTimeout(() => {
            formStatus.textContent = '';
            formStatus.className = 'form-status';
        }, 5000);
    }
});
