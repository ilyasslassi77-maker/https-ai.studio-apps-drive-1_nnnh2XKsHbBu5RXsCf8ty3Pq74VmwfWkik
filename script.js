// متغيرات عامة
let currentPage = 0;
const totalPages = 8;

// تحديث عرض الصفحة
function updatePage() {
    // إخفاء جميع الصفحات
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // إظهار الصفحة الحالية
    const currentPageElement = document.getElementById(`page-${currentPage}`);
    if (currentPageElement) {
        currentPageElement.classList.add('active');
    }

    // تحديث مؤشر الصفحة
    document.getElementById('current-page').textContent = currentPage + 1;
    document.getElementById('total-pages').textContent = totalPages;

    // تحديث حالة الأزرار
    updateButtons();

    // تشغيل صوت تقليب الصفحة (اختياري)
    playPageFlipSound();
}

// تحديث حالة أزرار التنقل
function updateButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    // تعطيل زر السابق في الصفحة الأولى
    if (currentPage === 0) {
        prevBtn.disabled = true;
        prevBtn.style.opacity = '0.5';
    } else {
        prevBtn.disabled = false;
        prevBtn.style.opacity = '1';
    }

    // تعطيل زر التالي في الصفحة الأخيرة
    if (currentPage === totalPages - 1) {
        nextBtn.disabled = true;
        nextBtn.style.opacity = '0.5';
    } else {
        nextBtn.disabled = false;
        nextBtn.style.opacity = '1';
    }
}

// الانتقال للصفحة التالية
function nextPage() {
    if (currentPage < totalPages - 1) {
        currentPage++;
        updatePage();
    }
}

// الانتقال للصفحة السابقة
function previousPage() {
    if (currentPage > 0) {
        currentPage--;
        updatePage();
    }
}

// تشغيل صوت تقليب الصفحة (محاكاة)
function playPageFlipSound() {
    // يمكن إضافة صوت حقيقي هنا إذا أردت
    // في الوقت الحالي، نضيف فقط تأثير بصري
    const book = document.querySelector('.story-book');
    book.style.transform = 'scale(0.98)';
    setTimeout(() => {
        book.style.transform = 'scale(1)';
    }, 100);
}

// التنقل باستخدام لوحة المفاتيح
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        // في اللغة العربية، السهم الأيمن يعني السابق والأيسر يعني التالي
        if (event.key === 'ArrowRight') {
            previousPage();
        } else if (event.key === 'ArrowLeft') {
            nextPage();
        }
    }
});

// التنقل باستخدام السحب (للأجهزة اللوحية والهواتف)
let touchStartX = 0;
let touchEndX = 0;

const storyBook = document.querySelector('.story-book');

storyBook.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
});

storyBook.addEventListener('touchend', (event) => {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50; // الحد الأدنى للمسافة للتعرف على السحب

    if (touchEndX < touchStartX - swipeThreshold) {
        // سحب لليسار = الصفحة التالية
        nextPage();
    }

    if (touchEndX > touchStartX + swipeThreshold) {
        // سحب لليمين = الصفحة السابقة
        previousPage();
    }
}

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', () => {
    updatePage();
    
    // إضافة تأثير ترحيبي
    const book = document.querySelector('.story-book');
    book.style.transition = 'transform 0.3s ease';
    
    // رسالة ترحيبية في وحدة التحكم
    console.log('🐰 مرحباً بك في قصة الأرنب الصغير والجزرة الذهبية! ✨');
    console.log('💡 نصيحة: يمكنك استخدام أزرار الأسهم على لوحة المفاتيح للتنقل بين الصفحات!');
});

// إضافة تأثيرات صوتية عند النقر على الأزرار
const buttons = document.querySelectorAll('.nav-btn');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        // تأثير بصري عند النقر
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    });
});

// إضافة تأثيرات تفاعلية للرموز التعبيرية
document.addEventListener('DOMContentLoaded', () => {
    const emojis = document.querySelectorAll('.scene > div, .scene > span');
    
    emojis.forEach(emoji => {
        emoji.addEventListener('click', () => {
            // تأثير قفز عند النقر
            emoji.style.animation = 'none';
            setTimeout(() => {
                emoji.style.animation = '';
            }, 10);
        });
    });
});

// حفظ تقدم القراءة في التخزين المحلي
function saveProgress() {
    localStorage.setItem('storyProgress', currentPage);
}

function loadProgress() {
    const savedPage = localStorage.getItem('storyProgress');
    if (savedPage !== null) {
        currentPage = parseInt(savedPage);
        updatePage();
    }
}

// حفظ التقدم عند تغيير الصفحة
const originalNextPage = nextPage;
const originalPreviousPage = previousPage;

nextPage = function() {
    originalNextPage();
    saveProgress();
};

previousPage = function() {
    originalPreviousPage();
    saveProgress();
};

// تحميل التقدم عند بدء التطبيق
window.addEventListener('load', () => {
    // يمكن تفعيل هذا إذا أردت حفظ التقدم
    // loadProgress();
});
