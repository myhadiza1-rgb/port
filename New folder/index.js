// --- Dark/Light Mode Switch Control ---
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

if (localStorage.getItem('theme-preference') === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeToggle.addEventListener('click', () => {
    let activeTheme = document.documentElement.getAttribute('data-theme');
    if (activeTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme-preference', 'light');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme-preference', 'dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
});

// --- Mobile Hamburger Navigation Drawer ---
const mobileMenuButton = document.getElementById('mobile-menu');
const mainNavLinks = document.querySelector('.nav-links');

mobileMenuButton.addEventListener('click', () => {
    mainNavLinks.classList.toggle('active');
    mobileMenuButton.querySelector('i').classList.toggle('fa-bars');
    mobileMenuButton.querySelector('i').classList.toggle('fa-xmark');
});

document.querySelectorAll('.nav-links a').forEach(linkItem => {
    linkItem.addEventListener('click', () => {
        mainNavLinks.classList.remove('active');
        mobileMenuButton.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
    });
});

// --- Clinical Insight Accordions ---
document.querySelectorAll('.faq-question').forEach(accordionHeader => {
    accordionHeader.addEventListener('click', () => {
        const itemParent = accordionHeader.parentElement;
        const targetAnswer = accordionHeader.nextElementSibling;
        
        if (itemParent.classList.contains('active')) {
            targetAnswer.style.maxHeight = null;
            itemParent.classList.remove('active');
        } else {
            document.querySelectorAll('.faq-item').forEach(activeItem => {
                activeItem.classList.remove('active');
                activeItem.querySelector('.faq-answer').style.maxHeight = null;
            });
            targetAnswer.style.maxHeight = targetAnswer.scrollHeight + "px";
            itemParent.classList.add('active');
        }
    });
});

// --- Automated Stat Value Incrementor ---
const numericCounters = document.querySelectorAll('.counter');
const animationSpeedFactor = 100;

const triggerStatCountup = () => {
    numericCounters.forEach(counterItem => {
        const calculateIncrement = () => {
            const quantitativeTarget = +counterItem.getAttribute('data-target');
            const immediateValue = +counterItem.innerText;
            const stepIncrement = Math.ceil(quantitativeTarget / animationSpeedFactor);

            if (immediateValue < quantitativeTarget) {
                counterItem.innerText = immediateValue + stepIncrement;
                setTimeout(calculateIncrement, 25);
            } else {
                counterItem.innerText = quantitativeTarget + "+";
            }
        };
        calculateIncrement();
    });
};

// --- Viewport Intersection Animation Manager ---
const viewObserverOptions = { threshold: 0.15 };
let isCounterActive = false;

const viewportObserver = new IntersectionObserver((monitoredEntries) => {
    monitoredEntries.forEach(entryItem => {
        if (entryItem.isIntersecting) {
            if (entryItem.target.classList.contains('stats-section') && !isCounterActive) {
                triggerStatCountup();
                isCounterActive = true;
            }
            entryItem.target.classList.add('reveal-active');
        }
    });
}, viewObserverOptions);

document.querySelectorAll('section, .card-glass, .timeline-item').forEach(targetElement => {
    targetElement.classList.add('reveal-hidden');
    viewportObserver.observe(targetElement);
});

// Programmatic injection for performant hardware-accelerated scroll rules
const scrollStyles = document.createElement('style');
scrollStyles.innerHTML = `
  .reveal-hidden { opacity: 0; transform: translateY(25px); transition: opacity 0.7s cubic-bezier(0.25, 1, 0.5, 1), transform 0.7s cubic-bezier(0.25, 1, 0.5, 1); }
  .reveal-active { opacity: 1 !important; transform: translateY(0) !important; }
`;
document.head.appendChild(scrollStyles);

// --- Return To Top Interaction Handler ---
const scrollToTopButton = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 450) {
        scrollToTopButton.classList.add('show');
    } else {
        scrollToTopButton.classList.remove('show');
    }
});
scrollToTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// --- Form Validation & Submission ---
document.getElementById('booking-form').addEventListener('submit', (formEvent) => {
    formEvent.preventDefault();
    alert('Thank you for connecting with Dr. Edward Danso. Your operational outreach inquiry has been safely directed to our desk.');
    formEvent.target.reset();
});