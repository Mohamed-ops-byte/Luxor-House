# 📚 توثيق المكونات / Components Documentation

## 🧩 دليل المكونات الشامل / Complete Components Guide

---

## 1. Layout Components

### 🏗️ Layout Component

**المسار / Path**: `src/components/Layout/Layout.jsx`

**الغرض / Purpose**: المكون الرئيسي الذي يحتوي على البنية العامة للموقع

**الخصائص / Props**: لا يوجد (يستخدم Outlet من React Router)

**الاستخدام / Usage**:
```jsx
<Layout>
  {/* Header */}
  <Outlet /> {/* Pages */}
  {/* Footer */}
</Layout>
```

**الميزات / Features**:
- ✅ RTL/LTR support حسب اللغة
- ✅ يحتوي على Header و Footer
- ✅ يستخدم Redux للغة

---

### 📱 Header Component

**المسار / Path**: `src/components/Header/Header.jsx`

**الغرض / Purpose**: شريط التنقل العلوي

**Redux State المستخدم**:
```javascript
const { mobileMenuOpen, scrolled, language } = useSelector(state => state.ui);
```

**الميزات / Features**:
- ✅ Logo
- ✅ Navigation Links
- ✅ Language Switcher (AR/EN)
- ✅ Book Now Button
- ✅ Mobile Hamburger Menu
- ✅ Sticky on scroll
- ✅ Active link highlighting

**التفاعل / Interactions**:
```javascript
// فتح/إغلاق القائمة المحمولة
dispatch(toggleMobileMenu())

// تغيير اللغة
dispatch(setLanguage(newLang))
i18n.changeLanguage(newLang)
```

---

### 🔻 Footer Component

**المسار / Path**: `src/components/Footer/Footer.jsx`

**الغرض / Purpose**: تذييل الموقع

**المحتويات / Contents**:
- Logo & Description
- Quick Links
- Contact Information
- Social Media Links

**التخصيص / Customization**:
```jsx
// في Footer.jsx
<a href="https://facebook.com" target="_blank">
  <FaFacebookF />
</a>
```

---

## 2. Page Components

### 🏠 HomePage

**المسار / Path**: `src/pages/HomePage/HomePage.jsx`

**الأقسام / Sections**:

#### 1. Hero Section
```jsx
<Swiper modules={[Autoplay, Pagination, EffectFade]}>
  {/* Image slides */}
</Swiper>
```
- عرض تقديمي متحرك
- أزرار الحجز والمعرض

#### 2. Quick Info Cards
```jsx
const info = [
  { icon: FaUsers, value: guests, label: 'Guests' },
  { icon: FaBed, value: bedrooms, label: 'Bedrooms' },
  // ...
]
```

#### 3. Property Overview
- صورة + نص
- زر للتفاصيل

#### 4. Features Section
- 4 بطاقات مميزات
- أيقونات + عناوين + أوصاف

#### 5. Amenities Preview
- عرض 6 مرافق
- مع أيقونات

#### 6. CTA Section
- دعوة للحجز

**Redux المستخدم**:
```javascript
const property = useSelector(state => state.property.details);
const images = useSelector(state => state.gallery.images);
const language = useSelector(state => state.ui.language);
```

---

### 🏡 PropertyPage

**المسار / Path**: `src/pages/PropertyPage/PropertyPage.jsx`

**الأقسام / Sections**:

#### 1. Property Header
```jsx
<h1>{property.title[language]}</h1>
<div className="location">
  <FaMapMarkerAlt />
  <span>{property.location[language]}</span>
</div>
```

#### 2. Gallery Grid
```jsx
<div className="gallery-grid">
  <div className="gallery-main">
    <img src={images[0].url} />
  </div>
  <div className="gallery-side">
    {images.slice(1, 5).map(...)}
  </div>
</div>
```

#### 3. Details Section
- Overview (Capacity + Description)
- Amenities List
- Location Features
- House Rules

#### 4. Booking Sidebar
```jsx
<div className="booking-card sticky">
  <div className="price">${price}</div>
  <Link to="/booking">Book Now</Link>
</div>
```

**دوال مساعدة / Helper Functions**:
```javascript
const getIcon = (iconName) => {
  const icons = { wifi: FaWifi, pool: FaSwimmingPool, ... };
  return icons[iconName] || FaCheckCircle;
};
```

---

### 🖼️ GalleryPage

**المسار / Path**: `src/pages/GalleryPage/GalleryPage.jsx`

**الميزات / Features**:

#### 1. Filter Buttons
```jsx
<button onClick={() => dispatch(setFilter('all'))}>
  {t('gallery.all')}
</button>
```

#### 2. Image Grid
```jsx
const filteredImages = filter === 'all' 
  ? images 
  : images.filter(img => img.category === filter);
```

