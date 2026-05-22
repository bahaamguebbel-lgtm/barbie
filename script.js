// انتظر حتى يتم تحميل عناصر الصفحة بالكامل
document.addEventListener("DOMContentLoaded", function() {
    
    // جلب جميع أزرار الفئات وقوائم الطعام
    const buttons = document.querySelectorAll('.category-btn');
    const sections = document.querySelectorAll('.menu-section');

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // 1. إزالة كلاس التفعيل النشط (active) من جميع الأزرار
            buttons.forEach(btn => btn.classList.remove('active'));
            
            // 2. إضافة كلاس التفعيل للزر الذي تم الضغط عليه حالياً
            this.classList.add('active');

            // 3. معرفة القسم المستهدف بناءً على الـ data-target للزر
            const targetCategory = this.getAttribute('data-target');

            // 4. إخفاء جميع أقسام المنيو وإظهار القسم المطلوب فقط
            sections.forEach(section => {
                if (section.id === targetCategory) {
                    section.classList.add('active');
                } else {
                    section.classList.remove('active');
                }
            });
        });
    });
});