import { createSlice } from '@reduxjs/toolkit';
import { addDays } from 'date-fns';

const initialState = {
  bookingData: {
    checkIn: null,
    checkOut: null,
    guests: 2,
    name: '',
    email: '',
    phone: '',
    message: '',
    nationality: ''
  },
  bookedDates: [
    // Example booked dates - in real app, fetch from backend
    { start: addDays(new Date(), 5), end: addDays(new Date(), 8) },
    { start: addDays(new Date(), 15), end: addDays(new Date(), 20) }
  ],
  totalPrice: 0,
  numberOfNights: 0,
  status: 'idle', // idle, loading, success, error
  error: null,
  confirmationNumber: null
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setCheckIn: (state, action) => {
      state.bookingData.checkIn = action.payload;
    },
    setCheckOut: (state, action) => {
      state.bookingData.checkOut = action.payload;
    },
    setGuests: (state, action) => {
      state.bookingData.guests = action.payload;
    },
    setPersonalInfo: (state, action) => {
      state.bookingData = { ...state.bookingData, ...action.payload };
    },
    calculatePrice: (state, action) => {
      const { nights, pricePerNight } = action.payload;
      state.numberOfNights = nights;
      state.totalPrice = nights * pricePerNight;
    },
    submitBooking: (state) => {
      state.status = 'loading';
    },
    bookingSuccess: (state, action) => {
      state.status = 'success';
      state.confirmationNumber = action.payload;
    },
    bookingError: (state, action) => {
      state.status = 'error';
      state.error = action.payload;
    },
    resetBooking: (state) => {
      return initialState;
    },
    addBookedDates: (state, action) => {
      state.bookedDates.push(action.payload);
    }
  }
});

export const {
  setCheckIn,
  setCheckOut,
  setGuests,
  setPersonalInfo,
  calculatePrice,
  submitBooking,
  bookingSuccess,
  bookingError,
  resetBooking,
  addBookedDates
} = bookingSlice.actions;

export default bookingSlice.reducer;
