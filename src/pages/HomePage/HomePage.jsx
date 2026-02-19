import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { FaBed, FaBath, FaUsers, FaWifi, FaSwimmingPool, FaParking, FaStar, FaMapMarkerAlt } from '../../components/Icons';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './HomePage.css';

const HomePage = () => {
  const { t } = useTranslation();
  const property = useSelector(state => state.property.details);
  const images = useSelector(state => state.gallery.images);
  const language = useSelector(state => state.ui.language);

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="home-page">
      {/* Hero Section with Image Slider */}
      <section className="hero-section">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          className="hero-swiper"
        >
          {images.slice(0, 5).map((image) => (
            <SwiperSlide key={image.id}>
              <div className="hero-slide" style={{ backgroundImage: `url(${image.url})` }}>
                <div className="hero-overlay"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="hero-content">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="hero-text"
          >
            <h1 className="hero-title">{t('hero.title')}</h1>
            <p className="hero-subtitle">{t('hero.subtitle')}</p>
            <p className="hero-description">{t('hero.description')}</p>
            <div className="hero-buttons">
              <Link to="/booking" className="btn btn-primary">
                {t('hero.bookNow')}
              </Link>
              <Link to="/gallery" className="btn btn-secondary">
                {t('hero.viewGallery')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="quick-info">
        <div className="container">
          <div className="info-grid">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="info-card"
            >
              <FaUsers className="info-icon" />
              <h3>{property.capacity.guests}</h3>
              <p>{t('property.guests')}</p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.1 }}
              className="info-card"
            >
              <FaBed className="info-icon" />
              <h3>{property.capacity.bedrooms}</h3>
              <p>{t('property.bedrooms')}</p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
              className="info-card"
            >
              <FaBath className="info-icon" />
              <h3>{property.capacity.bathrooms}</h3>
              <p>{t('property.bathrooms')}</p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.3 }}
              className="info-card"
            >
              <FaStar className="info-icon" />
              <h3>${property.price.perNight}</h3>
              <p>{t('property.perNight')}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Property Overview */}
      <section className="property-overview">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="overview-content"
          >
            <div className="overview-text">
              <h2 className="section-title">{property.title[language]}</h2>
              <div className="location">
                <FaMapMarkerAlt />
                <span>{property.location[language]}</span>
              </div>
              <p className="overview-description">
                {property.description[language]}
              </p>
              <Link to="/property" className="btn btn-outline">
                {t('common.learnMore')}
              </Link>
            </div>
            <div className="overview-image">
              <img src={images[0]?.url} alt={property.title[language]} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="section-title centered"
          >
            {t('features.title')}
          </motion.h2>
          <div className="features-grid">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="feature-card"
            >
              <div className="feature-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>{t('features.feature1')}</h3>
              <p>{t('features.feature1Desc')}</p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.1 }}
              className="feature-card"
            >
              <div className="feature-icon">
                <FaStar />
              </div>
              <h3>{t('features.feature2')}</h3>
              <p>{t('features.feature2Desc')}</p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
              className="feature-card"
            >
              <div className="feature-icon">
                <FaParking />
              </div>
              <h3>{t('features.feature3')}</h3>
              <p>{t('features.feature3Desc')}</p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.3 }}
              className="feature-card"
            >
              <div className="feature-icon">
                <FaWifi />
              </div>
              <h3>{t('features.feature4')}</h3>
              <p>{t('features.feature4Desc')}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Amenities Preview */}
      <section className="amenities-preview">
        <div className="container">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="section-title centered"
          >
            {t('property.amenities')}
          </motion.h2>
          <div className="amenities-grid">
            {property.amenities.slice(0, 6).map((amenity, index) => (
              <motion.div
                key={amenity.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className="amenity-item"
              >
                <div className="amenity-icon">
                  {amenity.icon === 'wifi' && <FaWifi />}
                  {amenity.icon === 'pool' && <FaSwimmingPool />}
                  {amenity.icon === 'parking' && <FaParking />}
                  {amenity.icon === 'ac' && <FaStar />}
                </div>
                <span>{amenity.name[language]}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="cta-content"
          >
            <h2>{t('hero.checkAvailability')}</h2>
            <p>{t('hero.description')}</p>
            <Link to="/booking" className="btn btn-large">
              {t('hero.bookNow')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
