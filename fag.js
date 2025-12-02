// مدیریت بخش سوالات متداول
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // بستن بقیه آیتم‌ها
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // باز/بستن آیتم جاری
            item.classList.toggle('active');
        });
    });
    
    // جستجو در سوالات متداول
    const faqSearch = document.getElementById('faqSearch');
    if (faqSearch) {
        faqSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            faqItems.forEach(item => {
                const questionText = item.querySelector('.faq-question span').textContent.toLowerCase();
                const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();
                
                if (questionText.includes(searchTerm) || answerText.includes(searchTerm)) {
                    item.style.display = 'block';
                    
                    // باز کردن آیتم‌های حاوی کلمه جستجو شده
                    if (searchTerm.length > 0) {
                        item.classList.add('active');
                    }
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
    
    // فیلتر سوالات بر اساس دسته‌بندی
    const categoryFilters = document.querySelectorAll('.faq-filter');
    if (categoryFilters.length > 0) {
        categoryFilters.forEach(filter => {
            filter.addEventListener('click', function(e) {
                e.preventDefault();
                
                const category = this.getAttribute('data-category');
                
                // فعال کردن فیلتر انتخاب شده
                categoryFilters.forEach(f => f.classList.remove('active'));
                this.classList.add('active');
                
                // نمایش سوالات مربوط به دسته‌بندی
                faqItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    
                    if (category === 'all' || itemCategory === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // جمع‌آوری و نمایش آماری از سوالات
    function updateFAQStats() {
        const totalQuestions = faqItems.length;
        const answeredQuestions = document.querySelectorAll('.faq-item.answered').length;
        
        const statsElement = document.getElementById('faqStats');
        if (statsElement) {
            statsElement.textContent = `${answeredQuestions} از ${totalQuestions} سوال پاسخ داده شده`;
        }
    }
    
    // راه‌اندازی آماری در صورت وجود
    if (faqItems.length > 0) {
        updateFAQStats();
        
        // علامت‌گذاری سوالات پاسخ داده شده
        faqItems.forEach(item => {
            if (item.querySelector('.faq-answer').textContent.trim().length > 0) {
                item.classList.add('answered');
            }
        });
    }
    
    // افزودن قابلیت ارسال سوال جدید
    const askQuestionForm = document.getElementById('askQuestionForm');
    if (askQuestionForm) {
        askQuestionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const questionInput = this.querySelector('textarea[name="newQuestion"]');
            const questionText = questionInput.value.trim();
            
            if (questionText.length > 0) {
                // نمایش پیام موفقیت
                alert('سوال شما با موفقیت ارسال شد. در اسرع وقت پاسخ آن را در این بخش خواهید دید.');
                
                // ریست فرم
                questionInput.value = '';
                
                // در حالت واقعی، اینجا سوال به سرور ارسال می‌شود
                console.log('New question submitted:', questionText);
            } else {
                alert('لطفاً سوال خود را وارد کنید.');
            }
        });
    }
});

// تابع برای باز کردن یک سوال خاص
function openFAQ(id) {
    const faqItem = document.getElementById(`faq-${id}`);
    if (faqItem) {
        // بستن بقیه سوالات
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item.id !== `faq-${id}`) {
                item.classList.remove('active');
            }
        });
        
        // باز کردن سوال مورد نظر
        faqItem.classList.add('active');
        
        // اسکرول به سوال
        faqItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// تابع برای جستجوی پیشرفته در سوالات
function searchFAQs(term) {
    const faqItems = document.querySelectorAll('.faq-item');
    let found = false;
    
    faqItems.forEach(item => {
        const questionText = item.querySelector('.faq-question span').textContent.toLowerCase();
        const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();
        
        if (questionText.includes(term.toLowerCase()) || answerText.includes(term.toLowerCase())) {
            item.style.display = 'block';
            item.classList.add('active');
            found = true;
            
            if (!found) {
                item.scrollIntoView({ behavior: 'smooth', block: 'center' });
                found = true;
            }
        } else {
            item.style.display = 'none';
        }
    });
    
    // نمایش پیام در صورت عدم یافتن نتیجه
    const noResults = document.getElementById('noResults');
    if (noResults) {
        noResults.style.display = found ? 'none' : 'block';
    }
    
    return found;
}