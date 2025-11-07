document.addEventListener('DOMContentLoaded', () => {
    
    // 1. PAGE LOAD FADE-IN (Part of Smooth Multi-Page Shift)
    const body = document.body;
    body.style.transition = 'opacity 0.8s ease-in';
    body.style.opacity = '1'; 

    // --- Dynamic nav active highlighting ---
    // Mark the current page's nav link with the `active` class automatically.
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(a => {
        try {
            // Use URL to normalize absolute/relative links
            const linkUrl = new URL(a.getAttribute('href'), window.location.href);
            const currentPath = window.location.pathname.replace(/\/index.html$/, '/');
            const linkPath = linkUrl.pathname.replace(/\/index.html$/, '/');

            if (linkPath === currentPath || (linkPath === '/' && currentPath === '/')) {
                a.classList.add('active');
            } else {
                a.classList.remove('active');
            }
        } catch (e) {
            // ignore malformed hrefs
        }
    });

    // 2. SMOOTH MULTI-PAGE SHIFT TRANSITION LOGIC
    const links = document.querySelectorAll('a[href]:not([target="_blank"])');

    links.forEach(link => {
        if (link.hostname === window.location.hostname || link.getAttribute('href').startsWith('/') || link.getAttribute('href').endsWith('.html')) {
            link.addEventListener('click', (e) => {
                const targetUrl = link.getAttribute('href');
                if (targetUrl === '#' || targetUrl.startsWith('#')) return;
                
                // Show loading indicator based on the page type
                const isContact = targetUrl.includes('contact');
                const isProjects = targetUrl.includes('project');
                
                // Add loading class to body for transition
                body.classList.add('page-transitioning');
                
                // Add specific loading class
                if (isContact) {
                    body.classList.add('loading-contact');
                } else if (isProjects) {
                    body.classList.add('loading-projects');
                }

                // Start fade-out animation
                body.style.transition = 'opacity 0.3s ease-out';
                body.style.opacity = '0';

                // Navigate with transition
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 200);
            });
        }
    });

    // 3. SCROLL ANIMATION (Massive Animation/AOS-like Effect)
    const sections = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.15 
    });

    sections.forEach(section => {
        section.classList.add('hidden'); 
        observer.observe(section);
    });

    // 4. CONTACT FORM: Neat and Impressive Textarea Autosize
    const textarea = document.querySelector('textarea');
    if (textarea) {
        textarea.addEventListener('input', () => {
            textarea.style.height = 'auto'; 
            textarea.style.height = textarea.scrollHeight + 5 + 'px';
        });
    }
});