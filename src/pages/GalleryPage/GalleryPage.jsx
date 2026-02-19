import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaTimes } from '../../components/Icons';
import { setFilter, openLightbox, closeLightbox } from '../../features/gallery/gallerySlice';
import './GalleryPage.css';

const GalleryPage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { images, filter, lightboxOpen, selectedImage } = useSelector(state => state.gallery);
  const language = useSelector(state => state.ui.language);

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  const handleImageClick = (image) => {
    dispatch(openLightbox(image));
  };

  const handleCloseLightbox = () => {
    dispatch(closeLightbox());
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <div className="gallery-page">
      <div className="container">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="gallery-header"
        >
          <h1 className="page-title">{t('gallery.title')}</h1>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.2 }}
          className="gallery-filters"
        >
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => dispatch(setFilter('all'))}
          >
            {t('gallery.all')}
          </button>
          <button
            className={`filter-btn ${filter === 'interior' ? 'active' : ''}`}
            onClick={() => dispatch(setFilter('interior'))}
          >
            {t('gallery.interior')}
          </button>
          <button
            className={`filter-btn ${filter === 'exterior' ? 'active' : ''}`}
            onClick={() => dispatch(setFilter('exterior'))}
          >
            {t('gallery.exterior')}
          </button>
        </motion.div>

        {/* Image Grid */}
        <div className="gallery-grid">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: index * 0.05 }}
              className="gallery-item"
              onClick={() => handleImageClick(image)}
            >
              <img src={image.url} alt={image.title[language]} loading="lazy" />
              <div className="gallery-overlay">
                <h3>{image.title[language]}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && selectedImage && (
        <div className="lightbox" onClick={handleCloseLightbox}>
          <button className="lightbox-close" onClick={handleCloseLightbox}>
            <FaTimes />
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.url} alt={selectedImage.title[language]} />
            <h3>{selectedImage.title[language]}</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