#### 3. Lightbox
```jsx
{lightboxOpen && (
  <div className="lightbox" onClick={handleClose}>
    <img src={selectedImage.url} />
  </div>
)}
```

**التفاعلات / Interactions**:
```javascript
// فتح الصورة
dispatch(openLightbox(image))

// إغلاق الصورة
dispatch(closeLightbox())

// تصفية
dispatch(setFilter('interior')) // or 'exterior' or 'all'
```

---

### 📅 BookingPage

**المسار / Path**: `src/pages/BookingPage/BookingPage.jsx`

**الأقسام / Sections**:

#### 1. Date Picker
```jsx
<DatePicker
  selected={checkIn}
  onChange={handleDateChange}
  selectsRange
  minDate={new Date()}
  filterDate={isDateDisabled}
/>
```

#### 2. Guests Selector
```jsx
<div className="guests-selector">
  <button onClick={() => handleGuestsChange(guests - 1)}>-</button>
  <span>{guests}</span>
  <button onClick={() => handleGuestsChange(guests + 1)}>+</button>
</div>
```

#### 3. Personal Info Form
```jsx
<input
  name="name"
  value={formData.name}
  onChange={handleInputChange}
/>
```

#### 4. Price Calculation
```jsx
useEffect(() => {
  if (checkIn && checkOut) {
    const nights = differenceInDays(checkOut, checkIn);
    dispatch(calculatePrice({ nights, pricePerNight }));
  }
}, [checkIn, checkOut]);
```

#### 5. Form Validation
```javascript
const validateForm = () => {
  const errors = {};
  if (!name.trim()) errors.name = 'Name is required';
  if (!email.match(/\S+@\S+\.\S+/)) errors.email = 'Invalid email';
  // ...
  return Object.keys(errors).length === 0;
};
```

#### 6. Success Screen
```jsx
if (status === 'success') {
  return (
    <div className="success-screen">
      <h1>Booking Confirmed!</h1>
      <h2>{confirmationNumber}</h2>
    </div>
  );
}
```

**Redux Actions**:
```javascript
dispatch(setCheckIn(date))
dispatch(setCheckOut(date))
dispatch(setGuests(number))
dispatch(setPersonalInfo(data))
dispatch(calculatePrice({ nights, pricePerNight }))
dispatch(submitBooking())
dispatch(bookingSuccess(confirmNum))
dispatch(resetBooking())
```

---

### 📧 ContactPage

**المسار / Path**: `src/pages/ContactPage/ContactPage.jsx`

**الأقسام / Sections**:

#### 1. Contact Form
```jsx
<form onSubmit={handleSubmit}>
  <input name="name" required />
  <input name="email" type="email" required />
  <input name="subject" required />
  <textarea name="message" required />
  <button type="submit">Send</button>
</form>
```

#### 2. Contact Info Cards
```jsx
<div className="info-card">
  <FaMapMarkerAlt />
  <h4>Address</h4>
  <p>Luxor, Egypt</p>
</div>
```

#### 3. Google Maps
```jsx
<iframe
  src="google-maps-embed-url"
  width="100%"
  height="300"
/>
```

**حالة النموذج / Form State**:
```javascript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  subject: '',
  message: ''
});
const [submitted, setSubmitted] = useState(false);
```

---

## 3. Redux Slices Documentation

### 🏠 propertySlice

**المسار / Path**: `src/features/property/propertySlice.js`

**الحالة / State**:
```javascript
{
  details: {
    title: { en: '...', ar: '...' },
    description: { en: '...', ar: '...' },
    location: { en: '...', ar: '...' },
    price: { perNight, currency, currencySymbol },
    capacity: { guests, bedrooms, bathrooms, beds },
    amenities: [...],
    features: [...],
    rules: { ... }
  },
  loading: false,
  error: null
}
```

**Actions**:
```javascript
setPropertyDetails(property)
setLoading(boolean)
setError(message)
```

**الاستخدام / Usage**:
```javascript
const property = useSelector(state => state.property.details);
```

---

### 📅 bookingSlice

**المسار / Path**: `src/features/booking/bookingSlice.js`

**الحالة / State**:
```javascript
{
  bookingData: {
    checkIn: date,
    checkOut: date,
    guests: number,
    name: string,
    email: string,
    phone: string,
    message: string,
    nationality: string
  },
  bookedDates: [{ start, end }, ...],
  totalPrice: number,
  numberOfNights: number,
  status: 'idle' | 'loading' | 'success' | 'error',
  error: null,
  confirmationNumber: string
}
```

**Actions**:
```javascript
setCheckIn(date)
setCheckOut(date)
setGuests(number)
setPersonalInfo({ name, email, ... })
calculatePrice({ nights, pricePerNight })
submitBooking()
bookingSuccess(confirmNumber)
bookingError(error)
resetBooking()
addBookedDates({ start, end })
```

