// Smooth scroll for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Hamburger menu
        const ham = document.getElementById('hamburger');
        const mob = document.getElementById('mobileMenu');
        ham.addEventListener('click', () => {
            ham.classList.toggle('open');
            mob.classList.toggle('open');
        });
        mob.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                ham.classList.remove('open');
                mob.classList.remove('open');
            });
        });

        // Real form submission via Formspree
        document.getElementById('quoteForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            try {
                const res = await fetch(this.action, {
                    method: 'POST',
                    body: new FormData(this),
                    headers: { 'Accept': 'application/json' }
                });
                if (res.ok) {
                    this.innerHTML = '<div style="text-align:center; padding: 2rem;"><h3 style="color: var(--success); margin-bottom: 1rem;">✅ Request Received!</h3><p>Tony will call you within 2 hours.</p><p style="margin-top:1rem;"><strong><a href="tel:4074480003" style="color: var(--primary);">📞 (407) 448-0003</a></strong> — or he\'ll reach out to you.</p></div>';
                } else {
                    submitBtn.textContent = 'Try Again';
                    submitBtn.disabled = false;
                    alert('Something went wrong. Please call Tony directly at (407) 448-0003.');
                }
            } catch {
                submitBtn.textContent = 'Try Again';
                submitBtn.disabled = false;
                alert('Network error. Please call Tony directly at (407) 448-0003.');
            }
        });

        // Navbar background on scroll
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(26, 54, 93, 0.95)';
            } else {
                navbar.style.background = '#1a365d';
            }
        });

        // Add animation on page load
        document.addEventListener('DOMContentLoaded', function() {
            const sections = document.querySelectorAll('section');
            sections.forEach(section => { section.classList.add('animate-in'); });
        });
