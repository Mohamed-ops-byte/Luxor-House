import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  details: {
    id: 1,
    title: {
      en: 'Luxury Villa in Luxor',
      ar: 'فيلا فاخرة في الأقصر'
    },
    description: {
      en: 'Experience authentic Egyptian hospitality in our beautiful house located in the heart of Luxor. Perfect for tourists who want to explore the ancient wonders while enjoying modern comfort.',
      ar: 'استمتع بالضيافة المصرية الأصيلة في منزلنا الجميل الواقع في قلب الأقصر. مثالي للسياح الذين يرغبون في استكشاف عجائب الحضارة القديمة مع الاستمتاع بالراحة العصرية.'
    },
    location: {
      en: 'Luxor, Egypt',
      ar: 'الأقصر، مصر'
    },
    coordinates: {
      lat: 25.6872,
      lng: 32.6396
    },
    price: {
      perNight: 100,
      currency: 'USD',
      currencySymbol: '$'
    },
    capacity: {
      guests: 6,
      bedrooms: 3,
      bathrooms: 2,
      beds: 4
    },
    amenities: [
      { id: 1, name: { en: 'WiFi', ar: 'واي فاي' }, icon: 'wifi' },
      { id: 2, name: { en: 'Air Conditioning', ar: 'تكييف' }, icon: 'ac' },
      { id: 3, name: { en: 'Kitchen', ar: 'مطبخ' }, icon: 'kitchen' },
      { id: 4, name: { en: 'Private Pool', ar: 'مسبح خاص' }, icon: 'pool' },
      { id: 5, name: { en: 'Garden', ar: 'حديقة' }, icon: 'garden' },
      { id: 6, name: { en: 'Parking', ar: 'موقف سيارات' }, icon: 'parking' },
      { id: 7, name: { en: 'TV', ar: 'تلفزيون' }, icon: 'tv' },
      { id: 8, name: { en: 'Washing Machine', ar: 'غسالة' }, icon: 'washer' }
    ],
    features: [
      { id: 1, text: { en: 'Close to Valley of the Kings', ar: 'قريب من وادي الملوك' } },
      { id: 2, text: { en: 'Walking distance to Luxor Temple', ar: 'على مسافة قريبة من معبد الأقصر' } },
      { id: 3, text: { en: 'Traditional Egyptian architecture', ar: 'عمارة مصرية تقليدية' } },
      { id: 4, text: { en: 'Stunning Nile views', ar: 'إطلالات خلابة على النيل' } },
      { id: 5, text: { en: '24/7 support', ar: 'دعم على مدار الساعة' } }
    ],
    rules: {
      checkIn: '14:00',
      checkOut: '11:00',
      cancelPolicy: {
        en: 'Free cancellation up to 48 hours before check-in',
        ar: 'إلغاء مجاني حتى 48 ساعة قبل تسجيل الوصول'
      },
      additionalRules: [
        { en: 'No smoking inside', ar: 'ممنوع التدخين بالداخل' },
        { en: 'Pets allowed with prior approval', ar: 'الحيوانات الأليفة مسموحة بموافقة مسبقة' },
        { en: 'Suitable for children', ar: 'مناسب للأطفال' }
      ]
    }
  },
  loading: false,
  error: null
};

const propertySlice = createSlice({
  name: 'property',
  initialState,
  reducers: {
    setPropertyDetails: (state, action) => {
      state.details = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const { setPropertyDetails, setLoading, setError } = propertySlice.actions;
export default propertySlice.reducer;