---

### 🖼️ gallerySlice

**المسار / Path**: `src/features/gallery/gallerySlice.js`

**الحالة / State**:
```javascript
{
  images: [
    {
      id: number,
      url: string,
      title: { en, ar },
      category: 'interior' | 'exterior'
    }
  ],
  selectedImage: image | null,
  filter: 'all' | 'interior' | 'exterior',
  lightboxOpen: boolean
}
```

**Actions**:
```javascript
setSelectedImage(image)
setFilter('all' | 'interior' | 'exterior')
openLightbox(image)
closeLightbox()
addImages([...images])
```

---

### 🎨 uiSlice

**المسار / Path**: `src/features/ui/uiSlice.js`

**الحالة / State**:
```javascript
{
  language: 'en' | 'ar',
  theme: 'light' | 'dark',
  mobileMenuOpen: boolean,
  scrolled: boolean,
  loading: boolean,
  notifications: [{ id, message, type }]
}
```

**Actions**:
```javascript
toggleLanguage()
setLanguage('en' | 'ar')
toggleTheme()
toggleMobileMenu()
closeMobileMenu()
setScrolled(boolean)
setLoading(boolean)
addNotification({ message, type })
removeNotification(id)
```

---

## 4. Hooks Usage

### useSelector Examples

```javascript
// Property data
const property = useSelector(state => state.property.details);
const propertyLoading = useSelector(state => state.property.loading);

// Booking data
const booking = useSelector(state => state.booking.bookingData);
const totalPrice = useSelector(state => state.booking.totalPrice);
const bookingStatus = useSelector(state => state.booking.status);

// Gallery
const images = useSelector(state => state.gallery.images);
const filter = useSelector(state => state.gallery.filter);

// UI
const language = useSelector(state => state.ui.language);
const mobileMenuOpen = useSelector(state => state.ui.mobileMenuOpen);
```

### useDispatch Examples

```javascript
const dispatch = useDispatch();

// Property
dispatch(setPropertyDetails(newProperty));

// Booking
dispatch(setCheckIn(new Date()));
dispatch(calculatePrice({ nights: 3, pricePerNight: 100 }));

// Gallery
dispatch(setFilter('interior'));
dispatch(openLightbox(image));

// UI
dispatch(setLanguage('ar'));
dispatch(toggleMobileMenu());
```

### useTranslation Examples

```javascript
const { t, i18n } = useTranslation();

// Get translation
const title = t('hero.title');
const subtitle = t('hero.subtitle');

// Change language
i18n.changeLanguage('ar');

// Get current language
const currentLang = i18n.language;
```

---

## 5. Animation Patterns

### Framer Motion Variants

```javascript
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6 } 
  }
};

// Usage
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeIn}
>
  {content}
</motion.div>
```

### Staggered Animations

```javascript
{items.map((item, index) => (
  <motion.div
    key={item.id}
    variants={fadeIn}
    transition={{ delay: index * 0.1 }}
  >
    {item.content}
  </motion.div>
))}
```

---

## 6. Styling Conventions

### CSS Classes

```css
/* Component naming */
.component-name { }
.component-name__element { }
.component-name--modifier { }

/* State classes */
.is-active { }
.is-open { }
.is-loading { }

/* Utility classes */
.text-center { }
.mt-4 { }
.flex { }
```

### CSS Variables Usage

```css
.my-component {
  color: var(--text-primary);
  background: var(--bg-light);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  transition: var(--transition-base);
}
```

---

## 7. Best Practices

### ✅ Do's

```javascript
// Use semantic HTML
<header>, <nav>, <main>, <footer>, <article>, <section>

// Use Redux for global state
const data = useSelector(state => state.property.details);

// Use local useState for component state
const [isOpen, setIsOpen] = useState(false);

// Use useTranslation for texts
const { t } = useTranslation();

// Use CSS modules or component-specific CSS
import './Component.css';
```

### ❌ Don'ts

```javascript
// Don't use inline styles excessively
// Prefer CSS classes

// Don't mutate Redux state directly
// Use Redux Toolkit reducers

// Don't hardcode text
// Use i18n translations

// Don't forget accessibility
// Add aria-labels, alt texts, semantic HTML
```

---

## 8. Testing Guide

### Component Testing Checklist

- [ ] Component renders without errors
- [ ] Props are passed correctly
- [ ] Redux state updates correctly
- [ ] User interactions work
- [ ] Forms validate correctly
- [ ] Translations work for both languages
- [ ] Responsive on all screen sizes
- [ ] Animations play smoothly
- [ ] Links navigate correctly
- [ ] Images load properly

---

<div align="center">

**📚 توثيق شامل للمكونات**

**📚 Complete Components Documentation**

**جاهز للتطوير والتوسع**

**Ready for Development and Scaling**

</div>
