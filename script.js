document.addEventListener('DOMContentLoaded', () => {
    // ---- Navigation Menu UI ----
    const menuBtn = document.getElementById('menuBtn');
    const navOverlay = document.getElementById('navOverlay');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            navOverlay.classList.add('active');
            menuBtn.classList.add('open');
        } else {
            navOverlay.classList.remove('active');
            menuBtn.classList.remove('open');
        }
    }

    menuBtn.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) toggleMenu();
        });
    });

    // ---- Cherry Blossom Effect ----
    const blossomToggle = document.getElementById('blossomToggle');
    const blossomContainer = document.getElementById('blossomContainer');
    
    // Minimal aesthetic parameters
    const MAX_PETALS = 15; 
    let blossomsActive = false; // Start off (or true if user prefers)
    let petalsArray = [];

    function createPetal() {
        if (!blossomsActive || petalsArray.length >= MAX_PETALS) return;
        
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Randomize size, fall duration, horizontal start, and delay
        const size = Math.random() * 8 + 8; // 8px to 16px
        petal.style.width = `${size}px`;
        petal.style.height = `${size * 0.8}px`;
        
        petal.style.left = `${Math.random() * 100}vw`;
        
        const duration = Math.random() * 5 + 7; // 7s to 12s falling
        petal.style.animationDuration = `${duration}s`;
        
        blossomContainer.appendChild(petal);
        petalsArray.push(petal);
        
        // Remove petal when it finishes its animation
        setTimeout(() => {
            if (petal.parentNode === blossomContainer) {
                petal.remove();
                petalsArray = petalsArray.filter(p => p !== petal);
            }
        }, duration * 1000);
    }
    
    let petalInterval;

    function toggleBlossoms() {
        blossomsActive = !blossomsActive;
        if (blossomsActive) {
            blossomToggle.classList.add('active');
            // Create a petal slowly over time
            petalInterval = setInterval(createPetal, 800);
        } else {
            blossomToggle.classList.remove('active');
            clearInterval(petalInterval);
            // Clear existing
            blossomContainer.innerHTML = '';
            petalsArray = [];
        }
    }

    blossomToggle.addEventListener('click', toggleBlossoms);
    
    // Auto-start blossoms if desired (uncomment next line)
    // toggleBlossoms();
});
