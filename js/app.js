/**
 * Bento Grid Portfolio Application Logic
 * Customized for Asim Aftab
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize functions
    initMobileNav();
    initMarqueeTicker();
    initScrollAnimations();
    
    // Check page and route logic
    const path = window.location.pathname;
    
    if (document.getElementById('portfolio-grid')) {
        initPortfolioFilters();
        initProjectModals();
    }
    
    if (document.getElementById('portfolio-contact-form')) {
        initContactForm();
    }
});

/**
 * 1. Mobile Navigation
 * Controls opening and closing of mobile drawer menu
 */
function initMobileNav() {
    const toggler = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('navbar-menu');
    
    if (!toggler || !menu) return;
    
    toggler.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('open');
    });
    
    // Close menu when clicking links
    const links = menu.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && e.target !== toggler) {
            menu.classList.remove('open');
        }
    });
}

/**
 * 2. Marquee Text Ticker
 * Duplicate text inside the marquee so it scrolls infinitely without gaps
 */
function initMarqueeTicker() {
    const marquee = document.getElementById('marquee-ticker');
    if (!marquee) return;
    
    // Duplicate content twice to ensure it overflows the container screen
    const originalText = marquee.innerHTML;
    marquee.innerHTML = originalText + originalText + originalText;
}

/**
 * 3. Entrance Scroll Animations
 * Uses IntersectionObserver to trigger fade-in animations on Bento items
 */
function initScrollAnimations() {
    const fadeItems = document.querySelectorAll('.fade-in');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.15
        };
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        fadeItems.forEach(item => {
            observer.observe(item);
        });
    } else {
        // Fallback for older browsers
        fadeItems.forEach(item => item.classList.add('appear'));
    }
}

/**
 * 4. Portfolio Category Filtering
 * Filters project cards on works.html and handles url parameter loading
 */
function initPortfolioFilters() {
    const filters = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.card-project-item');
    
    if (!filters.length || !cards.length) return;
    
    // Function to apply a filter
    const applyFilter = (category) => {
        filters.forEach(btn => {
            if (btn.getAttribute('data-filter') === category) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        cards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            if (category === 'all' || cardCat === category) {
                card.classList.remove('hide');
                // Trigger reflow for transition
                void card.offsetWidth;
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px) scale(0.95)';
                // Delay hiding to let transitions finish
                setTimeout(() => {
                    if (card.style.opacity === '0') {
                        card.classList.add('hide');
                    }
                }, 300);
            }
        });
    };
    
    // Click listeners
    filters.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-filter');
            applyFilter(category);
        });
    });
    
    // Check URL parameters for initial filter (e.g. works.html?filter=design)
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    if (filterParam) {
        applyFilter(filterParam);
    }
}

/**
 * 5. Project Detail Modals
 * Local project database and modal open/close controls
 */
const PROJECT_DB = {
    'ai-chatbot': {
        title: "AI Chatbot Agent",
        category: "AI Integration",
        desc: "Built a next-generation AI conversational assistant incorporating LangChain, Gemini API, and vector database retrieval-augmented generation (RAG) for real-time customer support automation. The platform features persistent session history, semantic search over uploadable documents, and a custom dashboard reporting agent performance and key conversion metrics.",
        image: "img/my-works.png",
        demo: "#",
        source: "https://github.com/asim-aftab-ai"
    },
    'ecommerce': {
        title: "E-Commerce Shop",
        category: "Frontend Web",
        desc: "A high-performance e-commerce shop engineered with vanilla HTML5, CSS3, and JavaScript, strictly adhering to lightweight mobile-first principles. Employs modern caching techniques, optimized image sizing, CSS-only animations, and seamless shopping cart experiences that run with zero framework overhead.",
        image: "img/my-works.png",
        demo: "#",
        source: "https://github.com/asim-aftab-ai"
    },
    'predictive': {
        title: "Predictive Panel",
        category: "AI & ML",
        desc: "Created an executive analytics dashboard illustrating historical data trends and predicting quarterly metrics. Utilizing lightweight client-side forecasting libraries and styled with custom visual assets, the interface maps out vector data clusters and reports real-time system diagnostics.",
        image: "img/gfonts.png",
        demo: "#",
        source: "https://github.com/asim-aftab-ai"
    },
    'design-system': {
        title: "Token Style Library",
        category: "Design System",
        desc: "An award-quality web-native design system built for multi-platform consistency. Incorporates three-layer tokens (primitive, semantic, and component-specific variables) inside CSS and exports them as modular themes, enabling instant light/dark overrides and micro-animations.",
        image: "img/gfonts.png",
        demo: "#",
        source: "https://github.com/asim-aftab-ai"
    },
    'blog': {
        title: "Developer Blog",
        category: "Content Platform",
        desc: "A minimal, static-site inspired personal blog featuring markdown pre-rendering, lazy image loading, code highlighting, and customized read-time indicators. Perfect for documenting frontend development and AI deployment tutorials.",
        image: "img/my-works.png",
        demo: "#",
        source: "https://github.com/asim-aftab-ai"
    },
    'brand-cip': {
        title: "Brand Identity CIP",
        category: "Visual Brand",
        desc: "Designed a comprehensive corporate identity program including vector logos, business cards, slide templates, social media assets, and letterheads, completely aligned with modern brand identity guidelines and visuals.",
        image: "img/sign.png",
        demo: "#",
        source: "https://github.com/asim-aftab-ai"
    }
};

function initProjectModals() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    const cards = document.querySelectorAll('.card-project-item');
    
    if (!modal || !closeBtn || !cards.length) return;
    
    // Modal items
    const mImg = document.getElementById('modal-img');
    const mTitle = document.getElementById('modal-title');
    const mTag = document.getElementById('modal-tag');
    const mDesc = document.getElementById('modal-desc');
    const mDemo = document.getElementById('modal-demo-link');
    const mSource = document.getElementById('modal-source-link');
    
    // Open modal
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-project-id');
            const data = PROJECT_DB[id];
            
            if (!data) return;
            
            // Populate data
            mImg.src = data.image;
            mImg.alt = `${data.title} Details`;
            mTitle.textContent = data.title;
            mTag.textContent = data.category;
            mDesc.textContent = data.desc;
            mDemo.href = data.demo;
            mSource.href = data.source;
            
            // Show modal
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Lock background scroll
        });
    });
    
    // Close functions
    const closeModal = () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Restore scroll
    };
    
    closeBtn.addEventListener('click', closeModal);
    
    // Close on background overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
}

/**
 * 6. Contact Form Validation
 * Performs client-side validation and outputs appropriate user feedback
 */
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    const statusMsg = document.getElementById('form-status-message');
    
    if (!form || !statusMsg) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const subject = document.getElementById('form-subject').value.trim();
        const message = document.getElementById('form-message').value.trim();
        
        // Reset status
        statusMsg.className = 'form-message';
        statusMsg.textContent = '';
        
        // Basic validations
        if (!name || !email || !subject || !message) {
            statusMsg.classList.add('error');
            statusMsg.textContent = 'Please fill out all fields marked with (*).';
            return;
        }
        
        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            statusMsg.classList.add('error');
            statusMsg.textContent = 'Please enter a valid email address.';
            return;
        }
        
        // Success display (Simulation)
        statusMsg.classList.add('success');
        statusMsg.textContent = `Thank you, ${name}! Your message has been sent successfully. Asim will reach out to you shortly.`;
        
        // Reset form fields
        form.reset();
    });
}
