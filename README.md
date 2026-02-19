# 🏛️ Luxor House Hosting Website

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.0.1-764ABC?style=for-the-badge&logo=redux)
![Vite](https://img.shields.io/badge/Vite-5.0.11-646CFF?style=for-the-badge&logo=vite)

**موقع عصري وأنيق لتأجير منزل فاخر في الأقصر، مصر**

*A modern and elegant website for a luxury house rental in Luxor, Egypt*

</div>

---

## ✨ المميزات / Features

### 🎯 الوظائف الأساسية / Core Features

- 🏠 **عرض العقار** - صور عالية الجودة وتفاصيل شاملة / Property showcase with high-quality images
- 📅 **نظام الحجز المتكامل** - حجز سهل وسريع / Integrated booking system with date selection
- 🌐 **دعم متعدد اللغات** - عربي وإنجليزي / Multi-language support (Arabic & English)
- 📱 **تصميم متجاوب** - يعمل على جميع الأجهزة / Fully responsive design
- 🎨 **واجهة مستخدم عصرية** - تصميم أنيق مع حركات سلسة / Modern UI with smooth animations
- 🔄 **إدارة الحالة** - Redux Toolkit للأداء الأمثل / State management with Redux Toolkit

### 📋 الصفحات / Pages

1. **الصفحة الرئيسية / Home Page**
   - عرض تقديمي متحرك للصور
   - معلومات سريعة عن العقار
   - نظرة عامة ومميزات
   - دعوة للحجز

2. **صفحة العقار / Property Page**
   - معرض صور تفاعلي
   - تفاصيل كاملة عن المنزل
   - المرافق والخدمات
   - قواعد المنزل
   - بطاقة حجز ثابتة

3. **صفحة المعرض / Gallery Page**
   - تصفية الصور (داخلي/خارجي)
   - عرض الصور بشكل شبكي
   - صندوق ضوئي للعرض الكامل

4. **صفحة الحجز / Booking Page**
   - اختيار التواريخ التفاعلي
   - اختيار عدد الضيوف
   - نموذج معلومات شخصية
   - ملخص الحجز والسعر
   - شاشة تأكيد

5. **صفحة الاتصال / Contact Page**
   - نموذج اتصال
   - معلومات الاتصال
   - خريطة الموقع

---

## 🛠️ التقنيات المستخدمة / Tech Stack

### Frontend Framework & Libraries

```json
{
  "React": "^18.2.0",
  "React DOM": "^18.2.0",
  "React Router DOM": "^6.21.1"
}
```

### State Management

```json
{
  "@reduxjs/toolkit": "^2.0.1",
  "react-redux": "^9.0.4"
}
```

### Internationalization

```json
{
  "i18next": "^23.7.16",
  "react-i18next": "^14.0.0"
}
```

### UI & Animations

```json
{
  "framer-motion": "^10.18.0",
  "swiper": "^11.0.5",
  "react-icons": "^5.0.1"
}
```

### Date & Forms

```json
{
  "react-datepicker": "^4.25.0",
  "date-fns": "^3.0.6"
}
```

### Build Tool

```json
{
  "vite": "^5.0.11",
  "@vitejs/plugin-react": "^4.2.1"
}
```

---

## 🚀 البدء / Getting Started

### المتطلبات الأساسية / Prerequisites

- Node.js (v18 أو أحدث / v18 or higher)
- npm أو yarn

### التثبيت / Installation

```bash
# 1. استنساخ المشروع / Clone the repository
git clone <your-repo-url>

# 2. الدخول للمجلد / Navigate to project directory
cd "House Hosting"

# 3. تثبيت الحزم / Install dependencies
npm install
```

### التشغيل في بيئة التطوير / Development

```bash
# تشغيل خادم التطوير / Start development server
npm run dev

# سيعمل المشروع على / The app will run on:
# http://localhost:3000
```

### البناء للإنتاج / Production Build

```bash
# بناء المشروع / Build the project
npm run build

# معاينة البناء / Preview the build
npm run preview
```

---

## 📁 هيكل المشروع / Project Structure

```
House Hosting/
├── public/                      # الملفات العامة / Public assets
├── src/
│   ├── components/              # المكونات القابلة لإعادة الاستخدام
│   │   ├── Layout/              # Layout wrapper
│   │   ├── Header/              # Navigation header
│   │   └── Footer/              # Footer component
│   │
│   ├── features/                # الوحدات بناءً على الميزات
│   │   ├── property/            # Property data slice
│   │   ├── booking/             # Booking state slice
│   │   ├── gallery/             # Gallery state slice
│   │   └── ui/                  # UI state slice
│   │
│   ├── pages/                   # صفحات التطبيق
│   │   ├── HomePage/            # الصفحة الرئيسية
│   │   ├── PropertyPage/        # صفحة العقار
│   │   ├── GalleryPage/         # صفحة المعرض
│   │   ├── BookingPage/         # صفحة الحجز
│   │   └── ContactPage/         # صفحة الاتصال
│   │
│   ├── store/                   # إعدادات Redux
│   │   └── index.js             # Store configuration
│   │
│   ├── i18n/                    # ترجمات متعددة اللغات
│   │   ├── index.js             # i18n setup
│   │   └── locales/             # ملفات الترجمة
│   │       ├── en.json          # English translations
│   │       └── ar.json          # Arabic translations
│   │
│   ├── styles/                  # الأنماط العامة
│   │   └── index.css            # Global CSS & variables
│   │
│   ├── App.jsx                  # المكون الرئيسي
│   ├── App.css                  # App styles
│   └── main.jsx                 # نقطة الدخول
│
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
└── README.md                    # هذا الملف

```

---

## 🎨 نظام التصميم / Design System

### الألوان / Colors

```css
--primary-color: #1a237e;      /* أزرق داكن / Navy Blue */
--secondary-color: #0d47a1;    /* أزرق / Blue */
--accent-color: #d4af37;       /* ذهبي / Gold */
--accent-light: #fdf6e3;       /* ذهبي فاتح / Light Gold */
```

### الخطوط / Typography

- **العناوين / Headlines**: Playfair Display (Serif)
- **النصوص / Body**: Poppins (Sans-serif)

### المسافات / Spacing

```css
--spacing-xs: 0.5rem;
--spacing-sm: 1rem;
--spacing-md: 1.5rem;
--spacing-lg: 2rem;
--spacing-xl: 3rem;
```

---

## 🔧 إدارة الحالة / State Management

### Redux Slices

#### 1. Property Slice
- تفاصيل العقار
- المرافق والميزات
- قواعد المنزل

#### 2. Booking Slice
- تواريخ الوصول والمغادرة
- عدد الضيوف
- المعلومات الشخصية
- حساب السعر

#### 3. Gallery Slice
- الصور
- التصفية
- صندوق العرض الضوئي

#### 4. UI Slice
- اللغة
- القائمة المحمولة
- الإشعارات

---

## 🌐 الترجمة / Internationalization

المشروع يدعم لغتين بالكامل:
The project supports two languages:

- 🇬🇧 **الإنجليزية / English**
- 🇪🇬 **العربية / Arabic** (مع دعم RTL)

### إضافة لغة جديدة / Adding a New Language

1. أضف ملف JSON جديد في `src/i18n/locales/`
2. استورد الملف في `src/i18n/index.js`
3. أضف اللغة إلى resources

---

## 📱 التوافق / Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

---

## 🔐 الأمان / Security

- ✅ تحقق من البيانات على جانب العميل
- ✅ حماية ضد XSS
- ✅ تنظيف المدخلات
- ⚠️ يحتاج إلى backend للأمان الكامل

---

## 🚧 التطوير المستقبلي / Future Enhancements

- [ ] تكامل مع backend API
- [ ] نظام دفع
- [ ] مراجعات وتقييمات
- [ ] لوحة تحكم الإدارة
- [ ] إشعارات البريد الإلكتروني
- [ ] تكامل الخرائط المتقدم
- [ ] نظام الدردشة المباشرة
- [ ] تحسين SEO
- [ ] Progressive Web App (PWA)
- [ ] وضع الليل / Dark mode

---

## 📝 الترخيص / License

هذا المشروع ملكية خاصة. جميع الحقوق محفوظة.

This project is private. All rights reserved.

---

## 👤 المطور / Developer

تم التطوير بواسطة GitHub Copilot  
Developed by GitHub Copilot

---

## 🤝 المساهمة / Contributing

هذا مشروع خاص حالياً. للاستفسارات، يرجى التواصل مع المالك.

This is currently a private project. For inquiries, please contact the owner.

---

## 📞 الدعم / Support

للدعم والاستفسارات:
For support and inquiries:

- 📧 Email: info@luxorhouse.com
- 📱 Phone: +20 123 456 7890

---

<div align="center">

**صنع بحب ❤️ في مصر**

**Made with ❤️ in Egypt**

</div>
