// Mobile Menu

let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

// Scroll Reveal

const sr = ScrollReveal ({
    distance: '60px',
    duration: 2500,
    delay: 400,
    reset: true
})

sr.reveal('.text', { delay: 200, origin: 'top'})
sr.reveal('.form-container form', { delay: 400, origin: 'left'})
sr.reveal('.heading', { delay: 400, origin: 'top'})
sr.reveal('.ride-container .box', { delay: 200, origin: 'top'})
sr.reveal('.services-container .box', { delay: 200, origin: 'top'})
sr.reveal('.about-container', { delay: 200, origin: 'top'})
sr.reveal('.reviews-container', { delay: 200, origin: 'top'})
sr.reveal('.newsletter .box', { delay: 400, origin: 'bottom'})













// 1. تحديد العناصر
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.querySelector('input[list="sohag-places"]');

// 2. دالة الانتقال للمكان
function scrollToLocation(e) {
    // منع النموذج من إرسال البيانات وإعادة تحميل الصفحة
    if (e) e.preventDefault(); 

    const val = searchInput.value;
    if (!val) {
        alert("من فضلك اختر منطقة أولاً");
        return;
    }

    // تحويل النص إلى ID (مثلاً "حي ناصر" يصبح "حي-ناصر")
    const targetId = val.replace(/\s+/g, '-');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
        // الانتقال السلس
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

        // إضافة تأثير تمييز (Border)
        targetElement.style.border = "3px solid #e67e22";
        targetElement.style.borderRadius = "10px";
        
        setTimeout(() => {
            targetElement.style.border = "none";
        }, 3000);
    } else {
        alert("عذراً، لا يوجد سكن متاح حالياً في هذه المنطقة");
    }
}

// 3. تشغيل الدالة عند الضغط على الزر
searchBtn.addEventListener('click', scrollToLocation);