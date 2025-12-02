// لودر صفحه با لوگو
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader');
    const loaderContent = document.querySelector('.loader-content');
    
    // ایجاد عنصر لوگو برای لودر
    const loaderLogo = document.createElement('img');
    loaderLogo.src = 'logo.png';
    loaderLogo.alt = 'VisaGo Logo';
    loaderLogo.className = 'loader-logo';
    loaderLogo.style.height = '80px';
    loaderLogo.style.marginBottom = '2rem';
    
    // حذف لوگو متن و اضافه کردن لوگو تصویر
    const visaLogo = document.querySelector('.loader .visa-logo');
    if (visaLogo) {
        visaLogo.remove();
    }
    
    // اضافه کردن لوگو به لودر
    if (loaderContent) {
        loaderContent.insertBefore(loaderLogo, loaderContent.firstChild);
    }
    
    setTimeout(function() {
        loader.classList.add('fade-out');
    }, 1000);
});

// منوی همبرگری
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// بستن منو هنگام کلیک روی لینک
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', function() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// تغییر استایل هدر هنگام اسکرول
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const backToTop = document.getElementById('backToTop');
    
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
        backToTop.classList.add('visible');
    } else {
        header.classList.remove('scrolled');
        backToTop.classList.remove('visible');
    }
});

// دکمه بازگشت به بالا
document.getElementById('backToTop').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// شمارنده آمار
function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(function() {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// راه‌اندازی شمارنده‌ها
function initCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        animateCounter(stat, target, 2000);
    });
}

// راه‌اندازی شمارنده‌ها هنگام اسکرول به بخش آمار
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            initCounters();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    observer.observe(statsSection);
}

// فعال کردن لینک‌های هدر
document.querySelectorAll('.nav-link').forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// افزودن افکت اسکرول نرم برای لینک‌های داخلی
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href !== '#') {
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// راه‌اندازی انیمیشن‌های هنگام اسکرول
function initScrollAnimations() {
    const elements = document.querySelectorAll('.service-card, .value-card, .team-card, .process-step');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });
}

// راه‌اندازی انیمیشن‌ها پس از لود صفحه
window.addEventListener('load', function() {
    initScrollAnimations();
});