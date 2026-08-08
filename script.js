/* ==========================================================================
   CHIBOUT MOHAMED ABD EREZAK - LIGHTWEIGHT HYPER-FAST JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. Instant Smooth Scroll Links
    // ----------------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            const targetEl = document.querySelector(href);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ----------------------------------------------------------------------
    // 2. Typing Effect
    // ----------------------------------------------------------------------
    const typingTextEl = document.getElementById('typing-text');
    const roles = [
        "Graphic Designer 🎨",
        "High-Ticket Closer @ Labib Academy 🤝",
        "Social Media & Branding Specialist 🚀",
        "Data Analyst 📊"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingTextEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingTextEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            speed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 300;
        }

        setTimeout(typeEffect, speed);
    }
    typeEffect();

    // ----------------------------------------------------------------------
    // 3. Active Nav Link Intersection Observer
    // ----------------------------------------------------------------------
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(section => sectionObserver.observe(section));

    // Mobile Hamburger Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            icon.className = navMenu.classList.contains('active') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (mobileToggle.querySelector('i')) {
                    mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
                }
            });
        });
    }

    // ----------------------------------------------------------------------
    // 4. Theme Toggle
    // ----------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlEl.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', newTheme);
            themeToggleBtn.querySelector('i').className = newTheme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        });
    }

    // ----------------------------------------------------------------------
    // 5. About Tabs
    // ----------------------------------------------------------------------
    const aboutTabBtns = document.querySelectorAll('.about-tab-btn');
    const aboutTabContents = document.querySelectorAll('.about-tab-content');

    aboutTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            aboutTabBtns.forEach(b => b.classList.remove('active'));
            aboutTabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(`tab-${targetTab}`).classList.add('active');
        });
    });

    // ----------------------------------------------------------------------
    // 6. Skills Filter
    // ----------------------------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const val = btn.getAttribute('data-filter');
            skillCards.forEach(card => {
                const cat = card.getAttribute('data-category');
                card.style.display = (val === 'all' || val === cat) ? 'block' : 'none';
            });
        });
    });
    const portfolioTabBtns = document.querySelectorAll('.port-tab-btn');
    const companyTabBtns = document.querySelectorAll('.company-tab-btn');
    let selectedCategory = 'all';
    let selectedCompany = 'all';
    
    function filterPortfolio() {
        const items = document.querySelectorAll('.portfolio-item');
        items.forEach(item => {
            const cat = item.getAttribute('data-port-cat');
            const comp = item.getAttribute('data-company');
            const show = (selectedCategory === 'all' || cat === selectedCategory) &&
                         (selectedCompany === 'all' || comp === selectedCompany);
            item.style.display = show ? 'block' : 'none';
        });
    }
    
    // Portfolio category tabs
    portfolioTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            portfolioTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedCategory = btn.getAttribute('data-port');
            filterPortfolio();
        });
    });
    
    // Company tabs
    companyTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            companyTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedCompany = btn.getAttribute('data-company');
            filterPortfolio();
        });
    });
    // Initialize portfolio display
    filterPortfolio();
    // ----------------------------------------------------------------------
    // 9. Portfolio Modal
    // ----------------------------------------------------------------------
    const modalOverlay = document.getElementById('portfolio-modal');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body-content');
    const openModalBtns = document.querySelectorAll('.open-port-modal');

    const modalData = {
        'modal-venteek1': {
            title: 'VENTEEK - 3D Exhibition Booth Stand Design',
            category: 'Exhibition & Event Branding',
            badgeBg: 'bg-blue',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786112131451.jpg',
            description: '3D exhibition booth layout and modular display stand design for Eventeek event organization platform.',
            highlights: ['Modular 3D stand visualization', 'Electric blue brand identity system', 'High-impact trade show booth design']
        },
        'modal-venteek2': {
            title: 'VENTEEK - Modern Corporate Business Cards',
            category: 'Branding & Corporate Identity',
            badgeBg: 'bg-yellow',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786112131638.jpg',
            description: 'Minimalist corporate business card stationery mockup for Eventeek platform, set on concrete texture background.',
            highlights: ['Dual blue & white colorway', 'Clean geometry logo application', 'High-resolution realistic texture mockup']
        },
        'modal-venteek3': {
            title: 'VENTEEK - Convention Center Venue Banner',
            category: 'Event Media & Advertising',
            badgeBg: 'bg-cyan',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786112131180.jpg',
            description: 'Large-scale exhibition hall venue banner and architectural lighting mockup for Eventeek event platform.',
            highlights: ['Large-scale vector artwork scaling', 'Immersive exhibition hall lighting', 'Clear brand visibility']
        },
        'modal-ecollect1': {
            title: 'E-COLLECT - Illuminated Digital Billboard',
            category: 'Digital & Outdoor Advertising',
            badgeBg: 'bg-emerald',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786112160146.jpg',
            description: 'Illuminated digital billboard advertisement design for E-COLLECT green environmental solutions.',
            highlights: ['Vibrant emerald eco color theme', 'High-contrast typography layout', 'Public venue advertising visual']
        },
        'modal-ecollect2': {
            title: 'E-COLLECT - Industrial Product Branding',
            category: 'Product Branding & 3D',
            badgeBg: 'bg-emerald',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786112151989.jpg',
            description: 'Clean green 3D industrial product branding and logo application for E-COLLECT eco-friendly waste management solutions.',
            highlights: ['Realistic 3D surface mapping', 'Sustainable brand identity design', 'Clean product presentation']
        },
        'modal-bbm1': {
            title: 'BBM Promotion - Dely Brahim Luxury Residence Poster',
            category: 'Posters & Real Estate Media',
            badgeBg: 'bg-cyan',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786111466143.jpg',
            description: 'Promotional architectural banner design for BBM Promotion in Dely Brahim, Algeria (Duplex F3 to F5 apartments). Designed for high visual luxury and call-to-action engagement.',
            highlights: ['High-impact architectural composition', 'Custom typography hierarchy in French', 'Integrated social & contact callout']
        },
        'modal-bbm2': {
            title: 'BBM Promotion - Location & Map Campaign',
            category: 'Social Media & Marketing',
            badgeBg: 'bg-purple',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786111466190.png',
            description: 'Marketing campaign banner featuring location map visualization for Résidence Les Jumelles 2 in Dely Brahim.',
            highlights: ['Custom 3D pin map graphic', 'Deep red branded color palette', 'Designed for social media engagement']
        },
        'modal-bbm3': {
            title: 'BBM Promotion - Vision of Elegance Concept Poster',
            category: 'Creative Advertising Poster',
            badgeBg: 'bg-orange',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786111466269.jpg',
            description: 'Creative advertising concept poster featuring glasses lens reflection technique framing BBM Promotion residence architecture in Dely Brahim.',
            highlights: ['Creative visual storytelling concept', 'High-detail photo manipulation', 'Proven high engagement on social feeds']
        },
        'modal-yakid1': {
            title: 'YAKID - Minimalist Luxury Business Card',
            category: 'Branding & Identity',
            badgeBg: 'bg-yellow',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786111482787.jpg',
            description: 'Minimalist brand identity business card design for YAKID, set against natural wood texture with gold foil typography accents.',
            highlights: ['Custom geometric logo mark', 'Royal navy & champagne gold palette', 'Luxury stationery mockup presentation']
        },
        'modal-yakid2': {
            title: 'YAKID - Complete Corporate Stationery Kit',
            category: 'Branding & Corporate Identity',
            badgeBg: 'bg-yellow',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786111583672.jpg',
            description: 'Full corporate brand identity set including letterhead paper, identity cards, promotional inserts, and logo brand book guidelines.',
            highlights: ['Cohesive multi-asset stationery set', 'Comprehensive typography system', 'Clean architectural presentation']
        },
        'modal-1': {
            title: 'Labib Academy High-Ticket Sales Campaign',
            category: 'High-Ticket Closing',
            badgeBg: 'bg-emerald',
            image: 'C:/Users/abder/.gemini/antigravity/brain/f9330a71-7dd9-4f0a-bc21-f5056f666124/.user_uploaded/media_1786109387012.jpg',
            description: 'Executed high-ticket closing strategies for Labib Academy educational programs. Applied value-based consultation, active listening, and trust-building to turn inquiries into enrolled students.',
            highlights: ['92% Close Rate on qualified leads', 'Handled objections with psychological frameworks', 'Generated record monthly revenue for the academy']
        }
    };

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            const data = modalData[modalId];

            if (data) {
                modalBody.innerHTML = `
                    <div style="margin-bottom: 0.8rem;">
                        <span class="port-badge ${data.badgeBg}" style="margin-bottom: 0.4rem; display: inline-block;">${data.category}</span>
                        <h2 style="font-size: 1.4rem; margin-bottom: 0.6rem;">${data.title}</h2>
                    </div>
                    <div style="border-radius: 0.6rem; overflow: hidden; margin-bottom: 1rem; max-height: 240px;">
                        <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80'">
                    </div>
                    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1rem;">${data.description}</p>
                    <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--primary-cyan);">Key Project Highlights:</h4>
                    <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.4rem;">
                        ${data.highlights.map(h => `<li style="font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fa-solid fa-circle-check" style="color: var(--emerald-accent);"></i> ${h}</li>`).join('')}
                    </ul>
                    <div style="margin-top: 1.2rem; text-align: right;">
                        <a href="#contact" class="btn btn-primary btn-sm close-and-contact">Inquire About Similar Work</a>
                    </div>
                `;

                modalOverlay.classList.add('active');

                const inquiryBtn = modalBody.querySelector('.close-and-contact');
                if (inquiryBtn) {
                    inquiryBtn.addEventListener('click', () => {
                        modalOverlay.classList.remove('active');
                    });
                }
            }
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 10. Contact Form & Toast
    // ----------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast-notification');
    const toastTitle = document.getElementById('toast-title');
    const toastMsg = document.getElementById('toast-message');

    function showToast(title, message) {
        if (!toast) return;
        toastTitle.textContent = title;
        toastMsg.textContent = message;
        toast.classList.add('active');
        setTimeout(() => toast.classList.remove('active'), 3500);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            showToast('Message Sent!', `Thank you ${name}! Chibout Mohamed will reply to ${email} shortly.`);
            contactForm.reset();
        });
    }

    const backToTopBtn = document.getElementById('back-to-top');
    // Optimize image loading
    document.querySelectorAll('.portfolio-item img').forEach(img => img.loading = 'lazy');

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
