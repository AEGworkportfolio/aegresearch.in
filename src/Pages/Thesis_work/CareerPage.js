import React, { useState } from "react";
import SEO from "../../Components/common/SEO";

const CareerPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    message: "",
    resume: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      resume: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const data = new FormData();
      data.append("access_key", "1957f5b0-d2fa-400e-b21c-35842cff2e51");
      data.append("from_name", "AEG Group Careers Application");
      data.append("subject", `New Job Application: ${formData.name} - ${formData.position || "General"}`);
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("position", formData.position || "N/A");
      data.append("message", formData.message || "N/A");

      if (formData.resume) {
        data.append("attachment", formData.resume);
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (result.success) {
        alert("Thank you for your application! Your details have been submitted to aegresearchlens@gmail.com.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          position: "",
          message: "",
          resume: null,
        });
      } else {
        alert("Submission failed: " + (result.message || "Please try again."));
      }
    } catch (error) {
      console.error("Career submission error:", error);
      alert("Network error. Failed to submit application. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 font-sans">
      <SEO 
        title="Careers & Job Openings"
        description="Join our team at AEG Group. Explore job openings, career growth opportunities, and submit your resume or CV directly online."
        keywords={["careers at aeg", "job opportunities", "academic jobs", "engineering roles", "hiring research assistance"]}
        canonicalPath="/thesis-career-page"
      />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Build Your Career with{" "}
            <span className="text-yellow-400">AEG</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-blue-100">
            We don’t just offer jobs, we create growth journeys. Be part of a
            culture that celebrates innovation, diversity, and impact.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">
            Why Choose AEG Group?
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Innovative Environment",
                desc: "Be part of a forward-thinking company that values creativity.",
                icon: "💡",
              },
              {
                title: "Career Growth",
                desc: "We invest in your future with learning & development.",
                icon: "📈",
              },
              {
                title: "Inclusive Culture",
                desc: "Work in a diverse environment where every voice matters.",
                icon: "🌍",
              },
              {
                title: "Impactful Work",
                desc: "Contribute to projects that change industries.",
                icon: "🚀",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition duration-300 text-center"
              >
                <div className="text-5xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-4">
              Apply Now
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Send your CV through the form or email us at{" "}
              <a
                href="mailto:aeggrouphelpdesk@gmail.com"
                className="text-blue-600 font-semibold"
              >
                aeggrouphelpdesk@gmail.com
              </a>
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Position of Interest
                  </label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cover Letter
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Upload Resume
                </label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300 ${
                    isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-600">Or WhatsApp us at</p>
              <a
                href="https://wa.me/916268558700"
                className="inline-flex items-center mt-3 px-5 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                <span className="mr-2">💬</span> 6268558700
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-blue-900 text-white text-center">
        <p>© {new Date().getFullYear()} AEG Group. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default CareerPage;
