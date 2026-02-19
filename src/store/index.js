import { configureStore } from '@reduxjs/toolkit';
import propertyReducer from '../features/property/propertySlice';
import bookingReducer from '../features/booking/bookingSlice';
import galleryReducer from '../features/gallery/gallerySlice';
import uiReducer from '../features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    property: propertyReducer,
    booking: bookingReducer,
    gallery: galleryReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
