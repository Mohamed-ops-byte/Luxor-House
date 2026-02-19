# 📐 بنية المشروع التفصيلية / Detailed Project Architecture

## 🏗️ نظرة عامة على البنية / Architecture Overview

```
Luxor House Hosting
│
├── 🎨 Frontend (React + Redux)
│   ├── UI Components
│   ├── Pages
│   ├── State Management
│   └── Routing
│
├── 🌐 Internationalization (i18n)
│   ├── English
│   └── Arabic (RTL)
│
└── 🎭 Styling
    ├── CSS Variables
    ├── Responsive Design
    └── Animations
```

---

## 📦 تفصيل المجلدات / Folder Structure Details

### 1️⃣ src/components/ (المكونات القابلة لإعادة الاستخدام)

```
components/
│
├── Layout/
│   ├── Layout.jsx          # المكون الرئيسي الذي يحتوي Header + Content + Footer
│   └── Layout.css          # تنسيق Layout + RTL support
│
├── Header/
│   ├── Header.jsx          # شريط التنقل
│   │   ├── Logo
│   │   ├── Navigation Links
│   │   ├── Language Switcher
│   │   ├── Book Button
│   │   └── Mobile Menu Toggle
│   └── Header.css          # Sticky header + Responsive menu
│
└── Footer/
    ├── Footer.jsx          # Footer مع روابط وcontact info
    │   ├── About section
    │   ├── Quick Links
    │   ├── Contact Info
    │   └── Social Media
    └── Footer.css          # Footer styling
```

### 2️⃣ src/pages/ (الصفحات)

```
pages/
│
├── HomePage/
│   ├── HomePage.jsx        # الصفحة الرئيسية
│   │   ├── Hero Slider (Swiper)
│   │   ├── Quick Info Cards
│   │   ├── Property Overview
│   │   ├── Features Section
│   │   ├── Amenities Preview
│   │   └── CTA Section
│   └── HomePage.css
│
├── PropertyPage/
│   ├── PropertyPage.jsx    # تفاصيل العقار
│   │   ├── Property Header
│   │   ├── Image Gallery Grid
│   │   ├── Overview + Capacity
│   │   ├── Amenities List
│   │   ├── Location Features
│   │   ├── House Rules
│   │   └── Booking Sidebar Card
│   └── PropertyPage.css
│
├── GalleryPage/
│   ├── GalleryPage.jsx     # معرض الصور
│   │   ├── Filter Buttons (All/Interior/Exterior)
│   │   ├── Image Grid
│   │   └── Lightbox Modal
│   └── GalleryPage.css
│
├── BookingPage/
│   ├── BookingPage.jsx     # نظام الحجز
│   │   ├── Date Picker (react-datepicker)
│   │   ├── Guests Selector
│   │   ├── Personal Info Form
│   │   ├── Price Calculation
│   │   ├── Booking Summary
│   │   └── Success Screen
│   └── BookingPage.css
│
└── ContactPage/
    ├── ContactPage.jsx     # صفحة الاتصال
    │   ├── Contact Form
    │   ├── Contact Info Cards
    │   └── Google Maps
    └── ContactPage.css
```

### 3️⃣ src/features/ (Redux Slices - Modular State Management)

```
features/
│
├── property/
│   └── propertySlice.js    # حالة العقار
│       ├── State:
│       │   ├── details (title, description, location)
│       │   ├── price
│       │   ├── capacity
│       │   ├── amenities
│       │   ├── features
│       │   └── rules
│       └── Actions:
│           ├── setPropertyDetails()
│           ├── setLoading()
│           └── setError()
│
├── booking/
│   └── bookingSlice.js     # حالة الحجز
│       ├── State:
│       │   ├── bookingData (dates, guests, personal info)
│       │   ├── bookedDates
│       │   ├── totalPrice
│       │   ├── numberOfNights
│       │   ├── status
│       │   └── confirmationNumber
│       └── Actions:
│           ├── setCheckIn()
│           ├── setCheckOut()
│           ├── setGuests()
│           ├── setPersonalInfo()
│           ├── calculatePrice()
│           ├── submitBooking()
│           ├── bookingSuccess()
│           └── resetBooking()
│
├── gallery/
│   └── gallerySlice.js     # حالة المعرض
│       ├── State:
│       │   ├── images[]
│       │   ├── selectedImage
│       │   ├── filter
│       │   └── lightboxOpen
│       └── Actions:
│           ├── setSelectedImage()
│           ├── setFilter()
│           ├── openLightbox()
│           ├── closeLightbox()
│           └── addImages()
│
└── ui/
    └── uiSlice.js          # حالة واجهة المستخدم
        ├── State:
        │   ├── language (en/ar)
        │   ├── theme
        │   ├── mobileMenuOpen
        │   ├── scrolled
        │   └── notifications[]
        └── Actions:
            ├── toggleLanguage()
            ├── setLanguage()
            ├── toggleMobileMenu()
            ├── closeMobileMenu()
            ├── setScrolled()
            └── addNotification()
```

### 4️⃣ src/store/ (Redux Store Configuration)

```
store/
└── index.js                # تكوين Store
    ├── configureStore()
    └── Middleware:
        └── serializableCheck: false (for dates)
```

### 5️⃣ src/i18n/ (دعم اللغات)

```
i18n/
├── index.js                # إعداد i18next
└── locales/
    ├── en.json            # الترجمة الإنجليزية
    │   ├── nav
    │   ├── hero
    │   ├── property
    │   ├── booking
    │   ├── gallery
    │   ├── contact
    │   ├── features
    │   └── common
    │
    └── ar.json            # الترجمة العربية
        └── (نفس البنية)
```

### 6️⃣ src/styles/ (الأنماط العامة)

