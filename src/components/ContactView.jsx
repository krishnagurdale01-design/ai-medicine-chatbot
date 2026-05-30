import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, AlertTriangle, CheckCircle, Info } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'product',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const { name, email, message } = formData;
    if (!name || !email || !message) {
      setError('Please complete all fields.');
      return;
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please provide a valid email address.');
      return;
    }

    // Mock successful submission
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: 'product',
      message: ''
    });

    // Remove success message after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Medical Support Hotline",
      details: "+1 (800) 555-0199",
      sub: "Available Mon-Fri, 9am - 6pm EST"
    },
    {
      icon: Mail,
      title: "Email Support Desk",
      details: "support@medicacorp.com",
      sub: "Average response time: 24 hours"
    },
    {
      icon: MapPin,
      title: "Global Headquarters",
      details: "450 Innovation Blvd, Suite 200",
      sub: "Cambridge, MA 02142, USA"
    }
  ];

  return (
    <div className="space-y-8 py-6 max-w-5xl">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Contact Inquiry Desk</h2>
        <p className="text-xs text-slate-500 mt-1">Get in touch with our product support, safety department, or media team</p>
      </div>

      {/* Urgent Medical Warning Banner */}
      <div className="bg-red-50 border border-red-150 rounded-2xl p-5 flex items-start space-x-3.5 shadow-sm">
        <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-extrabold text-red-800 uppercase tracking-wider">Emergency Safety Warning</h4>
          <p className="text-xs text-red-700 leading-relaxed font-semibold">
            This contact channel is NOT monitored for emergency clinical triage or medical emergencies. If you are experiencing acute medical symptoms, sudden pain, or adverse allergic shocks, please contact emergency services (911/112) or go to the nearest hospital immediately.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        
        {/* Contact Info Panel */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-6">
            <h3 className="font-extrabold text-base text-slate-800 border-b border-slate-100 pb-3">Official Communication Channels</h3>
            
            <div className="space-y-6">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-medical-50 border border-medical-100 text-medical-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">{method.title}</h4>
                      <p className="text-sm font-extrabold text-slate-800 mt-1">{method.details}</p>
                      <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{method.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-r from-medical-600 to-medical-700 text-white rounded-2xl p-6 shadow-sm space-y-2">
            <h4 className="font-bold text-sm">Pharmacovigilance Reporting</h4>
            <p className="text-[11px] text-medical-100/90 leading-relaxed font-medium">
              If you wish to report a specific side effect or negative reaction related to any Medica Corp product, please select "Side Effect Reporting" in the form dropdown to route your query directly to our clinical auditing panel.
            </p>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="md:col-span-3">
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
            <h3 className="font-extrabold text-base text-slate-800 mb-6 border-b border-slate-100 pb-3">Submit Inquiry</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center space-x-2 rounded-xl bg-emerald-50 border border-emerald-100 p-4 text-xs font-bold text-emerald-600 shadow-sm"
                  >
                    <CheckCircle className="h-4.5 w-4.5 shrink-0" />
                    <span>Inquiry submitted successfully! A representative will contact you shortly.</span>
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center space-x-2 rounded-xl bg-red-50 border border-red-100 p-4 text-xs text-red-600"
                  >
                    <Info className="h-4.5 w-4.5 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter name"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs md:text-sm outline-none focus:border-medical-500 focus:ring-2 focus:ring-medical-500/10 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs md:text-sm outline-none focus:border-medical-500 focus:ring-2 focus:ring-medical-500/10 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Subject of Inquiry</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs md:text-sm outline-none focus:border-medical-500 focus:ring-2 focus:ring-medical-500/10 transition-all bg-white"
                >
                  <option value="product">Product Information & Composition</option>
                  <option value="availability">Availability & Distribution</option>
                  <option value="pharmacovigilance">Side Effect & Adverse Reaction Reporting</option>
                  <option value="media">Corporate & Media Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Message / Query Description</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe your question or report..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs md:text-sm outline-none focus:border-medical-500 focus:ring-2 focus:ring-medical-500/10 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-medical-600 to-medical-700 py-3 text-xs md:text-sm font-bold text-white hover:from-medical-700 hover:to-medical-800 shadow-md shadow-medical-500/10 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
              >
                <Send className="h-4 w-4" />
                <span>Submit Secure Inquiry</span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
