# 🎬 دليل الاستخدام السريع / Quick Usage Guide

## ⚡ البدء فوراً / Start Immediately

### الخطوة 1: التحقق من المتطلبات
```bash
# تحقق من Node.js
node --version
# يجب أن يكون >= 18.0.0

# تحقق من npm
npm --version
# يجب أن يكون >= 8.0.0
```

### الخطوة 2: تثبيت الحزم
```bash
npm install
```

⏱️ **الوقت المتوقع**: 2-5 دقائق (يعتمد على سرعة الإنترنت)

### الخطوة 3: تشغيل المشروع
```bash
npm run dev
```

✅ **المشروع سيعمل على**: http://localhost:3000

---

## 🎨 ما ستراه / What You'll See

### 1. الصفحة الرئيسية (/)
- 🖼️ عرض تقديمي متحرك للصور
- 📊 بطاقات معلومات سريعة
- 📝 نظرة عامة عن العقار
- ⭐ المميزات الرئيسية
- 🏠 عرض المرافق

### 2. صفحة العقار (/property)
- 🖼️ معرض صور شبكي
- 📋 تفاصيل كاملة
- 🛏️ المرافق والخدمات
- 📍 الموقع والميزات
- 📜 قواعد المنزل
- 💰 بطاقة الحجز

### 3. المعرض (/gallery)
- 🖼️ جميع الصور
- 🔍 تصفية (داخلي/خارجي)
- 🔍 عرض مكبّر (Lightbox)

### 4. الحجز (/booking)
- 📅 اختيار التواريخ
- 👥 عدد الضيوف
- 📝 نموذج المعلومات
- 💵 حساب السعر
- ✅ شاشة التأكيد

### 5. الاتصال (/contact)
- 📧 نموذج اتصال
- 📞 معلومات التواصل
- 🗺️ خريطة الموقع

---

## 🌐 تبديل اللغة / Language Switching

### في الموقع / On Website
1. اضغط على زر اللغة في الـ Header
2. اختر بين العربية 🇪🇬 والإنجليزية 🇬🇧
3. الموقع سيتحول فوراً

### برمجياً / Programmatically
في Redux DevTools:
```javascript
// تغيير اللغة للعربية
dispatch(setLanguage('ar'))

// تغيير اللغة للإنجليزية  
dispatch(setLanguage('en'))
```

---

## 🧪 اختبار الميزات / Testing Features

### اختبار نظام الحجز
1. اذهب إلى `/booking`
2. اختر تواريخ الوصول والمغادرة
3. اختر عدد الضيوف (1-6)
4. املأ المعلومات الشخصية:
   - الاسم
   - البريد الإلكتروني
   - رقم الهاتف
   - الجنسية
5. اضغط "تأكيد الحجز"
6. ستظهر شاشة نجاح مع رقم التأكيد

### اختبار المعرض
1. اذهب إلى `/gallery`
2. جرّب التصفية (الكل/داخلي/خارجي)
3. اضغط على أي صورة للعرض المكبّر
4. اضغط X أو خارج الصورة للإغلاق

### اختبار نموذج الاتصال
1. اذهب إلى `/contact`
2. املأ النموذج
3. اضغط "إرسال"
4. ستظهر رسالة نجاح

---

## 🔧 التخصيص السريع / Quick Customization

### تغيير الألوان
📁 `src/styles/index.css`
```css
:root {
  --primary-color: #1a237e;    /* غيّر اللون الأساسي */
  --accent-color: #d4af37;     /* غيّر لون التمييز */
}
```

### تغيير النصوص
📁 `src/i18n/locales/ar.json` (للعربية)
📁 `src/i18n/locales/en.json` (للإنجليزية)

مثال:
```json
{
  "hero": {
    "title": "عنوانك هنا",
    "subtitle": "عنوانك الفرعي"
  }
}
```

### تغيير السعر
📁 `src/features/property/propertySlice.js`
```javascript
price: {
  perNight: 100,        // غيّر السعر هنا
  currency: 'USD',
  currencySymbol: '$'
}
```

### استبدال الصور
📁 `src/features/gallery/gallerySlice.js`
```javascript
images: [
  {
    id: 1,
    url: 'رابط-صورتك-هنا',  // ضع رابط الصورة
    title: { en: 'Living Room', ar: 'غرفة المعيشة' },
    category: 'interior'
  }
]
```

---

## 📱 اختبار الاستجابة / Testing Responsiveness

### طريقة 1: DevTools
1. اضغط F12
2. اضغط أيقونة الموبايل (Ctrl+Shift+M)
3. جرّب أحجام مختلفة:
   - iPhone 12 Pro (390×844)
   - iPad (768×1024)
   - Desktop (1920×1080)

### طريقة 2: يدوياً
- غيّر حجم النافذة
- لاحظ التغييرات في التصميم

---

## 🎯 نقاط التحقق / Checkpoints

بعد التشغيل، تأكد من:

✅ الموقع يعمل على localhost:3000  
✅ جميع الصور تظهر  
✅ الروابط تعمل  
✅ تبديل اللغة يعمل  
✅ الموقع متجاوب على الموبايل  
✅ النماذج تعمل  
✅ الحجز يحسب السعر صحيحاً  

---

## 🐛 حل المشاكل الشائعة / Common Issues

### المشكلة: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### المشكلة: Port 3000 مستخدم
```bash
# في vite.config.js غيّر البورت
server: {
  port: 3001  // غيّر إلى بورت آخر
}
```

### المشكلة: الصور لا تظهر
- تحقق من الاتصال بالإنترنت
- الصور من Unsplash تحتاج إنترنت

### المشكلة: i18n error
تأكد من استيراد './i18n' في main.jsx

---

## 📊 Redux DevTools

### تثبيت Extension
1. Chrome: [Redux DevTools Extension](https://chrome.google.com/webstore/detail/redux-devtools/)
2. افتح الموقع
3. اضغط F12
4. اختر تبويب Redux

### ما يمكنك رؤيته
- 🔍 جميع الـ actions
- 📊 الـ state الحالي
- ⏱️ Time Travel debugging
- 📜 تتبع التغييرات

---

## 🚀 الخطوة التالية / Next Steps

### للمبتدئين
1. ✅ شغّل المشروع
2. ✅ تصفح جميع الصفحات
3. ✅ غيّر الألوان والنصوص
4. ✅ أضف صورك الخاصة

### للمتوسطين
1. ✅ أضف صفحة جديدة
2. ✅ أضف slice جديد
3. ✅ عدّل على التصميم
4. ✅ حسّن الأداء

### للمحترفين
1. ✅ تكامل مع Backend
2. ✅ إضافة نظام دفع
3. ✅ SEO optimization
4. ✅ Unit Tests

---

## 📞 الدعم / Support

### إذا واجهت مشكلة
1. تحقق من Console (F12)
2. تحقق من Terminal
3. راجع ARCHITECTURE.md
4. راجع POST-CREATION.md

### موارد مفيدة
- 📖 [React Docs](https://react.dev)
- 📖 [Redux Toolkit](https://redux-toolkit.js.org)
- 📖 [Vite Guide](https://vitejs.dev/guide)

---

## 🎉 استمتع بالاستخدام! / Enjoy Using!

المشروع جاهز 100% للاستخدام والتخصيص

**Project is 100% ready to use and customize**

<div align="center">

**صُنع بحب ❤️ لعميلك في الأقصر**

**Made with ❤️ for your Luxor client**

---

**🏡 Luxor House Hosting**

</div>
