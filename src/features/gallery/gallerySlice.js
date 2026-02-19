import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  images: [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
      title: { en: "Living Room", ar: "غرفة المعيشة" },
      category: "interior",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
      title: { en: "Master Bedroom", ar: "غرفة النوم الرئيسية" },
      category: "interior",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=2070&auto=format&fit=crop",
      title: { en: "Kitchen", ar: "المطبخ" },
      category: "interior",
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
      title: { en: "Bathroom", ar: "الحمام" },
      category: "interior",
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
      title: { en: "Exterior View", ar: "المظهر الخارجي" },
      category: "exterior",
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=2070&auto=format&fit=crop",
      title: { en: "Garden", ar: "الحديقة" },
      category: "exterior",
    },
    {
      id: 7,
      url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
      title: { en: "Pool Area", ar: "منطقة المسبح" },
      category: "exterior",
    },
    {
      id: 8,
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
      title: { en: "Second Bedroom", ar: "غرفة النوم الثانية" },
      category: "interior",
    },
    {
      id: 9,
      url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074&auto=format&fit=crop",
      title: { en: "Dining Area", ar: "منطقة الطعام" },
      category: "interior",
    },
    {
      id: 10,
      url: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=2070&auto=format&fit=crop",
      title: { en: "Terrace", ar: "الشرفة" },
      category: "exterior",
    },
  ],
  selectedImage: null,
  filter: "all",
  lightboxOpen: false,
};

const gallerySlice = createSlice({
  name: "gallery",
  initialState,
  reducers: {
    setSelectedImage: (state, action) => {
      state.selectedImage = action.payload;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    openLightbox: (state, action) => {
      state.lightboxOpen = true;
      state.selectedImage = action.payload;
    },
    closeLightbox: (state) => {
      state.lightboxOpen = false;
      state.selectedImage = null;
    },
    addImages: (state, action) => {
      state.images = [...state.images, ...action.payload];
    },
  },
});

export const {
  setSelectedImage,
  setFilter,
  openLightbox,
  closeLightbox,
  addImages,
} = gallerySlice.actions;
export default gallerySlice.reducer;
