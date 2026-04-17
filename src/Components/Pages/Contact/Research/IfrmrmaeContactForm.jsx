import React, { useState } from 'react';

const IfrmrmaeContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Form submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // CRM API endpoint - आपका actual CRM URL यहाँ डालें
      const crmUrl = 'https://your-crm.com/api/leadshttps://crm.aegservices.in/admin/authentication';
      
      // Hidden form create करें iframe के लिए
      const hiddenForm = document.createElement('form');
      hiddenForm.target = 'crmSubmit';
      hiddenForm.method = 'POST';
      hiddenForm.action = crmUrl;
      hiddenForm.style.display = 'none';

      // Form fields add करें
      Object.keys(formData).forEach(key => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = formData[key];
        hiddenForm.appendChild(input);
      });

      // Form को DOM में add करें और submit करें
      document.body.appendChild(hiddenForm);
      hiddenForm.submit();
      
      // Form को remove करें
      setTimeout(() => {
        document.body.removeChild(hiddenForm);
      }, 1000);

      // Success message show करें
      setSubmitMessage('Data sent to CRM successfully!');
      
      // Form reset करें
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitMessage('Error sending data. Please try again.');
    } finally {
      setIsSubmitting(false);
      
      // Message को 3 seconds बाद hide करें
      setTimeout(() => {
        setSubmitMessage('');
      }, 3000);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Contact Us</h2>
      
      {/* Success/Error Message */}
      {submitMessage && (
        <div className={`mb-4 p-3 rounded ${
          submitMessage.includes('successfully') 
            ? 'bg-green-100 text-green-700' 
            : 'bg-red-100 text-red-700'
        }`}>
          {submitMessage}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows="4"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`w-full py-3 px-4 rounded-md font-semibold ${
            isSubmitting 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700'
          } text-white transition duration-200`}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </div>

      {/* Hidden iframe for CRM submission */}
      <iframe 
        name="crmSubmit" 
        style={{ display: 'none' }}
        title="CRM Submit Frame"
      />
    </div>
  );
};

export default IfrmrmaeContactForm;