'use client'

import React, { useState } from 'react';
import { Home, Mail, Phone, User, Calendar, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';

const QuoteForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    propertySize: '',
    frequency: '',
    date: '',
    time: '',
    address: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation for select fields
    if (!formData.service || !formData.propertySize || !formData.frequency) {
      toast.error('Please select all required options.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Your quote request has been sent successfully! We will contact you shortly.');
    setIsSubmitting(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      propertySize: '',
      frequency: '',
      date: '',
      time: '',
      address: '',
      message: ''
    });
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-[#36b864] p-6 text-white text-center">
        <h3 className="text-2xl font-bold">Request a Free Quote</h3>
        <p className="opacity-90 mt-1">Fill out the form below and we'll get back to you within 24 hours.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <User size={16} className="text-[#36b864]" /> Full Name
            </label>
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. John Smith"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all placeholder:text-gray-400 text-[#111d15] font-medium"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Mail size={16} className="text-[#36b864]" /> Email Address
            </label>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all placeholder:text-gray-400 text-[#111d15] font-medium"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Phone size={16} className="text-[#36b864]" /> Phone Number
            </label>
            <input
              required
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all placeholder:text-gray-400 text-[#111d15] font-medium"
            />
          </div>

          {/* Service Type */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Home size={16} className="text-[#36b864]" /> Service Type
            </label>
            <select
              required
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all bg-white font-medium ${!formData.service ? 'text-gray-400' : 'text-[#111d15]'}`}
            >
              <option value="" disabled>Select a service</option>
              <option value="Standard Cleaning">Standard Cleaning</option>
              <option value="Deep Cleaning">Deep Cleaning</option>
              <option value="Move In/Out Cleaning">Move In/Out Cleaning</option>
              <option value="Post-Construction">Post-Construction</option>
              <option value="Office Cleaning">Office Cleaning</option>
              <option value="Carpet Cleaning">Carpet Cleaning</option>
            </select>
          </div>

          {/* Property Size */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <MapPin size={16} className="text-[#36b864]" /> Property Size
            </label>
            <select
              required
              name="propertySize"
              value={formData.propertySize}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all bg-white font-medium ${!formData.propertySize ? 'text-gray-400' : 'text-[#111d15]'}`}
            >
              <option value="" disabled>Select property size</option>
              <option value="Studio/1 Bedroom">Studio/1 Bedroom</option>
              <option value="Medium (2-3 Bedrooms)">Medium (2-3 Bedrooms)</option>
              <option value="Large (4-5 Bedrooms)">Large (4-5 Bedrooms)</option>
              <option value="Estate (6+ Bedrooms)">Estate (6+ Bedrooms)</option>
              <option value="Commercial Space">Commercial Space</option>
            </select>
          </div>

          {/* Frequency */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Calendar size={16} className="text-[#36b864]" /> Frequency
            </label>
            <select
              required
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all bg-white font-medium ${!formData.frequency ? 'text-gray-400' : 'text-[#111d15]'}`}
            >
              <option value="" disabled>Select frequency</option>
              <option value="One-time">One-time</option>
              <option value="Weekly">Weekly</option>
              <option value="Bi-weekly">Bi-weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Calendar size={16} className="text-[#36b864]" /> Preferred Date
            </label>
            <input
              required
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all font-medium ${!formData.date ? 'text-gray-400' : 'text-[#111d15]'}`}
            />
          </div>

          {/* Time */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Clock size={16} className="text-[#36b864]" /> Preferred Time
            </label>
            <input
              required
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all font-medium ${!formData.time ? 'text-gray-400' : 'text-[#111d15]'}`}
            />
          </div>
        </div>

        {/* Address */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <MapPin size={16} className="text-[#36b864]" /> Service Address
          </label>
          <input
            required
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Street address, City, Apartment # (optional)"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all placeholder:text-gray-400 text-[#111d15] font-medium"
          />
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            Other Requirements
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            placeholder="Please share any specific details (e.g. pets, areas that need extra attention, or gate codes)..."
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#36b864] focus:ring-2 focus:ring-[#36b864]/20 outline-none transition-all resize-none placeholder:text-gray-400 text-[#111d15] font-medium"
          ></textarea>
        </div>

        <button
          disabled={isSubmitting}
          type="submit"
          className={`w-full py-4 rounded-lg text-white font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] ${
            isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#36b864] hover:bg-[#2da356]'
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Processing...
            </span>
          ) : 'Get My Free Estimate'}
        </button>

        <p className="text-xs text-center text-gray-500 mt-4">
          By submitting this form, you agree to our Terms of Service and Privacy Policy.
          We respect your privacy and will never share your information.
        </p>
      </form>
    </div>
  );
};

export default QuoteForm;
