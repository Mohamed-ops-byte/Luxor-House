import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaBed, FaBath, FaUsers, FaWifi, FaSwimmingPool, FaParking, FaTv, FaUtensils, FaMapMarkerAlt, FaClock, FaCheckCircle } from '../../components/Icons';
import './PropertyPage.css';

const PropertyPage = () => {
  const { t } = useTranslation();
  const property = useSelector(state => state.property.details);
  const images = useSelector(state => state.gallery.images);
  const language = useSelector(state => state.ui.language);

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const getIcon = (iconName) => {
    const icons = {
      wifi: FaWifi,
      pool: FaSwimmingPool,
      parking: FaParking,
      tv: FaTv,
      kitchen: FaUtensils,
      ac: FaCheckCircle,
      washer: FaCheckCircle,
      garden: FaCheckCircle
    };
    const Icon = icons[iconName] || FaCheckCircle;
    return <Icon />;
  };

  return (
    <div className="property-page">
      {/* Header Section */}
      <section className="property-header">
        <div className="container">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <h1 className="property-title">{property.title[language]}</h1>
            <div className="property-location">
              <FaMapMarkerAlt />
              <span>{property.location[language]}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image Gallery Grid */}
      <section className="property-gallery">
        <div className="container">
          <div className="gallery-grid">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="gallery-main"
            >
              <img src={images[0]?.url} alt="Main view" />
            </motion.div>
            <div className="gallery-side">
              {images.slice(1, 5).map((image, index) => (
                <motion.div
                  key={image.id}
                  initial="hidden"
                  animate="visible"
                  variants={fadeIn}
                  transition={{ delay: index * 0.1 }}
                  className="gallery-item"
                >
                  <img src={image.url} alt={`View ${index + 1}`} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Property Details */}
      <section className="property-details">
        <div className="container">
          <div className="details-grid">
            {/* Left Column */}
            <div className="details-main">
              {/* Overview */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="detail-section"
              >
                <h2>{t('property.overview')}</h2>
                <div className="capacity-info">
                  <div className="capacity-item">
                    <FaUsers />
                    <span>{property.capacity.guests} {t('property.guests')}</span>
                  </div>
                  <div className="capacity-item">
                    <FaBed />
                    <span>{property.capacity.bedrooms} {t('property.bedrooms')}</span>
                  </div>
                  <div className="capacity-item">
                    <FaBath />
                    <span>{property.capacity.bathrooms} {t('property.bathrooms')}</span>
                  </div>
                </div>
                <p className="property-description">
                  {property.description[language]}
                </p>
              </motion.div>

              {/* Amenities */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="detail-section"
              >
                <h2>{t('property.amenities')}</h2>
                <div className="amenities-list">
                  {property.amenities.map((amenity) => (
                    <div key={amenity.id} className="amenity-item-large">
                      <div className="amenity-icon-large">
                        {getIcon(amenity.icon)}
                      </div>
                      <span>{amenity.name[language]}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Features */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="detail-section"
              >
                <h2>{t('property.location')}</h2>
                <ul className="features-list">
                  {property.features.map((feature) => (
                    <li key={feature.id}>
                      <FaCheckCircle className="check-icon" />
                      <span>{feature.text[language]}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* House Rules */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="detail-section"
              >
                <h2>{t('property.rules')}</h2>
                <div className="rules-grid">
                  <div className="rule-item">
                    <FaClock />
                    <div>
                      <strong>{t('booking.checkIn')}</strong>
                      <p>{property.rules.checkIn}</p>
                    </div>
                  </div>
                  <div className="rule-item">
                    <FaClock />
                    <div>
                      <strong>{t('booking.checkOut')}</strong>
                      <p>{property.rules.checkOut}</p>
                    </div>
                  </div>
                </div>
                <p className="cancel-policy">{property.rules.cancelPolicy[language]}</p>
                <ul className="rules-list">
                  {property.rules.additionalRules.map((rule, index) => (
                    <li key={index}>{rule[language]}</li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="details-sidebar">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="booking-card sticky"
              >
                <div className="price-section">
                  <span className="price">
                    {property.price.currencySymbol}{property.price.perNight}
                  </span>
                  <span className="per-night">/ {t('property.perNight')}</span>
                </div>
                <a href="/booking" className="btn-book-large">
                  {t('nav.booking')}
                </a>
                <div className="booking-features">
                  <div className="booking-feature">
                    <FaCheckCircle />
                    <span>{property.rules.cancelPolicy[language]}</span>
                  </div>
                  <div className="booking-feature">
                    <FaCheckCircle />
                    <span>{property.features[4].text[language]}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PropertyPage;
