// التأكد من أن الكود يعمل بعد تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginform');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const secretInput = document.getElementById('secretkey');
            const errorMessage = document.getElementById('errormessage');
            const correctKey = "P5"; 

            if (secretInput.value === correctKey) {
                window.location.href = "main.html";
            } else {
                errorMessage.style.display = 'block';
                secretInput.style.border = "2px solid #ff4d4d";
                
                // تأثير الاهتزاز عند الخطأ
                secretInput.animate([
                    { transform: 'translateX(-5px)' },
                    { transform: 'translateX(5px)' }
                ], { duration: 100, iterations: 3 });
            }
        });
    }
});