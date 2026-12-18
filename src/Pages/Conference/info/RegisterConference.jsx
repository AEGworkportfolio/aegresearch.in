import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Animation variants for framer-motion
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.5, ease: 'easeOut' },
};

// RegisterForm Component
const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    affiliation: '',
    department: '',
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '1957f5b0-d2fa-400e-b21c-35842cff2e51',
          from_name: 'Conference Registration Desk',
          subject: `New Conference Registration: ${formData.name}`,
          ...formData,
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert('Registration Successful! Your details have been sent to aegresearchlens@gmail.com.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          affiliation: '',
          department: '',
        });
      } else {
        alert('Failed to register: ' + (result.message || 'Please try again.'));
      }
    } catch (error) {
      console.error('Registration submission error:', error);
      alert('Network error. Failed to register. Please check your connection.');
    }
  };

  return (
    <motion.div
      className='flex justify-center items-center h-screen bg-gray-800'
      variants={fadeInUp}
      initial='initial'
      animate='animate'
    >
      <motion.div className='text-center w-4/5 max-w-md' variants={fadeInUp}>
        <motion.h2
          className='text-white mb-5 text-2xl font-bold'
          variants={fadeInUp}
        >
          Register Now:
        </motion.h2>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <input
              type='text'
              name='name'
              placeholder='Enter Your Name'
              value={formData.name}
              onChange={handleChange}
              required
              className='w-full p-4 my-2 border-2 border-cyan-400 rounded-2xl text-base backdrop-blur-md bg-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors'
            />
          </div>
          <div>
            <input
              type='email'
              name='email'
              placeholder='Enter Your Email'
              value={formData.email}
              onChange={handleChange}
              required
              className='w-full p-4 my-2 border-2 border-cyan-400 rounded-2xl text-base backdrop-blur-md bg-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors'
            />
          </div>
          <div>
            <input
              type='tel'
              name='phone'
              placeholder='Enter Your Phone'
              value={formData.phone}
              onChange={handleChange}
              required
              className='w-full p-4 my-2 border-2 border-cyan-400 rounded-2xl text-base backdrop-blur-md bg-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors'
            />
          </div>
          <div>
            <input
              type='text'
              name='affiliation'
              placeholder='Enter Your Institute'
              value={formData.affiliation}
              onChange={handleChange}
              required
              className='w-full p-4 my-2 border-2 border-cyan-400 rounded-2xl text-base backdrop-blur-md bg-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors'
            />
          </div>
          <div>
            <input
              type='text'
              name='department'
              placeholder='Enter Your Department'
              value={formData.department}
              onChange={handleChange}
              required
              className='w-full p-4 my-2 border-2 border-cyan-400 rounded-2xl text-base backdrop-blur-md bg-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors'
            />
          </div>
          <motion.button
            type='submit'
            className='bg-white text-black py-4 px-8 text-center inline-block text-base my-5 cursor-pointer rounded-full transition-all duration-300 backdrop-blur-md hover:bg-gray-200 hover:-translate-y-1 w-full md:w-auto'
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            Submit
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default RegisterForm;
