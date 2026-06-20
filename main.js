// Navbar and Back to Top scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

// Back to top functionality
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Menu Filtering
function filterMenu(category) {
    const items = document.querySelectorAll('.menu-item');
    const btns = document.querySelectorAll('.tab-btn');

    btns.forEach(btn => {
        btn.classList.remove('active');
        if(btn.querySelector('span').textContent.toLowerCase() === category ||
           (category === 'todos' && btn.querySelector('span').textContent.toLowerCase() === 'todos')) {
            btn.classList.add('active');
        }
    });

    items.forEach((item, index) => {
        if (category === 'todos' || item.getAttribute('data-category') === category) {
            item.style.display = 'flex';
            gsap.fromTo(item,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', delay: index * 0.05 }
            );
        } else {
            item.style.display = 'none';
        }
    });
}

// Form Handling with Validation
const resForm = document.getElementById('resForm');
const resFeedback = document.getElementById('resFeedback');

if (resForm) {
    // Set min date to today
    const dateInput = document.getElementById('res-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    resForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple validation check
        const email = document.getElementById('res-email').value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            alert('Por favor, ingrese un correo electrónico válido.');
            return;
        }

        const btn = resForm.querySelector('.res-btn');
        btn.classList.add('loading');

        setTimeout(() => {
            resForm.reset();
            btn.classList.remove('loading');
            resFeedback.classList.add('show');

            // Set min date again after reset
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.setAttribute('min', today);
            }

            setTimeout(() => {
                resFeedback.classList.remove('show');
            }, 5000);
        }, 2000);
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

if (themeToggle) {
    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        html.classList.remove('light', 'dark');
        html.classList.add(savedTheme);
        if (savedTheme === 'dark') {
            themeToggle.classList.add('dark-mode');
        }
    }

    themeToggle.addEventListener('click', () => {
        const isDark = html.classList.toggle('dark');
        html.classList.toggle('light', !isDark);

        if (isDark) {
            themeToggle.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }

        // Animate theme change
        gsap.to('body', {
            duration: 0.3,
            ease: 'power2.out'
        });
    });
}
