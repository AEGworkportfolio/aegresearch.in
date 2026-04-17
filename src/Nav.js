import React, { useState, useEffect } from 'react';
import './Nav.css'; // Create this CSS file for styling

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Function to toggle the menu
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // Function to close the menu when scrolling
  const closeMenuOnScroll = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    // Add event listener for scrolling
    window.addEventListener('scroll', closeMenuOnScroll);

    // Cleanup event listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', closeMenuOnScroll);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>My Website</h1>
      </div>
      <div className={`menu-icon ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div>
      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