```
styles/
└── index.css              # Global styles
    ├── CSS Variables
    │   ├── Colors
    │   ├── Spacing
    │   ├── Typography
    │   └── Shadows
    ├── Reset & Base
    ├── Typography
    ├── Utility Classes
    ├── Animations
    ├── Scrollbar
    └── Responsive Breakpoints
```

---

## 🔄 تدفق البيانات / Data Flow

### مثال: عملية الحجز / Booking Flow

```
1. المستخدم يختار تواريخ
   User selects dates
   ↓
2. Component → dispatch(setCheckIn/setCheckOut)
   ↓
3. BookingSlice يحدّث الـ state
   ↓
4. useSelector يقرأ التواريخ الجديدة
   ↓
5. useEffect يحسب السعر تلقائياً
   ↓
6. dispatch(calculatePrice)
   ↓
7. UI يعرض السعر المحدّث
```

### مثال: تبديل اللغة / Language Switch Flow

```
1. المستخدم يضغط زر اللغة
   User clicks language button
   ↓
2. dispatch(setLanguage('ar'))
   ↓
3. uiSlice يحدّث language state
   ↓
4. i18n.changeLanguage('ar')
   ↓
5. جميع النصوص تتحدّث
   All texts update
   ↓
6. Layout يطبق dir="rtl"
```

---

## 🧩 العلاقات بين المكونات / Component Relationships

```
App
└── Layout
    ├── Header
    │   ├── Logo → Home
    │   ├── Nav Links → Pages
    │   ├── Language Switcher → uiSlice
    │   └── Book Button → BookingPage
    │
    ├── Outlet (React Router)
    │   ├── HomePage
    │   │   ├── Hero → gallerySlice (images)
    │   │   ├── Quick Info → propertySlice (capacity)
    │   │   └── Features → propertySlice (features)
    │   │
    │   ├── PropertyPage
    │   │   ├── Gallery → gallerySlice
    │   │   └── Details → propertySlice
    │   │
    │   ├── GalleryPage
    │   │   └── Images → gallerySlice
    │   │
    │   ├── BookingPage
    │   │   ├── Form → bookingSlice
    │   │   └── Summary → propertySlice + bookingSlice
    │   │
    │   └── ContactPage
    │       └── Form → (يمكن إضافة contactSlice)
    │
    └── Footer
        └── Links → Pages
```

---

## 🎨 نظام التصميم / Design System

### الألوان / Color Palette

```css
Primary Colors:
  --primary-color: #1a237e     /* Navy Blue - الأزرق الداكن */
  --secondary-color: #0d47a1   /* Blue - الأزرق */
  --accent-color: #d4af37      /* Gold - الذهبي */
  --accent-light: #fdf6e3      /* Light Gold - الذهبي الفاتح */

Text Colors:
  --text-primary: #2c3e50      /* Main text - النص الأساسي */
  --text-secondary: #546e7a    /* Secondary text - نص ثانوي */
  --text-light: #eceff1        /* Light text - نص فاتح */

Backgrounds:
  --bg-primary: #ffffff        /* White - أبيض */
  --bg-light: #f8f9fa         /* Light gray - رمادي فاتح */
  --bg-dark: #1a237e          /* Dark blue - أزرق داكن */
```

### المسافات / Spacing Scale

```css
--spacing-xs: 0.5rem    /* 8px */
--spacing-sm: 1rem      /* 16px */
--spacing-md: 1.5rem    /* 24px */
--spacing-lg: 2rem      /* 32px */
--spacing-xl: 3rem      /* 48px */
```

### نقاط الانكسار / Breakpoints

```css
Mobile:           576px  (< 576px)
Tablet:          768px  (576px - 768px)
Desktop:         992px  (768px - 992px)
Large Desktop:   1200px (> 1200px)
```

---

## 🚀 الأداء / Performance Optimization

### تقنيات مستخدمة / Techniques Used

1. **Code Splitting**
   - Routes are lazy loaded
   - Components load on demand

2. **Image Optimization**
   - Lazy loading للصور
   - استخدام Unsplash مع تحسين

3. **Redux Optimization**
   - Normalized state
   - Selective re-renders

4. **CSS Optimization**
   - CSS Variables
   - Minimal nesting
   - Reusable classes

---

## 📱 دعم الأجهزة / Device Support

### Desktop (1920px+)
- Full layout
- All features visible
- Side-by-side content

### Tablet (768px - 1199px)
- Adapted layouts
- Stacked sections
- Touch-friendly buttons

### Mobile (< 768px)
- Mobile-first design
- Hamburger menu
- Single column layout
- Optimized forms

---

## 🔒 الأمان / Security Considerations

### Frontend Security
✅ Input validation  
✅ XSS protection (React escapes by default)  
✅ CSRF tokens (عند التكامل مع backend)  
✅ Secure headers  

### ما يحتاج backend
❌ Authentication  
❌ Authorization  
❌ Rate limiting  
❌ Data encryption  

---

## 📊 إحصائيات المشروع / Project Stats

```
Total Files:        35+
Total Components:   10+
Total Pages:        5
Redux Slices:       4
Translations:       2 languages
Lines of Code:      ~5000+
```

---

## 🎯 الخلاصة / Summary

هذا المشروع يستخدم **البنية النموذجية** (Modular Architecture):

✅ **فصل المسؤوليات** - كل جزء له وظيفة واحدة  
✅ **قابلية إعادة الاستخدام** - components قابلة للاستخدام في مشاريع أخرى  
✅ **قابلية الصيانة** - كود منظم وسهل الفهم  
✅ **قابلية التوسع** - سهل إضافة features جديدة  
✅ **الأداء** - optimized للسرعة  

---

<div align="center">

**🏗️ بنية احترافية جاهزة للإنتاج**

**🏗️ Production-Ready Professional Architecture**

</div>
