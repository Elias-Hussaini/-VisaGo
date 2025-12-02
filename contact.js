// مدیریت فرم تماس
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // اعتبارسنجی فرم
            if (validateForm()) {
                // شبیه‌سازی ارسال فرم
                const formData = new FormData(contactForm);
                const formObject = Object.fromEntries(formData);
                
                // نمایش پیام موفقیت
                showMessage('درخواست شما با موفقیت ثبت شد. در اسرع وقت با شما تماس خواهیم گرفت.', 'success');
                
                // ریست فرم
                contactForm.reset();
                
                // ذخیره در localStorage (شبیه‌سازی)
                saveContactRequest(formObject);
                
                // اسکرول به پیام
                formMessage.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // اعتبارسنجی فرم
    function validateForm() {
        const name = document.getElementById('name');
        const phone = document.getElementById('phone');
        const service = document.getElementById('service');
        const message = document.getElementById('message');
        const consent = document.getElementById('consent');
        
        let isValid = true;
        
        // اعتبارسنجی نام
        if (!name.value.trim()) {
            showError(name, 'لطفاً نام و نام خانوادگی خود را وارد کنید');
            isValid = false;
        } else {
            clearError(name);
        }
        
        // اعتبارسنجی شماره تلفن
        const phoneRegex = /^[\d\s\-+\(\)]{10,}$/;
        if (!phone.value.trim()) {
            showError(phone, 'لطفاً شماره تماس خود را وارد کنید');
            isValid = false;
        } else if (!phoneRegex.test(phone.value)) {
            showError(phone, 'لطفاً شماره تماس معتبر وارد کنید');
            isValid = false;
        } else {
            clearError(phone);
        }
        
        // اعتبارسنجی خدمات
        if (!service.value) {
            showError(service, 'لطفاً نوع خدمات مورد نظر خود را انتخاب کنید');
            isValid = false;
        } else {
            clearError(service);
        }
        
        // اعتبارسنجی پیام
        if (!message.value.trim()) {
            showError(message, 'لطفاً پیام خود را وارد کنید');
            isValid = false;
        } else if (message.value.trim().length < 10) {
            showError(message, 'پیام شما باید حداقل ۱۰ کاراکتر باشد');
            isValid = false;
        } else {
            clearError(message);
        }
        
        // اعتبارسنجی موافقت با قوانین
        if (!consent.checked) {
            showError(consent, 'لطفاً با قوانین و مقررات موافقت کنید');
            isValid = false;
        } else {
            clearError(consent);
        }
        
        return isValid;
    }
    
    // نمایش خطا
    function showError(element, message) {
        const formGroup = element.closest('.form-group');
        let errorElement = formGroup.querySelector('.error-message');
        
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            formGroup.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        element.style.borderColor = 'var(--error-color)';
    }
    
    // پاک کردن خطا
    function clearError(element) {
        const formGroup = element.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.remove();
        }
        
        element.style.borderColor = '';
    }
    
    // نمایش پیام
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        
        // مخفی کردن پیام بعد از ۵ ثانیه
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
    
    // ذخیره درخواست تماس (شبیه‌سازی)
    function saveContactRequest(data) {
        let requests = JSON.parse(localStorage.getItem('contactRequests')) || [];
        requests.push({
            ...data,
            date: new Date().toISOString(),
            id: Date.now()
        });
        
        localStorage.setItem('contactRequests', JSON.stringify(requests));
        console.log('Contact request saved:', data);
    }
    
    // مدیریت کلیک روی دکمه‌های شبکه‌های اجتماعی
    const socialButtons = document.querySelectorAll('.social-button');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.classList.contains('instagram') ? 'اینستاگرام' :
                           this.classList.contains('telegram') ? 'تلگرام' : 'واتس‌اپ';
            
            alert(`به زودی به صفحه ${platform} ما هدایت خواهید شد.`);
            
            // در حالت واقعی، اینجا کاربر به صفحه شبکه اجتماعی هدایت می‌شود
            // window.location.href = 'لینک شبکه اجتماعی';
        });
    });
    
    // انیمیشن بخش تماس
    const contactCards = document.querySelectorAll('.contact-card');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });
    
    contactCards.forEach(card => {
        observer.observe(card);
    });
    
    // مدیریت سوالات متداول
    const faqItems = document.querySelectorAll('.contact-faq .faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // بستن بقیه آیتم‌ها
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // باز/بستن آیتم جاری
            item.classList.toggle('active');
        });
    });
});

// تابع برای پر کردن خودکار فرم بر اساس سرویس انتخاب شده
function autoFillService(serviceName) {
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
        for (let i = 0; i < serviceSelect.options.length; i++) {
            if (serviceSelect.options[i].text.includes(serviceName)) {
                serviceSelect.selectedIndex = i;
                break;
            }
        }
    }
}

// راه‌اندازی نقشه (شبیه‌سازی)
function initMap() {
    console.log('Map would be initialized here with Google Maps or Leaflet');
    
    // در حالت واقعی، اینجا نقشه گوگل یا Leaflet راه‌اندازی می‌شود
    // const map = L.map('map').setView([35.6892, 51.3890], 13);
    // L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
}