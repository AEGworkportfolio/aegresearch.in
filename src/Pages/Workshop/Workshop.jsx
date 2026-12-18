import React from 'react';
import { motion } from 'framer-motion';
import { FaReact } from 'react-icons/fa';
import workshop1 from '../../assets/images/events/Workshop 2023/workshop1.jpg';
import workshop2 from '../../assets/images/events/Workshop 2023/workshop2.jpg';
import workshop3 from '../../assets/images/events/Workshop 2023/workshop3.jpg';
import workshop4 from '../../assets/images/events/Workshop 2023/workshop4.jpg';
import workshop5 from '../../assets/images/events/Workshop 2023/workshop5.jpg';
import workshop6 from '../../assets/images/events/Workshop 2023/workshop6.jpg';
import workshop7 from '../../assets/images/events/Workshop 2023/workshop7.jpg';
import workshop8 from '../../assets/images/events/Workshop 2023/workshop8.jpg';
import workshop9 from '../../assets/images/events/Workshop 2023/workshop9.jpg';
import workshop11 from '../../assets/images/events/Workshop 2023/workshop11.jpg';
import workshop20 from '../../assets/images/events/Workshop 2023/workshop20.JPG';
import workshop21 from '../../assets/images/events/Workshop 2023/workshop21.JPG';

// Animation variants for framer-motion

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 1 },
};

const Workshop = () => {
  return (
    <motion.div
      className='font-poppins p-12 md:p-5 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md text-gray-800 min-h-screen flex flex-col items-center justify-center bg-cover bg-center animate-fade-in'
      style={{
        backgroundImage:
          "url('https://www.transparenttextures.com/patterns/cubes.png')",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.header
        className='text-center mb-12'
        variants={fadeIn}
        initial='initial'
        animate='animate'
      >
        <motion.h1
          className='text-6xl md:text-4xl text-black tracking-widest uppercase relative inline-block z-10 p-2.5 bg-white/10 rounded-2xl shadow-lg'
          variants={fadeInUp}
        >
          Workshop
        </motion.h1>
        <motion.h2
          className='text-3xl md:text-xl text-white mt-2.5'
          variants={fadeInUp}
        ></motion.h2>
        <motion.div
          className='text-5xl text-cyan-400 mt-2.5 animate-pulse'
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FaReact />
        </motion.div>
      </motion.header>

      <section>
        <motion.ul
          className='list-none p-0 w-full max-w-6xl mx-auto flex flex-wrap justify-center items-center gap-5'
          variants={fadeIn}
          initial='initial'
          animate='animate'
        >
          {[
            {
              src: workshop1,
              alt: 'AEG Research Workshop - Hands-on Research Methodology Session in Bhopal',
            },
            {
              src: workshop2,
              alt: 'AEG Research Workshop - Data Analysis & Technical Setup Session',
            },
            {
              src: workshop3,
              alt: 'AEG Research Workshop - Experimental & Simulation Guidance',
            },
            {
              src: workshop4,
              alt: 'AEG Research Workshop - Thesis & Paper Writing Interactive Session',
            },
            {
              src: workshop5,
              alt: 'AEG Research Workshop - SCI Paper Publication Guidance',
            },
            {
              src: workshop6,
              alt: 'AEG Research Workshop - Practical Research Tools Training',
            },
            {
              src: workshop7,
              alt: 'AEG Research Workshop - Research Setup & Fabrication Demo',
            },
            {
              src: workshop8,
              alt: 'AEG Research Workshop - Academic Research Presentation Training',
            },
            {
              src: workshop9,
              alt: 'AEG Research Workshop - Advanced Simulation Techniques',
            },
            {
              src: workshop11,
              alt: 'AEG Research Workshop - Experimental Laboratory Practice',
            },
            {
              src: workshop20,
              alt: 'AEG Research Workshop - Researcher Collaboration Session',
            },
            {
              src: workshop21,
              alt: 'AEG Research Workshop - Technical Writing & Citation Training',
            },
          ].map((workshop, index) => (
            <motion.li
              key={index}
              className='bg-blue-200/60 rounded-2xl m-5 w-80 lg:w-2/5 md:w-full shadow-lg text-xl flex flex-col items-center backdrop-blur-md transition-transform duration-300 ease-in-out overflow-hidden hover:scale-105 hover:shadow-2xl'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={workshop.src}
                alt={workshop.alt}
                className='w-full h-48 object-cover'
              />
              <div className='p-4 text-center'>
                {/* Content can be added here */}
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* ========================================================= */}
      {/* <RegisterConference/> */}
    </motion.div>
  );
};

export default Workshop;
