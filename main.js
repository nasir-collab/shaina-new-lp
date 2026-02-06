document.addEventListener('DOMContentLoaded', () => {
    // Form submission handling
    const form = document.querySelector('#dealer-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Inquiry Sent Successfully!';
            btn.style.background = '#059669';
            btn.style.opacity = '1';

            setTimeout(() => {
                form.reset();
                btn.innerHTML = originalText;
                btn.style.background = 'var(--primary)';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });

    // Simple scroll animation trigger
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.benefit-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

    // Sticky nav logic
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(26, 26, 26, 0.95)';
            nav.style.backdropFilter = 'blur(10px)';
            nav.style.position = 'fixed';
            nav.style.padding = '1rem 0';
            nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            nav.style.background = 'transparent';
            nav.style.backdropFilter = 'none';
            nav.style.position = 'absolute';
            nav.style.padding = '1.5rem 0';
            nav.style.boxShadow = 'none';
        }
    });
});
