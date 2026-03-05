// طلب الرمز من المستخدم فور دخول الصفحة
var password = prompt('ادخل الرمز السري للدخول');

// التحقق: إذا كان الرمز "ليس" smsm
if (password !== "smsm") { 
    // إظهار تنبيه للمستخدم
    alert('الرمز خطأ! لا يمكنك الدخول.');
    
    // أهم خطوة: مسح محتوى الصفحة لمنع رؤية الصور والأزرار
    document.body.innerHTML = "<h1 style='color:white; text-align:center; margin-top:20%;'>عذراً، الرمز غير صحيح.</h1>";
    
    // توجيه المستخدم بعيداً عن الموقع
    window.location.href = "about:blank"; 
}