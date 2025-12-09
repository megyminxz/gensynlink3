// Enhanced interactions for the Gensyn landing page
document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation items functionality
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const text = item.querySelector('span').textContent;
        
        item.addEventListener('click', function() {
            switch(text) {
                case 'GitHub':
                    window.open('https://github.com/gensyn-ai', '_blank');
                    break;
                case 'Developers':
                    window.open('https://www.gensyn.ai/codeAssist', '_blank');
                    break;
                case 'Company':
                    // Show dropdown with multiple options
                    showCompanyDropdown(this);
                    break;
                case 'AI':
                    window.open('https://www.gensyn.ai/delphi', '_blank');
                    break;
            }
        });
    });
    
    // Company dropdown functionality
    function showCompanyDropdown(element) {
        const dropdown = document.createElement('div');
        dropdown.className = 'company-dropdown';
        dropdown.innerHTML = `
            <a href="https://www.youtube.com/@gensynai" target="_blank">YouTube</a>
            <a href="https://x.com/gensynai" target="_blank">Twitter</a>
            <a href="https://discord.com/invite/gensyn" target="_blank">Discord</a>
        `;
        
        // Position dropdown
        const rect = element.getBoundingClientRect();
        dropdown.style.position = 'absolute';
        dropdown.style.top = rect.bottom + 'px';
        dropdown.style.left = rect.left + 'px';
        dropdown.style.zIndex = '9999';
        
        document.body.appendChild(dropdown);
        
        // Remove dropdown when clicking outside
        setTimeout(() => {
            document.addEventListener('click', function removeDropdown(e) {
                if (!dropdown.contains(e.target)) {
                    dropdown.remove();
                    document.removeEventListener('click', removeDropdown);
                }
            });
        }, 100);
    }
    
    // Navigation hover effects are now handled by CSS
    
    // Add subtle parallax effect to background elements
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.model-glow, .gradient-ellipse');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Animate elements on page load
    function animateOnLoad() {
        const title = document.querySelector('.title h1');
        const subtitle = document.querySelector('.subtitle p');
        const cta = document.querySelector('.cta');
        const badge = document.querySelector('.badge');
        
        // Fade in animations
        if (title) {
            title.style.opacity = '0';
            title.style.transform = 'translateY(30px)';
            title.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                title.style.opacity = '1';
                title.style.transform = 'translateY(0)';
            }, 300);
        }
        
        if (subtitle) {
            subtitle.style.opacity = '0';
            subtitle.style.transform = 'translateY(20px)';
            subtitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                subtitle.style.opacity = '1';
                subtitle.style.transform = 'translateY(0)';
            }, 500);
        }
        
        if (cta) {
            cta.style.opacity = '0';
            cta.style.transform = 'translateY(20px)';
            cta.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                cta.style.opacity = '1';
                cta.style.transform = 'translateY(0)';
            }, 700);
        }
        
        if (badge) {
            badge.style.opacity = '0';
            badge.style.transform = 'translateY(-20px)';
            badge.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                badge.style.opacity = '1';
                badge.style.transform = 'translateY(0)';
            }, 200);
        }
    }
    
    // Run animations
    animateOnLoad();
    
    // Add glow pulse animation to CTA
    function pulseGlow() {
        const cta = document.querySelector('.cta');
        if (cta) {
            cta.style.animation = 'pulse-glow 3s infinite';
        }
    }
    
    setTimeout(pulseGlow, 2000);
});

// CSS keyframes for pulse animation (added via JavaScript)
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse-glow {
        0%, 100% {
            box-shadow: inset 0px 0px 20px 4px rgba(255, 255, 255, 0.25);
        }
        50% {
            box-shadow: inset 0px 0px 30px 6px rgba(255, 255, 255, 0.4);
        }
    }
    
    @keyframes fade-in-up {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);