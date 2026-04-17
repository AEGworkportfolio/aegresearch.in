// src/pages/HomePage.jsx
import React, { useState } from "react";
import { Link, Element } from "react-scroll";

import HomeCrousal from "../Thesis_work/HomeCrousal";
import ServicesHome from '../Thesis_work/ResearchHubPage';
import FlowChart from "../Thesis_work/FlowChart";
import Form from "../Thesis_work/ContactForm";

const NAV_OFFSET = -80; // adjust if your navbar height different

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = [
    { to: "home", label: "Home" },
    { to: "services", label: "Services" },
    { to: "flowchart", label: "Flow Chart" },
    { to: "contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-sm shadow">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="text-xl font-bold">YourLogo</div>
        </div>

        {/* Desktop links */}
        <nav>
          <ul className="hidden md:flex gap-6 text-gray-700">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  activeClass="font-semibold text-blue-600"
                  to={l.to}
                  spy={true}
                  smooth={true}
                  offset={NAV_OFFSET}
                  duration={500}
                  className="cursor-pointer hover:text-blue-600"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen((s) => !s)}
              aria-label="Toggle menu"
              className="p-2"
            >
              {/* simple hamburger svg */}
              {!open ? (
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M6 18L18 6" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <ul className="flex flex-col p-4 gap-3">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  spy={true}
                  smooth={true}
                  offset={NAV_OFFSET}
                  duration={500}
                  className="block py-2 cursor-pointer"
                  onClick={() => setOpen(false)} // close on click
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

const HomePage = () => {
  return (
    <div className="bg-white text-gray-800 overflow-x-hidden">
      <Navbar />

      {/* Add top padding equal to navbar height so content not hidden under fixed header */}
      <main className="pt-20"> 
        <Element name="home" className="min-h-screen flex items-center justify-center">
          <HomeCrousal />
        </Element>

        <Element name="services" className="min-h-screen flex items-center justify-center">
          <ServicesHome />
        </Element>

        <Element name="flowchart" className="min-h-screen flex items-center justify-center">
          <FlowChart />
        </Element>

        <Element name="contact" className="min-h-screen flex items-center justify-center">
          <Form />
        </Element>
      </main>
    </div>
  );
};

export default HomePage;
