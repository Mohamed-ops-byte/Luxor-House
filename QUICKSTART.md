# 🚀 دليل البدء السريع / Quick Start Guide

## ⚡ البدء في 3 خطوات / Get Started in 3 Steps

### 1️⃣ تثبيت Dependencies

```bash
npm install
```

### 2️⃣ تشغيل المشروع / Run Project

```bash
npm run dev
```

### 3️⃣ افتح المتصفح / Open Browser

```
http://localhost:3000
```

---

## 📋 الأوامر المتاحة / Available Scripts

| الأمر / Command | الوصف / Description |
|----------------|---------------------|
| `npm run dev` | تشغيل خادم التطوير / Start dev server |
| `npm run build` | بناء للإنتاج / Build for production |
| `npm run preview` | معاينة البناء / Preview build |

---

## 🎯 نظرة سريعة على الميزات / Features Overview

### ✅ ما تم تنفيذه / Implemented Features

- [x] نظام التوجيه الكامل / Complete routing
- [x] إدارة الحالة Redux / Redux state management
- [x] دعم اللغتين (عربي/إنجليزي) / Bilingual support
- [x] نظام الحجز التفاعلي / Interactive booking system
- [x] معرض الصور مع Lightbox / Image gallery with lightbox
- [x] تصميم متجاوب بالكامل / Fully responsive design
- [x] حركات سلسة / Smooth animations
- [x] نموذج الاتصال / Contact form

### 🔄 يحتاج إلى تكامل Backend / Needs Backend Integration

- [ ] حفظ الحجوزات / Save bookings
- [ ] إرسال الإيميلات / Send emails
- [ ] نظام الدفع / Payment system
- [ ] إدارة التواريخ المحجوزة / Manage booked dates

---

## 🎨 تخصيص المشروع / Customization

### تغيير الألوان / Change Colors

في `src/styles/index.css`:

```css
:root {
  --primary-color: #1a237e;    /* لونك الأساسي / Your primary color */
  --accent-color: #d4af37;     /* لون التمييز / Your accent color */
}
```

### تغيير المحتوى / Change Content

في `src/features/property/propertySlice.js`:
- تحديث تفاصيل العقار
- تغيير الأسعار
- تعديل المرافق

### تغيير الصور / Change Images

في `src/features/gallery/gallerySlice.js`:
- استبدل روابط الصور
- أضف صور جديدة

---

## 🐛 استكشاف الأخطاء / Troubleshooting

### المشكلة: لا يعمل المشروع
### Problem: Project doesn't start

```bash
# حذف node_modules وإعادة التثبيت
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### المشكلة: خطأ في الترجمة
### Problem: Translation error

تأكد من أن ملفات الترجمة موجودة في:
Make sure translation files exist in:
- `src/i18n/locales/en.json`
- `src/i18n/locales/ar.json`

### المشكلة: Redux error

تأكد من أن جميع slices مستوردة بشكل صحيح في `src/store/index.js`

---

## 📱 اختبار التصميم المتجاوب / Testing Responsive Design

### Desktop
```
العرض / Width: 1920px
```

### Tablet
```
العرض / Width: 768px
```

### Mobile
```
العرض / Width: 375px
```

استخدم أدوات المطور في المتصفح (F12) للاختبار
Use browser dev tools (F12) for testing

---

## 🔗 روابط مهمة / Important Links

- [React Documentation](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com/)

---

## 💡 نصائح للتطوير / Development Tips

1. **استخدم Redux DevTools** للتتبع
   Use Redux DevTools for debugging

2. **تفقد Console للأخطاء**
   Check Console for errors

3. **اختبر على أجهزة حقيقية**
   Test on real devices

4. **استخدم Lighthouse** لتحسين الأداء
   Use Lighthouse for performance

---

## 🎓 تعلم المزيد / Learn More

### للمبتدئين / For Beginners
- ابدأ بفهم بنية المشروع
- اقرأ كود المكونات الأساسية
- جرب تغيير الألوان والنصوص

### للمتقدمين / For Advanced
- أضف features جديدة
- حسّن الأداء
- تكامل مع backend
- أضف اختبارات

---

## ✉️ هل تحتاج مساعدة؟ / Need Help?

افتح Issue على GitHub أو تواصل مع الفريق
Open an Issue on GitHub or contact the team

---

**🎉 استمتع بالتطوير! Happy Coding!**
