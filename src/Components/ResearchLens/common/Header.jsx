import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Mail,
  Phone,
  User,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import researchLogo from '../../../assets/images/logos/Assurance/ResearchLens.jpeg';

const serviceDropdownItems = [
  {
    name: 'Dissertation Development & Guidance',
    to: '/dissertation-development-guidance',
  },
  {
    name: 'Professional Thesis Assistance',
    to: '/professional-thesis-assistance',
  },
  {
    name: 'Research Proposal Development',
    to: '/research-proposal-development',
  },
  {
    name: 'Academic Editing & Proofreading',
    to: '/academic-editing-proofreading',
  },
  {
    name: 'Thesis Defense & Viva Preparation',
    to: '/thesis-defense-viva-preparation',
  },
  {
    name: 'Advanced Research Data Analytics',
    to: '/advanced-research-data-analytics',
  },
  {
    name: 'Research Methodology & Study Design',
    to: '/research-methodology-study-design',
  },
  {
    name: 'Academic Referencing & Citation Management',
    to: '/citation-reference-integrity',
  },
  {
    name: 'Research Originality & Academic Integrity Review',
    to: '/research-originality-academic-integrity-review',
  }
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const location = useLocation();
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsServicesOpen(true);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 250);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    setIsMobileServicesOpen(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, [location.pathname]);

  const isHomeActive = location.pathname === '/thesis-home' || location.pathname === '/thesis-home';
  const isAboutActive = location.pathname === '/thesis-home/about';
  const isConferenceActive = location.pathname === '/thesis-home/conference';
  const isServicesActive =
    location.pathname === '/services' ||
    serviceDropdownItems.some((item) => location.pathname === item.to);
  const isContactActive =
    location.pathname === '/contact-form' ||
    location.pathname === '/thesis-home/contact';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
        isScrolled ? 'shadow-lg' : ''
      }`}
      style={{
        transform: isScrolled ? 'translateY(-36px)' : 'translateY(0)'
      }}
    >
      {/* Top Bar - uses global common class bg-brand-slate */}
      <div className="bg-brand-slate text-white px-4 py-2 h-9">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <a
              href="mailto:aeggrouphelpdesk@gmail.com"
              className="flex items-center space-x-2 text-white hover:text-brand-peach transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">aeggrouphelpdesk@gmail.com</span>
              <span className="sm:hidden">Contact Us</span>
            </a>
            <a
              href="tel:+916268558700"
              className="flex items-center space-x-2 text-white hover:text-brand-peach transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+91 6268558700</span>
            </a>
          </div>
          <div
            className="flex items-center space-x-2 cursor-pointer transition-colors duration-200 text-white hover:text-brand-peach"
            onClick={() => window.open('https://crm.aegservices.in/admin/', '_blank')}
          >
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Employee Login</span>
            <span className="sm:hidden">Login</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white px-8 py-3 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex justify-between items-center mr-8">
          {/* Logo / Brand */}
          <Link to="/thesis-home" className="flex items-center space-x-2 group">
            <img
              src={researchLogo}
              alt="Research Lens Logo"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-contain shadow-xs group-hover:scale-105 transition-transform"
            />
            <div>
              <div className="flex items-baseline space-x-1.5">
                <span className="font-extrabold text-2xl text-brand-orange">
                  Research
                </span>
                <span className="text-2xl font-extrabold text-brand-slate">
                  Lens
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {/* Home Link */}
            <Link
              to="/thesis-home"
              className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-all relative ${
                isHomeActive
                  ? 'bg-brand-orange text-white'
                  : 'text-brand-slate hover:bg-brand-peach hover:text-brand-maroon'
              }`}
            >
              Home
              {isHomeActive && (
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-brand-orange" />
              )}
            </Link>

            <Link
              to="/thesis-home/about"
              className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-all relative ${
                isAboutActive
                  ? 'bg-brand-orange text-white'
                  : 'text-brand-slate hover:bg-brand-peach hover:text-brand-maroon'
              }`}
            >
              About
              {isAboutActive && (
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-brand-orange" />
              )}
            </Link>
            <Link
              to="/thesis-home/conference"
              className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-all relative ${
                isConferenceActive
                  ? 'bg-brand-orange text-white'
                  : 'text-brand-slate hover:bg-brand-peach hover:text-brand-maroon'
              }`}
            >
              Conference
              {isConferenceActive && (
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-brand-orange" />
              )}
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => {
                  if (timeoutRef.current) clearTimeout(timeoutRef.current);
                  setIsServicesOpen((prev) => !prev);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-md transition-all relative ${
                  isServicesActive
                    ? 'bg-brand-peach text-brand-orange'
                    : 'text-brand-slate hover:bg-brand-peach hover:text-brand-maroon'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isServicesOpen ? 'rotate-180' : ''
                  }`}
                />
                {isServicesActive && (
                  <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-brand-orange" />
                )}
              </button>

              {/* Desktop Dropdown Menu with zero-gap hover bridge */}
              {isServicesOpen && (
                <div
                  className="absolute left-0 top-full pt-2 w-80 sm:w-[380px] z-50 animate-fadeIn"
                  style={{ animationDuration: '0.2s' }}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div 
                    className="w-full bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden services-dropdown-panel"
                    style={{ backgroundColor: '#ffffff', opacity: 1 }}
                  >
                    {/* Top Accent Gradient Ribbon */}
                    <div 
                      className="h-1.5 w-full bg-gradient-to-r from-brand-orange via-brand-crimson to-brand-blue" 
                      style={{ background: 'linear-gradient(to right, #FF6B35, #A82020, #2563EB)' }}
                    />
                    
                    {/* Clean Dropdown Sub-Header */}
                    <div 
                      className="px-4 py-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between services-dropdown-subhead"
                      style={{ backgroundColor: '#f8fafc' }}
                    >
                      <span className="text-xs font-bold text-brand-slate uppercase tracking-wider">
                        Doctoral &amp; Thesis Services
                      </span>
                      <span 
                        className="text-[11px] font-bold text-brand-orange bg-brand-peach px-2.5 py-0.5 rounded-full border border-brand-orange/30"
                        style={{ backgroundColor: '#FFE5DB', color: '#FF6B35' }}
                      >
                        9 Services
                      </span>
                    </div>

                    {/* Services Links List */}
                    <div 
                      className="p-2 space-y-1 bg-white services-dropdown-list" 
                      style={{ backgroundColor: '#ffffff', opacity: 1 }}
                    >
                      {serviceDropdownItems.map((service) => {
                        const isItemActive = location.pathname === service.to;
                        return (
                          <Link
                            key={service.name}
                            to={service.to}
                            onClick={() => setIsServicesOpen(false)}
                            className={`dropdown-service-item px-3.5 py-2.5 rounded-xl transition-all duration-150 group ${
                              isItemActive
                                ? 'active font-bold shadow-xs'
                                : 'hover:translate-x-1'
                            }`}
                            style={{
                              backgroundColor: isItemActive ? '#FFE5DB' : undefined,
                              borderLeftColor: isItemActive ? '#FF6B35' : undefined,
                              color: isItemActive ? '#FF6B35' : undefined
                            }}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-1.5 h-1.5 rounded-full transition-all duration-150 flex-shrink-0 ${
                                  isItemActive
                                    ? 'bg-brand-orange scale-125'
                                    : 'bg-slate-400 group-hover:bg-brand-orange group-hover:scale-125'
                                }`}
                                style={{
                                  backgroundColor: isItemActive ? '#FF6B35' : undefined
                                }}
                              />
                              <span className="text-xs sm:text-[13px] font-semibold transition-colors leading-snug">
                                {service.name}
                              </span>
                            </div>
                            <ChevronRight
                              className={`w-3.5 h-3.5 text-brand-orange transition-all duration-150 flex-shrink-0 ${
                                isItemActive
                                  ? 'opacity-100 translate-x-0'
                                  : 'opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0'
                              }`}
                              style={{ color: '#FF6B35' }}
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

          
            {/* Contact Us Page Link */}
            <Link
              to="/thesis-home/contact"
              className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-all relative ${
                isContactActive
                  ? 'bg-brand-orange text-white'
                  : 'text-brand-slate hover:bg-brand-peach hover:text-brand-maroon'
              }`}
            >
              Contact Us
            </Link>

            {/* Back to Home Button */}
            <Link
              to="/"
              className="ml-2 px-4 py-2 text-xs font-bold rounded-full transition-all shadow-xs border border-brand-slate text-brand-slate hover:bg-brand-peach hover:border-brand-orange hover:text-brand-maroon"
            >
              Back to Home
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md transition-colors text-brand-slate"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-brand-slate" />
            ) : (
              <Menu className="w-6 h-6 text-brand-slate" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 border-t border-slate-100 pt-3 pb-4 px-2 space-y-1 bg-white">
            <Link
              to="/thesis-home"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                isHomeActive
                  ? 'bg-brand-orange text-white'
                  : 'text-brand-slate hover:bg-brand-peach hover:text-brand-maroon'
              }`}
            >
              Home
            </Link>

             <Link
              to="/thesis-home/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                isAboutActive 
                  ? 'bg-brand-orange text-white'
                  : 'text-brand-slate hover:bg-brand-peach hover:text-brand-maroon'
              }`}
            >
              About
            </Link>

             <Link
              to="/thesis-home/Conference"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                isConferenceActive 
                  ? 'bg-brand-orange text-white'
                  : 'text-brand-slate hover:bg-brand-peach hover:text-brand-maroon'
              }`}
            >
              Conference
            </Link>

            {/* Mobile Services Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isServicesActive ? 'text-brand-orange' : 'text-brand-slate'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isMobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isMobileServicesOpen && (
                <div 
                  className="pl-3 pr-2 py-2 space-y-1 rounded-xl mt-1.5 border border-brand-orange/30 shadow-xs"
                  style={{ backgroundColor: '#FFE5DB' }}
                >
                  {serviceDropdownItems.map((service) => {
                    const isItemActive = location.pathname === service.to;
                    return (
                      <Link
                        key={service.name}
                        to={service.to}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                          isItemActive
                            ? 'bg-brand-orange text-white shadow-xs font-bold'
                            : 'text-brand-slate hover:bg-white hover:text-brand-orange hover:translate-x-1'
                        }`}
                        style={{
                          backgroundColor: isItemActive ? '#FF6B35' : undefined,
                          color: isItemActive ? '#ffffff' : '#334155'
                        }}
                      >
                        <span>{service.name}</span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-60 flex-shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              to="/thesis-home/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                isContactActive
                  ? 'bg-brand-orange text-white'
                  : 'text-brand-slate hover:bg-brand-peach hover:text-brand-maroon'
              }`}
            >
              Contact Us
            </Link>

            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-bold transition-colors text-brand-blue"
            >
              &larr; Back to home
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
