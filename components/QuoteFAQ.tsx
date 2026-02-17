'use client'

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqData = [
  {
    question: "How do you calculate the cleaning quote?",
    answer: "Our quotes are based on the type of service, the size of your property (number of bedrooms/bathrooms or square footage), and the frequency of cleaning. Deep cleanings and move-in/out cleanings take more time and are priced accordingly."
  },
  {
    question: "Are your cleaning professionals insured?",
    answer: "Yes, all our cleaning professionals are fully insured and bonded. We perform rigorous background checks on every team member to ensure your safety and peace of mind."
  },
  {
    question: "Do I need to be home during the cleaning?",
    answer: "It is entirely up to you. Many of our clients provide us with a key or entry code. If you won't be home, please let us know the entry instructions in the 'Other Requirements' section of the quote form."
  },
  {
    question: "What if I'm not satisfied with the service?",
    answer: "We offer a 100% Satisfaction Guarantee. If you're not happy with any area of your cleaning, contact us within 24 hours and we'll return to re-clean it at no additional cost."
  },
  {
    question: "How soon can I schedule my cleaning?",
    answer: "We typically require at least 48 hours notice for new bookings, but we often have last-minute openings. The sooner you fill out the quote form, the faster we can secure your preferred time slot."
  }
];

const QuoteFAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full">
      <div className="space-y-4">
        {faqData.map((item, index) => (
          <div 
            key={index} 
            className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md hover:border-[#36b864]/30 transition-all duration-300 group"
          >
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-gray-50/80"
            >
              <h4 className="text-lg font-semibold text-[#111d15]">{item.question}</h4>
              <div className={`p-1.5 rounded-full transition-all ${activeIndex === index ? 'bg-[#36b864] text-white' : 'bg-gray-100 text-gray-500'}`}>
                {activeIndex === index ? <Minus size={18} /> : <Plus size={18} />}
              </div>
            </button>
            <div 
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-5 pt-0 text-gray-600 leading-relaxed border-t border-gray-50">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuoteFAQ;
