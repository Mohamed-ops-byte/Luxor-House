import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import DatePicker from 'react-datepicker';
import { differenceInDays } from 'date-fns';
import { FaCalendarAlt, FaUsers, FaCheckCircle } from '../../components/Icons';
import {
  setCheckIn,
  setCheckOut,
  setGuests,
  setPersonalInfo,
  calculatePrice,
  submitBooking,
  bookingSuccess,
  resetBooking
} from '../../features/booking/bookingSlice';
import 'react-datepicker/dist/react-datepicker.css';
import './BookingPage.css';

const BookingPage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { bookingData, bookedDates, totalPrice, numberOfNights, status, confirmationNumber } = useSelector(state => state.booking);
  const property = useSelector(state => state.property.details);
  const language = useSelector(state => state.ui.language);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    nationality: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  // Calculate price when dates change
  useEffect(() => {
    if (bookingData.checkIn && bookingData.checkOut) {
      const nights = differenceInDays(bookingData.checkOut, bookingData.checkIn);
      if (nights > 0) {
        dispatch(calculatePrice({ nights, pricePerNight: property.price.perNight }));
      }
    }
  }, [bookingData.checkIn, bookingData.checkOut, dispatch, property.price.perNight]);

  const handleDateChange = (dates) => {
    const [start, end] = dates;
    dispatch(setCheckIn(start));
    dispatch(setCheckOut(end));
  };

  const handleGuestsChange = (value) => {
    if (value > 0 && value <= property.capacity.guests) {
      dispatch(setGuests(value));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!bookingData.checkIn) newErrors.checkIn = 'Please select check-in date';
    if (!bookingData.checkOut) newErrors.checkOut = 'Please select check-out date';
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.nationality.trim()) newErrors.nationality = 'Nationality is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      dispatch(setPersonalInfo(formData));
      dispatch(submitBooking());
      
      // Simulate API call
      setTimeout(() => {
        const confirmNum = 'LXR' + Date.now().toString().slice(-8);
        dispatch(bookingSuccess(confirmNum));
      }, 1500);
    }
  };

  const handleNewBooking = () => {
    dispatch(resetBooking());
    setFormData({
      name: '',
      email: '',
      phone: '',
      nationality: '',
      message: ''
    });
    setErrors({});
  };

  const isDateDisabled = (date) => {
    return bookedDates.some(range => 
      date >= range.start && date <= range.end
    );
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  // Success Screen
  if (status === 'success') {
    return (
      <div className="booking-page">
        <div className="container">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="success-screen"
          >
            <div className="success-icon">
              <FaCheckCircle />
            </div>
            <h1>{t('booking.success')}</h1>
            <div className="confirmation-box">
              <p>{t('booking.confirmationNumber')}</p>
              <h2>{confirmationNumber}</h2>
            </div>
            <div className="booking-summary">
              <h3>{property.title[language]}</h3>
              <div className="summary-details">
                <div className="summary-item">
                  <strong>{t('booking.checkIn')}:</strong>
                  <span>{bookingData.checkIn?.toLocaleDateString()}</span>
                </div>
                <div className="summary-item">
                  <strong>{t('booking.checkOut')}:</strong>
                  <span>{bookingData.checkOut?.toLocaleDateString()}</span>
                </div>
                <div className="summary-item">
                  <strong>{t('booking.guests')}:</strong>
                  <span>{bookingData.guests}</span>
                </div>
                <div className="summary-item">
                  <strong>{t('booking.totalPrice')}:</strong>
                  <span className="price">${totalPrice}</span>
                </div>
              </div>
            </div>
            <div className="success-actions">
              <button className="btn-primary" onClick={handleNewBooking}>
                {t('booking.submit')}
              </button>
              <button className="btn-secondary" onClick={() => navigate('/')}>
                {t('nav.home')}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="container">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="booking-header"
        >
          <h1 className="page-title">{t('booking.title')}</h1>
          <p className="page-subtitle">{property.title[language]}</p>
        </motion.div>

        <div className="booking-content">
          {/* Booking Form */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
            className="booking-form-section"
          >
            <form onSubmit={handleSubmit} className="booking-form">
              {/* Date Selection */}
              <div className="form-section">
                <h3>{t('booking.checkIn')} & {t('booking.checkOut')}</h3>
                <div className="date-picker-wrapper">
                  <FaCalendarAlt className="input-icon" />
                  <DatePicker
                    selected={bookingData.checkIn}
                    onChange={handleDateChange}
                    startDate={bookingData.checkIn}
                    endDate={bookingData.checkOut}
                    selectsRange
                    minDate={new Date()}
                    filterDate={(date) => !isDateDisabled(date)}
                    placeholderText={`${t('booking.checkIn')} - ${t('booking.checkOut')}`}
                    className="date-input"
                    dateFormat="MMM dd, yyyy"
                  />
                </div>
                {(errors.checkIn || errors.checkOut) && (
                  <span className="error-message">{errors.checkIn || errors.checkOut}</span>
                )}
              </div>

              {/* Guests */}
              <div className="form-section">
                <h3>{t('booking.guests')}</h3>
                <div className="guests-selector">
                  <FaUsers className="input-icon" />
                  <button
                    type="button"
                    className="guest-btn"
                    onClick={() => handleGuestsChange(bookingData.guests - 1)}
                  >
                    -
                  </button>
                  <span className="guest-count">{bookingData.guests}</span>
                  <button
                    type="button"
                    className="guest-btn"
                    onClick={() => handleGuestsChange(bookingData.guests + 1)}
                  >
                    +
                  </button>
                  <span className="guest-max">
                    (Max: {property.capacity.guests})
                  </span>
                </div>
              </div>

              {/* Personal Information */}
              <div className="form-section">
                <h3>{t('booking.personalInfo')}</h3>
                
                <div className="form-group">
                  <label>{t('booking.fullName')} *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={errors.name ? 'error' : ''}
                    placeholder={t('booking.fullName')}
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>{t('booking.email')} *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={errors.email ? 'error' : ''}
                      placeholder={t('booking.email')}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label>{t('booking.phone')} *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={errors.phone ? 'error' : ''}
                      placeholder={t('booking.phone')}
                    />
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label>{t('booking.nationality')} *</label>
                  <input
                    type="text"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleInputChange}
                    className={errors.nationality ? 'error' : ''}
                    placeholder={t('booking.nationality')}
                  />
                  {errors.nationality && <span className="error-message">{errors.nationality}</span>}
                </div>

                <div className="form-group">
                  <label>{t('booking.message')}</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder={t('booking.message')}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-submit"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? t('common.loading') : t('booking.submit')}
              </button>
            </form>
          </motion.div>

          {/* Booking Summary */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.3 }}
            className="booking-summary-card"
          >
            <div className="property-preview">
              <img src={property.details?.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=400'} alt={property.title[language]} />
              <h3>{property.title[language]}</h3>
            </div>

            <div className="summary-section">
              <h4>{t('booking.title')}</h4>
              {bookingData.checkIn && bookingData.checkOut && (
                <>
                  <div className="summary-row">
                    <span>{t('booking.checkIn')}</span>
                    <strong>{bookingData.checkIn.toLocaleDateString()}</strong>
                  </div>
                  <div className="summary-row">
                    <span>{t('booking.checkOut')}</span>
                    <strong>{bookingData.checkOut.toLocaleDateString()}</strong>
                  </div>
                  <div className="summary-row">
                    <span>{t('booking.guests')}</span>
                    <strong>{bookingData.guests}</strong>
                  </div>
                  <div className="summary-divider"></div>
                  <div className="summary-row">
                    <span>${property.price.perNight} × {numberOfNights} {t('booking.nights')}</span>
                    <strong>${totalPrice}</strong>
                  </div>
                  <div className="summary-divider"></div>
                  <div className="summary-row total">
                    <span>{t('booking.totalPrice')}</span>
                    <strong className="price-large">${totalPrice}</strong>
                  </div>
                </>
              )}
              {!bookingData.checkIn && (
                <p className="no-dates">Please select your dates</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
