import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { FaBars, FaTimes, FaGlobe, FaMoon, FaSun } from '../Icons';
import { toggleMobileMenu, closeMobileMenu, setLanguage, setScrolled, toggleTheme } from '../../features/ui/uiSlice';
import './Header.css';

const Header = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const location = useLocation();
  const { mobileMenuOpen, scrolled, language, theme } = useSelector(state => state.ui);

  useEffect(() => {
    const handleScroll = () => {
      dispatch(setScrolled(window.scrollY > 50));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);

  const handleLanguageToggle = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    dispatch(setLanguage(newLang));
    i18n.changeLanguage(newLang);
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const handleLinkClick = () => {
    dispatch(closeMobileMenu());
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <Link to="/" className="logo" onClick={handleLinkClick}>
          <span className="logo-text">Luxor</span>
          <span className="logo-accent">House</span>
        </Link>

        <nav className={`nav ${mobileMenuOpen ? 'open' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            {t('nav.home')}
          </Link>
          <Link 
            to="/property" 
            className={`nav-link ${isActive('/property') ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            {t('nav.property')}
          </Link>
          <Link 
            to="/gallery" 
            className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            {t('nav.gallery')}
          </Link>
          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            {t('nav.contact')}
          </Link>
        </nav>

        <div className="header-actions">
          <button className="lang-toggle" onClick={handleLanguageToggle}>
            <FaGlobe />
            <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button className="theme-toggle" onClick={handleThemeToggle} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>
          
          <Link to="/booking" className="btn-book" onClick={handleLinkClick}>
            {t('nav.booking')}
          </Link>

          <button 
            className="menu-toggle"
            onClick={() => dispatch(toggleMobileMenu())}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
