// Sticky Navbar
const navbar = document.getElementById('mainNav');
const topScroll = document.getElementById('topScroll');

window.onscroll = () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        topScroll.classList.add('show');
    } else {
        navbar.classList.remove('scrolled');
        topScroll.classList.remove('show');
    }
};

// Scroll to Top
topScroll.onclick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// FAQ Accordion
document.querySelectorAll('.faq-head').forEach(item => {
    item.onclick = () => {
        const parent = item.parentElement;
        const isActive = parent.classList.contains('active');
        
        // Close others
        document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
        
        if (!isActive) {
            parent.classList.add('active');
        }
    };
});

// Portfolio Modal Logic
const modalOverlay = document.getElementById('modalOverlay');

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    // Hide all modal boxes first
    document.querySelectorAll('.modal-box').forEach(box => {
        box.style.display = 'none';
    });
    
    // Show target box and overlay
    modal.style.display = 'block';
    if (modalOverlay) modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; 
}

function closeModal() {
    if (modalOverlay) modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto'; 
}

// Close on overlay click
if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
}

// Mobile Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

mobileToggle.onclick = () => {
    navLinks.classList.toggle('active');
};

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.onclick = () => {
        navLinks.classList.remove('active');
    };
});

// Intersection Observer for Animations (Optional expansion)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, { threshold: 0.1 });

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// --- Blog Post Functions ---

// 1. Auto Generate TOC
const tocContainer = document.querySelector('.toc-list');
const tocBox = document.querySelector('.toc-box');
const articleBody = document.querySelector('.article-body');

if (tocContainer && articleBody) {
    const headings = articleBody.querySelectorAll('h2, h3');
    
    headings.forEach((heading, index) => {
        const id = `heading-${index}`;
        heading.setAttribute('id', id);
        
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${id}`;
        a.textContent = heading.textContent;
        
        if (heading.tagName === 'H3') {
            a.classList.add('h3-link');
        }
        
        li.appendChild(a);
        tocContainer.appendChild(li);
    });
    
    // Toggle TOC
    const tocHeader = document.querySelector('.toc-header');
    if (tocHeader) {
        tocHeader.onclick = () => {
            tocBox.classList.toggle('active');
            const icon = tocHeader.querySelector('i');
            if (icon) {
                icon.classList.toggle('bi-chevron-down');
                icon.classList.toggle('bi-chevron-up');
            }
        };
    }
}

// 2. Share Function
function shareArticle(platform) {
    const url = window.location.href;
    const title = document.title;
    let shareUrl = '';
    
    switch(platform) {
        case 'wa':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`;
            break;
        case 'tw':
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
            break;
        case 'fb':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
    }
    
    if (shareUrl) window.open(shareUrl, '_blank');
}
