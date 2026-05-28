/* ===================================
   MAIN JAVASCRIPT - CORE FUNCTIONALITY
   =================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVIGATION =====
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollProgress = document.getElementById('scrollProgress');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update scroll progress bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
    
    // Hamburger menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    // Active navigation link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    
    // ===== THEME TOGGLE =====
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference
    const currentTheme = localStorage.getItem('theme') || 'dark';
    if (currentTheme === 'light') {
        body.classList.add('light-theme');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
    
    // Theme toggle functionality
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            
            if (body.classList.contains('light-theme')) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'light');
            } else {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'dark');
            }
        });
    }
    
    // ===== BACK TO TOP BUTTON =====
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== PROJECT FILTERS =====
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filter === 'all') {
                    card.classList.remove('hide');
                    setTimeout(() => {
                        card.style.display = 'block';
                    }, 10);
                } else {
                    if (card.classList.contains(filter)) {
                        card.classList.remove('hide');
                        setTimeout(() => {
                            card.style.display = 'block';
                        }, 10);
                    } else {
                        card.classList.add('hide');
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    });
    
    // ===== SKILLS TABS =====
    const skillTabs = document.querySelectorAll('.skill-tab');
    const skillTabContents = document.querySelectorAll('.skill-tab-content');
    
    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            skillTabs.forEach(t => t.classList.remove('active'));
            skillTabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });
    
    // ===== PROJECT MODALS =====
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.querySelector('.modal-close');
    const viewDetailsBtns = document.querySelectorAll('.btn-view-details');
    
    // Project details data
    const projectDetails = {
        rdkit: {
            title: 'RDKit Synthon Search Agent',
            category: 'Company Project',
            description: 'Enterprise-grade chemical informatics platform for drug discovery with AI-powered synthon space generation.',
            features: [
                'Web-based cheminformatics platform for drug discovery using Python/Flask and RDKit',
                'Achieved 240x speedup via fingerprint caching over 200,000+ compounds',
                '3-phase AI reaction classifier with 97.8% accuracy (Amide, Suzuki, Ester, etc.)',
                '22+ reaction rules: predicts SA scores, QED drug-likeness & reaction yields',
                'Natural language queries powered by LangChain + OpenAI',
                'Multi-format export: CSV, TSV, JSON, and SPC (RDKit-compatible binary)',
                'Processing rate: 400+ synthons/second with intelligent caching'
            ],
            technologies: ['Python', 'Flask', 'RDKit', 'AI/ML', 'LangChain', 'OpenAI', 'SQLite', 'JavaScript'],
            achievements: [
                '97.8% reaction classification accuracy',
                '240x performance speedup',
                '200,000+ compound database',
                '22+ reaction rules implemented'
            ]
        },
        deepfoci: {
            title: 'Deep-foci-qc Plugin',
            category: 'Company Project',
            description: 'End-to-end QC platform for fluorescence microscopy images with Claude AI reasoning and 57 classical image quality metrics.',
            features: [
                'End-to-end QC platform for fluorescence microscopy images',
                'Claude AI integration for intelligent reasoning',
                '57 classical image quality metrics: SNR, RMS contrast, dynamic range & more',
                'AI layer with 11 custom MCP tools evaluating 12 downstream analysis tasks',
                'Verdicts: SUITABLE / CONDITIONAL / NOT SUITABLE with confidence scores',
                'Interactive Streamlit dashboard with batch processing & auto PDF reports',
                'One-click portable installer for Windows with zero cloud dependency'
            ],
            technologies: ['Python', 'Claude AI', 'MCP', 'Node.js', 'Streamlit', 'Image Processing'],
            achievements: [
                '57 image quality metrics',
                '11 custom MCP tools',
                'Automated QC workflow',
                'Zero cloud dependency'
            ]
        },
        msqc: {
            title: 'Mass Spectrum QC Interpretation Agent',
            category: 'Company Project',
            description: 'AI-powered, GxP-compliant pipeline for automating LC-MS/MS instrument quality control with Claude AI reasoning and AWS Bedrock integration.',
            features: [
                'Automated LC-MS/MS QC data interpretation using Claude 3.5 Sonnet',
                'GxP-compliant validation with structured JSON outputs',
                'AWS Bedrock integration for enterprise-grade AI deployment',
                'Streamlit-based interactive dashboard for QC review',
                'Batch processing with automated PDF report generation',
                'Real-time instrument performance monitoring',
                'Historical trend analysis and anomaly detection',
                'Multi-instrument support with configurable thresholds'
            ],
            technologies: ['Python', 'Streamlit', 'AWS Bedrock', 'Claude AI', 'Pandas', 'Plotly', 'PDF Generation'],
            achievements: [
                'GxP-compliant validation',
                'Automated QC interpretation',
                'Enterprise AI integration',
                'Batch processing capability',
                'Real-time monitoring'
            ]
        },
        qrscanner: {
            title: 'QR Code Scanner',
            category: 'Personal Project',
            description: 'A web-based QR code scanner application that can scan any QR code and display the encoded information instantly.',
            features: [
                'Real-time QR code scanning using device camera',
                'Instant information display and decoding',
                'Support for various QR code formats',
                'Clean and intuitive user interface',
                'Mobile-responsive design',
                'No external dependencies for core functionality'
            ],
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Web APIs'],
            achievements: [
                'Fast and accurate scanning',
                'Cross-browser compatibility',
                'Mobile-optimized interface'
            ]
        },
        simongame: {
            title: 'Simon Game',
            category: 'Personal Project',
            description: 'An interactive memory game that challenges players to follow increasingly complex color patterns.',
            features: [
                'Progressive difficulty levels',
                'Visual and audio feedback',
                'Score tracking system',
                'Responsive color buttons',
                'Game over detection',
                'Restart functionality'
            ],
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Audio API'],
            achievements: [
                'Engaging gameplay mechanics',
                'Smooth animations',
                'Intuitive controls'
            ]
        },
        stickynotes: {
            title: 'Sticky Notes App',
            category: 'Personal Project',
            description: 'A digital sticky notes application for quick note-taking with drag-and-drop functionality and local storage.',
            features: [
                'Create, edit, and delete notes',
                'Drag-and-drop repositioning',
                'Color customization for notes',
                'Local storage persistence',
                'Responsive grid layout',
                'Auto-save functionality'
            ],
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
            achievements: [
                'Persistent data storage',
                'Intuitive drag-and-drop',
                'Clean UI design'
            ]
        },
        bookskey: {
            title: 'Books Key',
            category: 'Personal Project',
            description: 'A note-taking application designed for organizing important information, plans, and ideas with categorization.',
            features: [
                'Organized note categorization',
                'Search functionality',
                'Rich text editing',
                'Export notes feature',
                'Tag-based organization',
                'Bookmark important notes'
            ],
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
            achievements: [
                'Efficient organization system',
                'Fast search capabilities',
                'User-friendly interface'
            ]
        },
        slider: {
            title: 'Image Slider Template',
            category: 'Personal Project',
            description: 'A responsive image slider with smooth transitions, navigation controls, and auto-play functionality.',
            features: [
                'Smooth slide transitions',
                'Auto-play with pause on hover',
                'Navigation arrows and dots',
                'Touch/swipe support for mobile',
                'Responsive design',
                'Customizable timing and effects'
            ],
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'CSS Animations'],
            achievements: [
                'Smooth 60fps animations',
                'Touch-optimized',
                'Lightweight implementation'
            ]
        }
    };
    
    // Open modal with project details
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const projectId = btn.getAttribute('data-project');
            const project = projectDetails[projectId];
            
            if (project) {
                modalBody.innerHTML = `
                    <h2>${project.title}</h2>
                    <div class="project-category">${project.category}</div>
                    <p>${project.description}</p>
                    
                    <h3>Key Features</h3>
                    <ul>
                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                    
                    <h3>Technologies Used</h3>
                    <div class="tech-stack">
                        ${project.technologies.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                    </div>
                    
                    <h3>Achievements</h3>
                    <ul>
                        ${project.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                    </ul>
                `;
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close modal on outside click
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // ===== PERFORMANCE OPTIMIZATIONS =====
    
    // Lazy load images
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Throttle function for scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // Apply throttle to scroll events
    const throttledScroll = throttle(highlightNavigation, 100);
    window.addEventListener('scroll', throttledScroll);
    
    // ===== ACCESSIBILITY =====
    
    // Keyboard navigation for modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab' && modal.classList.contains('active')) {
            const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
    
    // ===== CONSOLE MESSAGE =====
    console.log('%c👋 Hello! Welcome to my portfolio!', 'color: #667eea; font-size: 20px; font-weight: bold;');
    console.log('%cLooking for something? Feel free to reach out!', 'color: #764ba2; font-size: 14px;');
    console.log('%c📧 Email: haribalaji2583@gmail.com', 'color: #00d4ff; font-size: 12px;');
    console.log('%c💼 LinkedIn: https://www.linkedin.com/in/haribalaji-s-a78919230/', 'color: #00d4ff; font-size: 12px;');
    console.log('%c🐙 GitHub: https://github.com/hari782', 'color: #00d4ff; font-size: 12px;');
    
    // ===== ANALYTICS (Optional) =====
    // Add your analytics code here (Google Analytics, etc.)
    
});

// ===== SERVICE WORKER (Optional - for PWA) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}
