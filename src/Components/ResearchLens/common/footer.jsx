import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Award,
  BookOpen,
  Home,
  ChevronRight,
  Facebook,
  FileText,
} from 'lucide-react';

const styles = `
  @keyframes floatParticle {
    0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
    50% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
  }
  .particle {
    animation: floatParticle 6s ease-in-out infinite;
  }
  @keyframes glowPulse {
    0%, 100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.5); }
    50% { box-shadow: 0 0 15px rgba(59, 130, 246, 0.8); }
  }
  .glow-pulse {
    animation: glowPulse 2s ease-in-out infinite;
  }
  .footer-link {
    position: relative;
    overflow: hidden;
  }
  .footer-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: currentColor;
    transition: width 0.3s ease;
  }
  .footer-link:hover::after {
    width: 100%;
  }
`;

const Footer = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        type: 'spring',
        stiffness: 120,
      },
    },
  };

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/researchlens?igsh=YWo5ZHRpZzZiYmlj&utm_source=qr', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/aeg-consultancy-services-pvt-ltd/', label: 'LinkedIn' },
    { icon: Facebook, href: 'https://www.facebook.com/share/18hJpsqAGz/?mibextid=wwXIfr', label: 'Facebook' }
  ];

  const quickLinks = [
    { name: 'Home', path: '/thesis-home', icon: Home },
    { name: 'About Us', path: '/thesis-home/about', icon: BookOpen },
    { name: 'All Services', path: '/thesis-home/services', icon: Award },
    { name: 'Contact Us', path: '/thesis-home/contact', icon: Mail },
    { name: 'Terms & Conditions', path: '/terms-and-conditions', icon: FileText },
  ];

  const serviceLinks = [
    { name: 'Dissertation Development & Guidance', path: '/dissertation-development-guidance', icon: ChevronRight },
    { name: 'Professional Thesis Assistance', path: '/professional-thesis-assistance', icon: ChevronRight },
    { name: 'Research Proposal Development', path: '/research-proposal-development', icon: ChevronRight },
    { name: 'Academic Editing & Proofreading', path: '/academic-editing-proofreading', icon: ChevronRight },
    { name: 'Thesis Defense & Viva Preparation', path: '/thesis-defense-viva-preparation', icon: ChevronRight },
    { name: 'Advanced Research Data Analytics', path: '/advanced-research-data-analytics', icon: ChevronRight },
    { name: 'Research Methodology & Study Design', path: '/research-methodology-study-design', icon: ChevronRight },
    { name: 'Academic Referencing & Citation Management', path: '/citation-reference-integrity', icon: ChevronRight },
    { name: 'Research Originality & Academic Integrity Review', path: '/research-originality-academic-integrity-review', icon: ChevronRight },
  ];

  return (
    <footer className='bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 relative overflow-hidden border-t border-gray-800'>
      <style>{styles}</style>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10'>
        <motion.div
          className='grid grid-cols-1 md:grid-cols-4 gap-8'
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
        >
          {/* Branding Section */}
          <motion.div
            variants={itemVariants}
            className='flex flex-col space-y-4'
          >
            <motion.div
              className='flex items-center space-x-2 cursor-pointer'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300 }}
              onClick={() => {
                navigate('/thesis-home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className="text-2xl font-black tracking-tight">
                <span className="text-brand-orange">Research</span>{' '}
                <span className="text-white">Lens</span>
              </span>
            </motion.div>
            <p className='text-sm text-slate-400 max-w-xs leading-relaxed'>
              Pioneering academic and research innovation with end-to-end guidance for scholars,
              researchers, and academic institutions worldwide.
            </p>
            {/* Social Media Icons */}
            <div className='flex space-x-4 pt-1'>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-slate-400 hover:text-brand-orange transition-colors duration-200'
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  title={social.label}
                >
                  <social.icon className='w-5 h-5' />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            variants={itemVariants}
            className='flex flex-col space-y-4'
          >
            <h3 className='text-lg font-bold text-white tracking-wide'>Quick Links</h3>
            <div className='flex flex-col space-y-2'>
              {quickLinks.map(link => (
                <motion.div
                  key={link.name}
                  className='footer-link'
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className='text-slate-300 hover:text-brand-orange transition-colors duration-200 text-sm flex items-center gap-2'
                  >
                    <link.icon className='w-4 h-4 text-brand-orange' />
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Services Links */}
          <motion.div
            variants={itemVariants}
            className='flex flex-col space-y-4'
          >
            <h3 className='text-lg font-bold text-white tracking-wide'>Our Services</h3>
            <div className='flex flex-col space-y-1.5'>
              {serviceLinks.map(service => (
                <motion.div
                  key={service.name}
                  className='footer-link'
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                >
                  <Link
                    to={service.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className='text-slate-300 hover:text-brand-orange transition-colors duration-200 text-xs sm:text-sm flex items-center gap-1.5 group'
                  >
                    <service.icon className='w-3 h-3 group-hover:translate-x-1 transition-transform text-brand-blue flex-shrink-0' />
                    <span>{service.name}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            variants={itemVariants}
            className='flex flex-col space-y-4'
          >
            <h3 className='text-lg font-bold text-white tracking-wide'>Get in Touch</h3>
            <div className='flex flex-col space-y-3'>
              <a
                href='mailto:aeggrouphelpdesk@gmail.com'
                className='flex items-center gap-2 text-sm text-slate-300 hover:text-brand-peach transition-colors duration-200 group'
                style={{ textDecoration: 'none' }}
              >
                <Mail className='w-5 h-5 flex-shrink-0 text-brand-orange' />
                <span className="truncate">aeggrouphelpdesk@gmail.com</span>
              </a>
              <motion.div
                className='flex items-center gap-2 text-sm text-slate-300 cursor-pointer hover:text-brand-peach transition-colors'
                onClick={() => (window.location = 'tel:+916268558700')}
              >
                <Phone className='w-5 h-5 text-brand-blue' />
                <span>+91 6268558700</span>
              </motion.div>
              <motion.div
                className='flex items-start gap-2 text-sm text-slate-400'
              >
                <MapPin className='w-4 h-4 mt-0.5 shrink-0 text-brand-crimson' />
                <div className="text-xs leading-relaxed">
                  <p>329 Kalpana Nagar, BHEL</p>
                  <p>Bhopal, Madhya Pradesh - 462022</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Copyright Notice */}
        <motion.div
          className='mt-12 pt-8 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div>
            © {new Date().getFullYear()} AEG Group - <span className="text-brand-orange">Research Lens</span>. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/terms-and-conditions"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-slate-400 hover:text-brand-orange transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
