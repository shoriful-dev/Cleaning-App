import React from 'react';
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import QuoteFAQ from "@/components/QuoteFAQ";
import { CheckCircle2, ShieldCheck, Clock, Sparkles } from "lucide-react";

export const metadata = {
  title: 'Get a Quote | Professional Cleaning Services',
  description: 'Get a free, no-obligation cleaning quote for your home or office. specialized, efficient, and thorough cleaning services.',
};

const QuotePage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative h-[400px] w-full flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 hover:scale-105"
            style={{ backgroundImage: "url('/images/quote-hero-bg.png')" }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          
          <div className="relative z-10 max-w-292.5 w-full mx-auto px-4 text-center">
            <span className="inline-block px-4 py-1.5 bg-[#36b864] text-white text-xs font-bold uppercase tracking-wider rounded-full mb-4">
              Free Estimate
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Ready for a <span className="text-[#36b864]">Cleaner</span> Home?
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Fill out the form below to receive a customized quote for your specific cleaning needs. 
              No hidden fees, just sparkling results.
            </p>
          </div>
        </section>

        {/* FORM & INFO SECTION */}
        <section className="max-w-292.5 w-full mx-auto px-4 -mt-20 relative z-20 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form Column */}
            <div className="lg:col-span-2">
              <QuoteForm />
            </div>

            {/* Side Info Column */}
            <div className="space-y-8">
              {/* Why Choose Us Card */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-[#111d15] mb-6 border-b border-gray-100 pb-4">Our Promise</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#36b864]">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111d15] mb-1">Fully Insured</h4>
                      <p className="text-sm text-gray-500">Your property is protected with our comprehensive insurance coverage.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111d15] mb-1">Punctual Service</h4>
                      <p className="text-sm text-gray-500">We respect your time and always arrive within the scheduled window.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-500">
                      <Sparkles size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111d15] mb-1">Eco-Friendly</h4>
                      <p className="text-sm text-gray-500">We use high-quality, sustainable cleaning products that are safe for pets.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trusted Brands / Stats */}
              <div className="bg-[#111d15] p-8 rounded-2xl shadow-xl text-white">
                <div className="space-y-8">
                  <div>
                    <div className="text-4xl font-bold text-[#36b864] mb-1">2,500+</div>
                    <div className="text-sm text-gray-400">Happy Customers Served</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-[#36b864] mb-1">98%</div>
                    <div className="text-sm text-gray-400">Customer Satisfaction Rate</div>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-sm italic text-gray-300">"The best cleaning service I've ever used. Quick, thorough, and incredibly professional!"</p>
                    <div className="mt-2 text-xs font-semibold text-[#36b864]">— Sarah M., Downtown Resident</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="bg-white py-20">
          <div className="max-w-292.5 w-full mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-[#111d15] mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-600">Got questions about our pricing or services? We've got answers.</p>
            </div>
            <div className="max-w-3xl mx-auto">
              <QuoteFAQ />
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-20 bg-[#36b864]">
          <div className="max-w-292.5 w-full mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Need immediate assistance?</h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Call us directly to speak with one of our cleaning specialists for an instant consultation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="tel:+15555555555" 
                className="w-full sm:w-auto px-10 py-5 bg-white text-[#36b864] rounded-full font-bold text-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all text-center"
              >
                +1 (555) 555-5555
              </a>
              <span className="text-white/60 font-medium">Available Mon-Fri, 8am - 6pm</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default QuotePage;
