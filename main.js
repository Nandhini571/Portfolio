// ======================== NAVBAR SCROLL EFFECT ========================
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('window-scroll');
    } else {
        nav.classList.remove('window-scroll');
    }
});

// ======================== MOBILE MENU TOGGLE ========================
const navMenu = document.getElementById('nav-menu');
const openMenuBtn = document.getElementById('open-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');

const openNav = () => {
    navMenu.classList.add('show');
    openMenuBtn.style.display = 'none';
    closeMenuBtn.style.display = 'inline-flex';
};

const closeNav = () => {
    navMenu.classList.remove('show');
    closeMenuBtn.style.display = 'none';
    openMenuBtn.style.display = 'inline-flex';
};

openMenuBtn.addEventListener('click', openNav);
closeMenuBtn.addEventListener('click', closeNav);

// Close navigation menu when any link is clicked on smaller screens
const navLinks = document.querySelectorAll('.nav__menu a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            closeNav();
        }
    });
});

// ======================== SCROLLSPY / ACTIVE NAV LINK ========================
const sections = document.querySelectorAll('header, section');

const updateActiveNav = () => {
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPosition >= top && scrollPosition < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}` || (id === 'home' && link.getAttribute('href') === '#')) {
                    link.classList.add('active');
                }
            });
        }
    });
};

window.addEventListener('scroll', updateActiveNav);

// ======================== CONTACT FORM HANDLING ========================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        formStatus.textContent = 'Thank you! Your message has been sent successfully.';
        formStatus.className = 'form__status success';

        contactForm.reset();

        setTimeout(() => {
            formStatus.textContent = '';
            formStatus.className = 'form__status';
        }, 5000);
    });
}
