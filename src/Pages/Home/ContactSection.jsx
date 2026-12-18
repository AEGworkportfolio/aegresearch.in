import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const ContactSection = ({ typography = {} }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setIsSuccess(false);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: '1957f5b0-d2fa-400e-b21c-35842cff2e51',
          from_name: 'Research Lens Website Contact',
          subject: formData.subject ? `Contact Form: ${formData.subject}` : `New Contact Message from ${formData.name}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'N/A',
          subject_title: formData.subject || 'N/A',
          message: formData.message
        })
      });

      const result = await response.json();

      if (result.success) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          phone: '',
          message: ''
        });
      } else {
        setErrorMessage(result.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('Submission error:', err);
      setErrorMessage('Network error. Please check your internet connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Default typography classes in case they're not provided
  const defaultTypography = {
    heading3: 'text-3xl md:text-4xl font-bold',
    heading4: 'text-xl md:text-2xl font-semibold',
    subtitle: 'text-lg md:text-xl',
    body: 'text-base',
    caption: 'text-sm font-medium',
    button: 'text-base font-medium'
  };

  // Merge provided typography with defaults
  const finalTypography = { ...defaultTypography, ...typography };

  return (
    <section
      id='contact'
      className='py-8 md:py-10 lg:py-12 bg-gray-50 relative'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          className='text-center mb-6 md:mb-8'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className={`${finalTypography.heading3} mb-4 text-blue-600`}>
            Let's Build Something Amazing
          </h2>
          <p className={`${finalTypography.subtitle} text-gray-600 max-w-2xl mx-auto`}>
            Ready to transform your ideas into reality? Get in touch today.
          </p>
        </motion.div>

        <div className='grid lg:grid-cols-2 gap-8'>
          {/* Contact Information */}
          <motion.div
            className='space-y-6'
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Email */}
            <div className='flex items-start gap-4'>
              <div className='flex-shrink-0 bg-blue-100 p-3 rounded-xl'>
                <Mail className='w-5 h-5 text-blue-600' />
              </div>
              <div className='flex-1'>
                <div className={`${finalTypography.caption} text-gray-900 mb-1`}>
                  Email
                </div>
                <div className={`${finalTypography.body} text-gray-600`}>
                  aegresearchlens@gmail.com
                </div>
                <div className={`${finalTypography.body} text-gray-600`}>
                  aeggrouphelpdesk@gmail.com
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className='flex items-start gap-4'>
              <div className='flex-shrink-0 bg-teal-100 p-3 rounded-xl'>
                <Phone className='w-5 h-5 text-teal-600' />
              </div>
              <div className='flex-1'>
                <div className={`${finalTypography.caption} text-gray-900 mb-1`}>
                  Phone
                </div>
                <div className={`${finalTypography.body} text-gray-600`}>
                  +91 6268558700
                </div>
              </div>
            </div>

            {/* Address */}
            <div className='flex items-start gap-4'>
              <div className='flex-shrink-0 bg-purple-100 p-3 rounded-xl'>
                <MapPin className='w-5 h-5 text-purple-600' />
              </div>
              <div className='flex-1'>
                <div className={`${finalTypography.caption} text-gray-900 mb-1`}>
                  Address
                </div>
                <div className={`${finalTypography.body} text-gray-600`}>
                  329 kalpana nagar, BHEL, Bhopal, Madhya Pradesh 462022
                </div>
              </div>
            </div>

            {/* Map Section */}
            <div className='mt-8'>
              <h3 className={`${finalTypography.heading4} text-gray-900 mb-4`}>
                Our Location
              </h3>
              <div className='relative rounded-xl overflow-hidden shadow-lg border border-gray-200'>
                <iframe
                  title='AEG Consultancy Services Location Map'
                  className='w-full h-48 md:h-64'
                  src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7331.4140045990725!2d77.47558749999999!3d23.253746800000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c42033f80d115%3A0x3248bd8eb9222d16!2sAssurance%20Educational%20Group%20%3A%20MTECH%20THESIS%2C%20PHD%20GUIDANCE%2C%20PAPER%20PUBLICATION!5e0!3m2!1sen!2sin!4v1775561903792!5m2!1sen!2sin'
                  style={{ border: 0 }}
                  allowFullScreen=''
                  loading='lazy'
                  referrerPolicy='no-referrer-when-downgrade'
                ></iframe>
              </div>
              <motion.button
                className='mt-4 w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-blue-700 transition-all duration-300'
                whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  window.open(
                    'https://maps.app.goo.gl/be1aiUXio6vTMezt5',
                    '_blank'
                  )
                }
              >
                <MapPin className='w-4 h-4' />
                Open in Google Maps
              </motion.button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className='bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100'
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {isSuccess ? (
              <div className='p-6 text-center space-y-4 bg-green-50 rounded-xl border border-green-200'>
                <div className='w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto'>
                  <CheckCircle2 className='w-6 h-6' />
                </div>
                <h4 className='text-lg font-bold text-gray-900'>Message Sent Successfully!</h4>
                <p className='text-sm text-gray-600'>
                  Thank you for reaching out. Your message has been sent to our team at aegresearchlens@gmail.com and we will get back to you shortly.
                </p>
                <button
                  type='button'
                  onClick={() => setIsSuccess(false)}
                  className='inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors'
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className='space-y-5'>
                {errorMessage && (
                  <div className='p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2'>
                    <AlertCircle className='w-4 h-4 flex-shrink-0' />
                    <span>{errorMessage}</span>
                  </div>
                )}
                <div className='grid md:grid-cols-2 gap-4'>
                  <input
                    type='text'
                    name='name'
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='Your Name *'
                    className={`${finalTypography.body} w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-200`}
                  />
                  <input
                    type='email'
                    name='email'
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='Your Email *'
                    className={`${finalTypography.body} w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-200`}
                  />
                </div>
                <input
                  type='text'
                  name='subject'
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder='Subject'
                  className={`${finalTypography.body} w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-200`}
                />
                <input
                  type='tel'
                  name='phone'
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder='Your Mobile Number'
                  className={`${finalTypography.body} w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-200`}
                />
                <textarea
                  name='message'
                  required
                  rows='5'
                  value={formData.message}
                  onChange={handleChange}
                  placeholder='Your Message *'
                  className={`${finalTypography.body} w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 resize-none transition-all duration-200`}
                ></textarea>
                <motion.button
                  type='submit'
                  disabled={isSubmitting}
                  className={`w-full bg-blue-600 text-white py-4 rounded-xl ${finalTypography.button} hover:bg-blue-700 transition-all duration-300 flex items-center justify-center gap-2 ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                  whileHover={{
                    scale: isSubmitting ? 1 : 1.02,
                    boxShadow: '0 8px 25px rgba(59, 130, 246, 0.4)',
                  }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className='w-5 h-5 animate-spin' />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className='w-5 h-5' />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;