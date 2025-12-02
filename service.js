// مدیریت بخش خدمات
document.addEventListener('DOMContentLoaded', function() {
    // پیمایش به بخش‌های خاص خدمات
    const hash = window.location.hash;
    if (hash) {
        setTimeout(function() {
            const targetElement = document.querySelector(hash);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        }, 500);
    }
    
    // انیمیشن کارت‌های خدمات
    const serviceCards = document.querySelectorAll('.service-card');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });
    
    serviceCards.forEach(card => {
        observer.observe(card);
    });
    
    // مدیریت دکمه‌های درخواست خدمات
    const serviceButtons = document.querySelectorAll('.service-detail .btn-primary');
    
    serviceButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const serviceTitle = this.closest('.service-detail').querySelector('.service-detail-title').textContent;
            
            // ذخیره نوع سرویس در localStorage برای صفحه تماس
            localStorage.setItem('selectedService', serviceTitle);
            
            // هدایت به صفحه تماس
            window.location.href = 'contact.html';
        });
    });
    
    // نمایش پیام در صورت انتخاب سرویس از صفحه تماس
    if (window.location.pathname.includes('contact.html')) {
        const selectedService = localStorage.getItem('selectedService');
        if (selectedService) {
            const serviceSelect = document.getElementById('service');
            if (serviceSelect) {
                // پیدا کردن آپشن متناظر با سرویس انتخاب شده
                Array.from(serviceSelect.options).forEach(option => {
                    if (option.text.includes(selectedService) || selectedService.includes(option.text)) {
                        option.selected = true;
                    }
                });
                
                // پاک کردن از localStorage
                localStorage.removeItem('selectedService');
            }
        }
    }
    
    // مدیریت اسکرول برای بخش‌های مختلف خدمات
    const serviceNav = document.querySelector('.service-nav');
    if (serviceNav) {
        const serviceLinks = serviceNav.querySelectorAll('a');
        
        serviceLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
});

// تابع برای نمایش اطلاعات سرویس
function showServiceDetails(serviceId) {
    const serviceElement = document.getElementById(serviceId);
    if (serviceElement) {
        window.scrollTo({
            top: serviceElement.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// تابع برای فیلتر کردن خدمات
function filterServices(category) {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}