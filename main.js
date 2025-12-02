// سوالات متداول
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // بستن سایر آیتم‌ها
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // باز/بسته کردن آیتم جاری
            item.classList.toggle('active');
        });
    });
    
    // باز کردن اولین سوال به طور پیش‌فرض
    if (faqItems.length > 0) {
        faqItems[0].classList.add('active');
    }
});