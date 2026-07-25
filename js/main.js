document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       Loading Screen Logic
       ========================================================================== */
    const loader = document.getElementById('loader');
    
    // Minimum loading time for the aesthetic effect (2 seconds)
    setTimeout(() => {
        // Wait for page to fully load
        window.addEventListener('load', () => {
            hideLoader();
        });
        
        // If already loaded
        if (document.readyState === 'complete') {
            hideLoader();
        }
    }, 2000);

    function hideLoader() {
        if(loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 1000); // Wait for fade out
        }
    }

    /* ==========================================================================
       Cinematic Intro (Door Opening)
       ========================================================================== */
    const openBtn = document.getElementById('open-invitation');
    const introContainer = document.getElementById('intro');
    const mainContent = document.getElementById('main-content');

    if (openBtn && introContainer && mainContent) {
        openBtn.addEventListener('click', () => {
            // Show main content behind the doors BEFORE they open
            mainContent.classList.remove('hidden');
            
            // Add opening animation class
            introContainer.classList.add('doors-opening');
            
            // Try to play music automatically when they click (browser policy allows this)
            playAudio();
            
            // Initialize particles and scroll observer immediately so they are running behind the doors
            createParticles();
            initScrollAnimations();
            
            // Trigger immediate reveal for hero section so it's ready as doors open
            setTimeout(() => {
                document.querySelectorAll('.hero-section .reveal').forEach(el => {
                    el.classList.add('active');
                });
                // Start sequential name animation
                const seqContainer = document.querySelector('.sequential-names');
                if (seqContainer) seqContainer.classList.add('start-sequence');
            }, 100);

            // Wait for animation to finish, then completely hide intro container to allow clicks
            setTimeout(() => {
                introContainer.style.display = 'none';
            }, 3000); 
        });
    }

    /* ==========================================================================
       Countdown Timer Logic (29 August 2026)
       ========================================================================== */
    const countDownDate = new Date("Aug 29, 2026 18:00:00").getTime();

    const x = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if (distance < 0) {
            clearInterval(x);
            document.getElementById("days").innerHTML = "00";
            document.getElementById("hours").innerHTML = "00";
            document.getElementById("minutes").innerHTML = "00";
            document.getElementById("seconds").innerHTML = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
        document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');
    }, 1000);

    /* ==========================================================================
       Scroll Animations (Intersection Observer)
       ========================================================================== */
    function initScrollAnimations() {
        const reveals = document.querySelectorAll('.reveal, .reveal-slide-left, .reveal-slide-right');

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15 // Trigger when 15% of element is visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, observerOptions);

        reveals.forEach(reveal => {
            observer.observe(reveal);
        });
    }

    /* ==========================================================================
       Floating Particles Effect
       ========================================================================== */
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleCount = 30; // Not too many to maintain performance

        for (let i = 0; i < particleCount; i++) {
            createSingleParticle(particlesContainer);
        }
    }

    function createSingleParticle(container) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize size, position, and animation duration
        const size = Math.random() * 5 + 2; // 2px to 7px
        const left = Math.random() * 100; // 0% to 100%
        const duration = Math.random() * 10 + 10; // 10s to 20s
        const delay = Math.random() * 10; // 0s to 10s

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}vw`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        container.appendChild(particle);

        // Remove and recreate particle after animation ends to keep it infinite but organic
        setTimeout(() => {
            particle.remove();
            createSingleParticle(container);
        }, (duration + delay) * 1000);
    }

    /* ==========================================================================
       Audio Control
       ========================================================================== */
    const audio = document.getElementById('bg-music');
    const muteToggleBtn = document.getElementById('mute-toggle');

    function playAudio() {
        if(audio) {
            audio.play().then(() => {
                if(muteToggleBtn) muteToggleBtn.classList.add('playing');
            }).catch(e => {
                console.log("Audio autoplay was prevented by browser.");
            });
        }
    }

    // Sequential Quran Recitation Logic (Surah Ar-Rum, starts at Ayah 21)
    if (audio) {
        let currentAyah = 21;
        audio.addEventListener('ended', () => {
            currentAyah++;
            if (currentAyah > 60) {
                currentAyah = 21; // Loop back if the Surah ends
            }
            const ayahStr = currentAyah.toString().padStart(3, '0');
            audio.src = `https://everyayah.com/data/Alafasy_128kbps/030${ayahStr}.mp3`;
            playAudio();
        });
    }

    if (muteToggleBtn && audio) {
        muteToggleBtn.addEventListener('click', () => {
            audio.muted = !audio.muted;
            const icon = muteToggleBtn.querySelector('i');
            
            if (audio.muted) {
                icon.classList.remove('fa-volume-up');
                icon.classList.add('fa-volume-mute');
                muteToggleBtn.classList.remove('playing');
            } else {
                icon.classList.remove('fa-volume-mute');
                icon.classList.add('fa-volume-up');
                muteToggleBtn.classList.add('playing');
            }
        });
    }

    /* ==========================================================================
       Custom Cursor Logic
       ========================================================================== */
    const cursor = document.querySelector('.custom-cursor');
    const cursorFollower = document.querySelector('.custom-cursor-follower');

    if (cursor && cursorFollower && window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 50);
        });

        // Expand cursor on hoverable elements
        const hoverables = document.querySelectorAll('a, button, input, select');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '15px';
                cursor.style.height = '15px';
                cursor.style.background = 'rgba(212, 175, 55, 0.5)';
                cursorFollower.style.borderColor = 'transparent';
                cursorFollower.style.width = '50px';
                cursorFollower.style.height = '50px';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '10px';
                cursor.style.height = '10px';
                cursor.style.background = 'var(--color-gold)';
                cursorFollower.style.borderColor = 'rgba(212, 175, 55, 0.6)';
                cursorFollower.style.width = '40px';
                cursorFollower.style.height = '40px';
            });
        });
    }

    /* ==========================================================================
       Parallax Background Logic
       ========================================================================== */
    window.addEventListener('scroll', () => {
        const parallaxBg = document.querySelector('.parallax-bg');
        if (parallaxBg) {
            let scrollPosition = window.pageYOffset;
            parallaxBg.style.transform = 'translateY(' + scrollPosition * 0.3 + 'px)';
        }
    });

    /* ==========================================================================
       RSVP Form Submission (WhatsApp)
       ========================================================================== */
    const rsvpForm = document.getElementById('rsvp-form');
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('guest-name').value;
            const status = document.getElementById('guest-status').value;
            
            if (name && status) {
                const phoneNumber = '201024791856';
                const message = `مرحباً، أنا ${name}. بخصوص دعوة الزفاف: ${status}.`;
                const encodedMessage = encodeURIComponent(message);
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
                window.open(whatsappUrl, '_blank');
            }
        });
    }

});
