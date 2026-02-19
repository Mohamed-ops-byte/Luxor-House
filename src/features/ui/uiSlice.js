import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  language: 'en', // en or ar
  theme: 'light',
  mobileMenuOpen: false,
  scrolled: false,
  loading: false,
  notifications: []
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleLanguage: (state) => {
      state.language = state.language === 'en' ? 'ar' : 'en';
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.mobileMenuOpen = false;
    },
    setScrolled: (state, action) => {
      state.scrolled = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    addNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        ...action.payload
      });
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    }
  }
});

export const {
  toggleLanguage,
  setLanguage,
  toggleTheme,
  toggleMobileMenu,
  closeMobileMenu,
  setScrolled,
  setLoading,
  addNotification,
  removeNotification
} = uiSlice.actions;

export default uiSlice.reducer;
