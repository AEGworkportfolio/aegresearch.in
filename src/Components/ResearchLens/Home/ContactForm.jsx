import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  User,
  Mail,
  Phone,
  Building,
  GraduationCap,
  FileText,
  Send,
  MapPin,
  Globe,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Check,
  X
} from "lucide-react";
import '../../style/legacy/ContactForm.css';

const popularServices = [
  "Thesis Writing",
  "Dissertation Guidance",
  "Research Proposal",
  "Data Analysis (SPSS/Python)",
  "Plagiarism & AI Fixing",
  "Defense & Viva Prep"
];

const degreeOptions = [
  "PhD / Doctoral Scholar",
  "M.Tech / ME",
  "MS / Master of Science",
  "MBA / Executive Research",
  "Post-Doctoral Fellow",
  "Other"
];

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    institution: "",
    degree: "PhD / Doctoral Scholar",
    purpose: "Thesis Writing",
    researchArea: "",
    file: null,
  });

  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Validation function
  const validate = (field, value) => {
    switch (field) {
      case "email":
        return /\S+@\S+\.\S+/.test(value) ? "" : "Please enter a valid email address";
      case "phone":
        return /^\+?[\d\s-]{10,}$/.test(value) ? "" : "Please enter a valid 10-digit phone number";
      case "name":
        return value.trim().length >= 2 ? "" : "Full name is required";
      case "institution":
        return value.trim().length >= 2 ? "" : "Institution/College name is required";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    const newValue = files ? files[0] : value;
    setForm((prev) => ({ ...prev, [name]: newValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    }
    if (files && files[0]) {
      setFileName(files[0].name);
    }
  };

  const handleServiceSelect = (service) => {
    setForm((prev) => ({ ...prev, purpose: service }));
  };

  const handleRemoveFile = (e) => {
    e.preventDefault();
    setForm((prev) => ({ ...prev, file: null }));
    setFileName("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate required fields
    const newErrors = {};
    ["name", "email", "phone", "institution"].forEach((field) => {
      const err = validate(field, form[field]);
      if (err) newErrors[field] = err;
    });

    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some(Boolean);

    if (!hasErrors) {
      try {
        const formData = new FormData();
        formData.append("access_key", "1957f5b0-d2fa-400e-b21c-35842cff2e51");
        formData.append("from_name", "Research Lens Doctoral Inquiry");
        formData.append("subject", `Doctoral Consultation Inquiry: ${form.name} (${form.degree})`);
        formData.append("name", form.name);
        formData.append("email", form.email);
        formData.append("phone", form.phone);
        formData.append("institution", form.institution || "N/A");
        formData.append("degree", form.degree || "N/A");
        formData.append("purpose", form.purpose || "N/A");
        formData.append("researchArea", form.researchArea || "N/A");

        if (form.file) {
          formData.append("attachment", form.file);
        }

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });

        const result = await response.json();

        if (result.success) {
          setIsSubmitted(true);
          setForm({
            name: "",
            email: "",
            phone: "",
            institution: "",
            degree: "PhD / Doctoral Scholar",
            purpose: "Thesis Writing",
            researchArea: "",
            file: null,
          });
          setFileName("");
        } else {
          alert("Submission failed: " + (result.message || "Please try again."));
        }
      } catch (err) {
        console.error("Web3Forms submission error:", err);
        alert("An error occurred while submitting your inquiry. Please check your internet connection and try again.");
      }
    }
    setIsSubmitting(false);
  };

  return (
    <section className="w-full py-16 sm:py-24 bg-gradient-to-b from-slate-50 via-brand-peach/20 to-slate-50 relative overflow-hidden">
      {/* Decorative Brand Ambient Glows with gentle breathing */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl"
        />
        <div className="absolute top-1/2 right-10 w-96 h-96 bg-brand-blue/15 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-brand-crimson/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-peach border border-brand-orange/40 text-brand-orange text-xs sm:text-sm font-bold tracking-wide uppercase shadow-xs mb-4"
          >
            <Sparkles className="w-4 h-4 text-brand-orange animate-pulse" />
            <span>Doctoral Consultation &amp; Inquiry Desk</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-slate tracking-tight leading-tight mb-4 font-serif"
            style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
          >
            Start Your Research Journey With Experts
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base text-brand-slate/85 leading-relaxed max-w-2xl mx-auto font-medium"
          >
            Connect directly with our senior thesis advisors, statistical modelers, and doctoral mentors. Receive a comprehensive feasibility evaluation within 2 hours.
          </motion.p>
        </div>

        {/* Main 2-Column Responsive Card Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Advisory Desk & Guarantees (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* Direct Connect Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-orange via-brand-crimson to-brand-blue" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-peach text-brand-orange flex items-center justify-center font-bold shadow-xs">
                  <PhoneCall className="w-6 h-6 text-brand-orange" />
                </div>
                <div>
                  <h3 
                    className="text-xl font-bold text-brand-slate font-serif"
                    style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                  >
                    Direct Scholar Helpline
                  </h3>
                  <span className="text-xs text-brand-slate/75 font-semibold">
                    Assurance Education Group Desk
                  </span>
                </div>
              </div>

              {/* Contact Info Items */}
              <div className="space-y-4">
                {/* Location */}
                <div className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-brand-orange/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-brand-orange" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">
                      Center Headquarters
                    </h4>
                    <p className="text-sm font-semibold text-brand-slate leading-snug mt-0.5">
                      329 Kalpana Nagar, Near BHEL,<br />
                      Bhopal, Madhya Pradesh - 462022
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-brand-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">
                      Call / WhatsApp
                    </h4>
                    <a
                      href="tel:+916268558700"
                      className="text-sm font-bold text-brand-slate hover:text-brand-orange transition-colors block mt-0.5"
                    >
                      +91 6268558700
                    </a>
                    <span className="text-[11px] font-medium text-slate-500">
                      Mon – Sat: 10:00 AM – 7:00 PM IST
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 border border-brand-crimson/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-5 h-5 text-brand-crimson" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">
                      Official Inquiries
                    </h4>
                    <a
                      href="mailto:aeggrouphelpdesk@gmail.com"
                      className="text-xs sm:text-sm font-semibold text-brand-slate hover:text-brand-orange transition-colors block mt-0.5 break-all"
                    >
                      aeggrouphelpdesk@gmail.com
                    </a>
                    <a
                      href="mailto:aegresearchlens@gmail.com"
                      className="text-xs sm:text-sm font-semibold text-brand-slate hover:text-brand-orange transition-colors block break-all"
                    >
                      aegresearchlens@gmail.com
                    </a>
                  </div>
                </div>

                {/* Web Domain */}
                <div className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Globe className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">
                      Web Portal
                    </h4>
                    <a
                      href="https://www.aegresearch.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-brand-blue hover:text-brand-orange transition-colors block mt-0.5"
                    >
                      www.aegresearch.in
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quality & Trust Badges Card */}
            <div className="bg-gradient-to-br from-white via-slate-50 to-orange-50/30 rounded-3xl p-6 sm:p-7 border border-brand-orange/25 shadow-lg">
              <h4 
                className="text-base font-bold text-brand-slate font-serif mb-4 flex items-center gap-2"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                <ShieldCheck className="w-5 h-5 text-brand-orange" />
                Guaranteed Scholar Safeguards
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-semibold text-brand-slate leading-snug">
                    100% Strict NDA &amp; Privacy Protocol
                  </span>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-semibold text-brand-slate leading-snug">
                    Verified Turnitin Similarity &lt; 10%
                  </span>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-semibold text-brand-slate leading-snug">
                    Doctoral Mentors &amp; Methodologists
                  </span>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-semibold text-brand-slate leading-snug">
                    Unlimited Format &amp; Viva Corrections
                  </span>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Premium Form Card (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-orange via-brand-crimson to-brand-blue" />

              {/* Form Title */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
                <div>
                  <h3 
                    className="text-2xl sm:text-3xl font-bold text-brand-slate font-serif"
                    style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                  >
                    Request Consultation
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                    Fill out your research details. All submissions remain strictly confidential.
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-brand-peach text-brand-orange hidden sm:flex items-center justify-center flex-shrink-0 shadow-xs">
                  <Send className="w-5 h-5 text-brand-orange" />
                </div>
              </div>

              {/* Submission State with AnimatePresence */}
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="py-12 text-center space-y-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto shadow-sm">
                      <Check className="w-8 h-8 stroke-[3]" />
                    </div>
                    <div>
                      <h4 
                        className="text-2xl font-bold text-brand-slate font-serif mb-2"
                        style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                      >
                        Inquiry Received Successfully!
                      </h4>
                      <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Thank you for contacting Research Lens. Our doctoral coordinator has received your research proposal details and will reach out to you within <strong>2 hours</strong>.
                      </p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 max-w-sm mx-auto text-xs text-brand-slate font-semibold">
                      Inquiry Reference: <span className="text-brand-orange font-bold">RL-2026-CONF-{Math.floor(1000 + Math.random() * 9000)}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-brand-slate hover:bg-brand-orange transition-all duration-200 shadow-md cursor-pointer"
                    >
                      <span>Submit Another Inquiry</span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    
                    {/* Service Purpose Quick Selector Pills */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-brand-slate/80 mb-2.5">
                        Select Required Academic Support
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {popularServices.map((service) => {
                          const isSelected = form.purpose === service;
                          return (
                            <button
                              type="button"
                              key={service}
                              onClick={() => handleServiceSelect(service)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                                isSelected
                                  ? "bg-brand-orange text-white border-brand-orange shadow-xs scale-102"
                                  : "bg-slate-50 text-brand-slate border-slate-200 hover:border-brand-orange/40 hover:bg-brand-peach/40"
                              }`}
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2-Column Inputs Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label className="flex items-center text-xs font-bold text-brand-slate">
                          <User className="w-3.5 h-3.5 mr-1.5 text-brand-orange" />
                          Full Name <span className="text-brand-crimson ml-1">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="e.g. Dr. / Er. Rahul Sharma"
                          className={`w-full px-4 py-3 text-sm rounded-xl border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-brand-orange/40 bg-slate-50/50 ${
                            errors.name
                              ? "border-red-400 bg-red-50/40"
                              : "border-slate-200 hover:border-brand-orange/50 focus:border-brand-orange focus:bg-white"
                          }`}
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs font-semibold">{errors.name}</p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div className="space-y-1.5">
                        <label className="flex items-center text-xs font-bold text-brand-slate">
                          <Mail className="w-3.5 h-3.5 mr-1.5 text-brand-orange" />
                          Email Address <span className="text-brand-crimson ml-1">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="scholar@university.edu"
                          className={`w-full px-4 py-3 text-sm rounded-xl border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-brand-orange/40 bg-slate-50/50 ${
                            errors.email
                              ? "border-red-400 bg-red-50/40"
                              : "border-slate-200 hover:border-brand-orange/50 focus:border-brand-orange focus:bg-white"
                          }`}
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs font-semibold">{errors.email}</p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div className="space-y-1.5">
                        <label className="flex items-center text-xs font-bold text-brand-slate">
                          <Phone className="w-3.5 h-3.5 mr-1.5 text-brand-orange" />
                          Phone / WhatsApp <span className="text-brand-crimson ml-1">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className={`w-full px-4 py-3 text-sm rounded-xl border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-brand-orange/40 bg-slate-50/50 ${
                            errors.phone
                              ? "border-red-400 bg-red-50/40"
                              : "border-slate-200 hover:border-brand-orange/50 focus:border-brand-orange focus:bg-white"
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs font-semibold">{errors.phone}</p>
                        )}
                      </div>

                      {/* Institution / University */}
                      <div className="space-y-1.5">
                        <label className="flex items-center text-xs font-bold text-brand-slate">
                          <Building className="w-3.5 h-3.5 mr-1.5 text-brand-orange" />
                          Institution / University <span className="text-brand-crimson ml-1">*</span>
                        </label>
                        <input
                          type="text"
                          name="institution"
                          value={form.institution}
                          onChange={handleChange}
                          placeholder="e.g. IIT, NIT, RGPV, MANIT"
                          className={`w-full px-4 py-3 text-sm rounded-xl border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-brand-orange/40 bg-slate-50/50 ${
                            errors.institution
                              ? "border-red-400 bg-red-50/40"
                              : "border-slate-200 hover:border-brand-orange/50 focus:border-brand-orange focus:bg-white"
                          }`}
                        />
                        {errors.institution && (
                          <p className="text-red-500 text-xs font-semibold">{errors.institution}</p>
                        )}
                      </div>
                    </div>

                    {/* Degree Program Dropdown */}
                    <div className="space-y-1.5">
                      <label className="flex items-center text-xs font-bold text-brand-slate">
                        <GraduationCap className="w-3.5 h-3.5 mr-1.5 text-brand-orange" />
                        Current Academic Degree Level
                      </label>
                      <select
                        name="degree"
                        value={form.degree}
                        onChange={handleChange}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 hover:border-brand-orange/50 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/40 bg-slate-50/50 focus:bg-white transition-all font-medium text-brand-slate"
                      >
                        {degreeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Research Area / Topic */}
                    <div className="space-y-1.5">
                      <label className="flex items-center text-xs font-bold text-brand-slate">
                        <FileText className="w-3.5 h-3.5 mr-1.5 text-brand-orange" />
                        Research Area, Topic &amp; Specific Requirements
                      </label>
                      <textarea
                        name="researchArea"
                        rows={3}
                        value={form.researchArea}
                        onChange={handleChange}
                        placeholder="Describe your research title, target software (MATLAB, Python, SPSS, ANSYS), target journal index (SCI, Scopus), or specific thesis chapter needs..."
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 hover:border-brand-orange/50 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/40 bg-slate-50/50 focus:bg-white transition-all font-normal text-brand-slate resize-none"
                      />
                    </div>

                    {/* High-End File Upload Zone */}
                    <div className="space-y-1.5">
                      <label className="flex items-center justify-between text-xs font-bold text-brand-slate">
                        <span className="flex items-center">
                          <Upload className="w-3.5 h-3.5 mr-1.5 text-brand-orange" />
                          Attach Proposal, Synopsis or Guidelines (Optional)
                        </span>
                        <span className="text-[11px] text-slate-400 font-normal">
                          PDF, DOC, DOCX up to 50MB
                        </span>
                      </label>

                      <div className="relative">
                        <input
                          type="file"
                          name="file"
                          id="scholar-file-upload"
                          onChange={handleChange}
                          className="hidden"
                          accept=".pdf,.doc,.docx,.zip,.rar"
                        />

                        {fileName ? (
                          <div className="flex items-center justify-between px-4 py-3.5 rounded-xl border border-brand-orange/40 bg-brand-peach/40 transition-all">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <CheckCircle2 className="w-5 h-5 text-brand-orange flex-shrink-0" />
                              <div className="truncate">
                                <span className="text-xs font-bold text-brand-slate truncate block">
                                  {fileName}
                                </span>
                                <span className="text-[11px] text-brand-slate/70">
                                  Ready for review by advisor
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={handleRemoveFile}
                              className="p-1.5 rounded-lg hover:bg-white text-slate-500 hover:text-brand-crimson transition-colors cursor-pointer"
                              title="Remove file"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <label
                            htmlFor="scholar-file-upload"
                            className="w-full px-4 py-5 border-2 border-dashed border-slate-300 hover:border-brand-orange rounded-2xl cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-1.5 bg-slate-50/50 hover:bg-orange-50/30 group"
                          >
                            <Upload className="w-6 h-6 text-slate-400 group-hover:text-brand-orange transition-colors" />
                            <span className="text-xs sm:text-sm font-semibold text-brand-slate">
                              Click to select files or drag &amp; drop
                            </span>
                            <span className="text-[11px] text-slate-400">
                              Synopses, guidelines, drafts, or datasets
                            </span>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Submission CTA Button */}
                    <div className="pt-2">
                      <motion.button
                        whileHover={isSubmitting ? {} : { scale: 1.02 }}
                        whileTap={isSubmitting ? {} : { scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-4 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 transform shadow-lg hover:shadow-2xl flex items-center justify-center gap-2 text-white ${
                          isSubmitting
                            ? "bg-slate-400 cursor-not-allowed"
                            : "bg-gradient-to-r from-brand-orange via-brand-crimson to-brand-orange shadow-brand-orange/30 cursor-pointer"
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Connecting With Doctoral Desk...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Research Inquiry</span>
                            <Send className="w-4 h-4 text-white" />
                          </>
                        )}
                      </motion.button>
                      <p className="text-[11px] text-center text-slate-400 mt-3 font-medium">
                        🔒 Guaranteed 100% confidential. No spam, commitments, or automated robo-calls.
                      </p>
                    </div>

                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
