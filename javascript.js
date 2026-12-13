/* =========================================================
   PORTFOLIO - TOMI MARBUN
   Aesthetic & Interactive JavaScript
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* -----------------------------------------------------
       1. NAVBAR & BACK TO TOP (Efek Scroll)
       ----------------------------------------------------- */
    const navbar = document.querySelector('.navbar');
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    backToTop.setAttribute('aria-label', 'Kembali ke atas');
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
        // Navbar blur
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top
        if (window.scrollY > 400) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }

        // Parallax Effect pada Foto Profil (Ring berputar ikut scroll)
        const heroImage = document.querySelector('.hero-image');
        if (heroImage && window.scrollY < window.innerHeight) {
            heroImage.style.transform = `translateY(${window.scrollY * 0.15}px)`;
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* -----------------------------------------------------
       2. MOBILE MENU
       ----------------------------------------------------- */
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '<span></span><span></span><span></span>';
    navbar.appendChild(hamburger);

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    /* -----------------------------------------------------
       3. ACTIVE LINK SAAT SCROLL
       ----------------------------------------------------- */
    const sections = document.querySelectorAll('section[id], header[id]');
    const navItems = document.querySelectorAll('.nav-links a');

    function updateActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            if (scrollPos >= section.offsetTop) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    /* -----------------------------------------------------
       4. STAGGERED REVEAL (Animasi Muncul Bergantian)
       ----------------------------------------------------- */
    const revealTargets = document.querySelectorAll(
        '.about-section, .skills-section, .portfolio-section, .contact-section, footer, .skill-card, .portfolio-card'
    );

    // Tambahkan delay berurutan untuk kartu-kartu
    revealTargets.forEach((el, index) => {
        el.classList.add('reveal');
        // Memberikan delay animasi bertahap (0.1s, 0.2s, dst)
        el.style.transitionDelay = `${(index % 4) * 0.1}s`; 
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealTargets.forEach(el => observer.observe(el));

    /* -----------------------------------------------------
       5. 3D TILT EFFECT (Kartu Miring Mengikuti Kursor)
       ----------------------------------------------------- */
    const tiltCards = document.querySelectorAll('.skill-card, .portfolio-card');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Hitung derajat kemiringan (maksimal 10 derajat)
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = 'none'; // Hapus transisi agar pergerakan instan
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease'; // Kembalikan transisi saat kursor pergi
        });
    });

    /* -----------------------------------------------------
       6. LIGHTBOX PORTFOLIO
       ----------------------------------------------------- */
    const portfolioImages = document.querySelectorAll('.portfolio-card img');

    if (portfolioImages.length > 0) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <span class="lightbox-close">&times;</span>
            <img src="" alt="Preview">
        `;
        document.body.appendChild(lightbox);

        const lightboxImg = lightbox.querySelector('img');
        const closeBtn = lightbox.querySelector('.lightbox-close');

        portfolioImages.forEach(img => {
            img.addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('open');
                document.body.style.overflow = 'hidden';
            });
        });

        function closeLightbox() {
            lightbox.classList.remove('open');
            document.body.style.overflow = '';
        }

        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('open')) {
                closeLightbox();
            }
        });
    }

    /* -----------------------------------------------------
       7. SMOOTH SCROLL (Fallback)
       ----------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});