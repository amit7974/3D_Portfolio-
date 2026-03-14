        // ===== PRELOADER =====
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('preloader').classList.add('hide');
            }, 1200);
        });

        // ===== CUSTOM CURSOR =====
        const dot = document.getElementById('cursorDot');
        const ring = document.getElementById('cursorRing');
        let isTouchDevice = 'ontouchstart' in window;

        if (!isTouchDevice) {
            document.addEventListener('mousemove', (e) => {
                dot.style.left = e.clientX - 4 + 'px';
                dot.style.top = e.clientY - 4 + 'px';
                ring.style.left = e.clientX - 20 + 'px';
                ring.style.top = e.clientY - 20 + 'px';
            });
        } else {
            dot.style.display = 'none';
            ring.style.display = 'none';
        }

        // ===== HAMBURGER =====
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-menu a').forEach(l => {
            l.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });

        // ===== NAVBAR SCROLL =====
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 80);
        });

        // ===== ACTIVE NAV =====
        const sections = document.querySelectorAll('section[id]');
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset + 200;
            sections.forEach(sec => {
                const top = sec.offsetTop;
                const height = sec.offsetHeight;
                const id = sec.getAttribute('id');
                const link = document.querySelector(`.nav-menu a[href="#${id}"]`);
                if (link) {
                    link.classList.toggle('active', scrollY >= top && scrollY < top + height);
                }
            });
        });

        // ===== BACK TO TOP =====
        const backTop = document.getElementById('backTop');
        window.addEventListener('scroll', () => {
            backTop.classList.toggle('show', window.scrollY > 500);
        });
        backTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // ===== TYPEWRITER =====
        const roles = [
            'Software Developer',
            'Guidewire Developer',
            'Java Specialist',
            'Full Stack Developer',
            'Spring Boot Expert'
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typeEl = document.getElementById('typewriter');

        function typeWriter() {
            const current = roles[roleIndex];
            if (isDeleting) {
                typeEl.textContent = current.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typeEl.textContent = current.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === current.length) {
                speed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 500;
            }

            setTimeout(typeWriter, speed);
        }

        typeWriter();

        // ===== SKILL FILTER =====
        function filterSkills(cat) {
            document.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
            event.target.classList.add('active');

            document.querySelectorAll('.skill-card').forEach(card => {
                if (cat === 'all' || card.dataset.category === cat) {
                    card.style.display = 'block';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => { card.style.display = 'none'; }, 400);
                }
            });
        }

        // ===== SCROLL REVEAL =====
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

        // ===== FORM =====
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            document.getElementById('successModal').classList.add('active');
            e.target.reset();
        });

        function closeModal() {
            document.getElementById('successModal').classList.remove('active');
        }

        document.getElementById('successModal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('successModal')) closeModal();
        });
