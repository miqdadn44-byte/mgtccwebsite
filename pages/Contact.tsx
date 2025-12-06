import React from 'react';
import ContactForm from '../components/ContactForm';
import { COMPANY_INFO } from '../constants';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-0 pb-24 bg-surface">
      <div className="bg-primary text-white py-24 mb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl transform -translate-x-1/3 translate-y-1/3"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-xl mx-auto font-light">
            Have a project in mind or need manpower support? Reach out to our team today.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-32 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1 mt-10 lg:mt-0">
            <div className="bg-secondary text-white p-10 rounded-2xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Mail className="w-32 h-32" />
              </div>
              <h3 className="text-3xl font-heading font-bold mb-8 relative z-10">Get In Touch</h3>
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-start group">
                  <div className="bg-white/10 p-3 rounded-lg mr-5 group-hover:bg-primary transition-colors">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-200 mb-1 text-sm uppercase tracking-wide">Our Office</h4>
                    <p className="text-gray-400 leading-relaxed">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-white/10 p-3 rounded-lg mr-5 group-hover:bg-primary transition-colors">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-200 mb-1 text-sm uppercase tracking-wide">Phone Numbers</h4>
                    {COMPANY_INFO.phones.map(phone => (
                      <p key={phone} className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center">
                        {phone} <ArrowRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-white/10 p-3 rounded-lg mr-5 group-hover:bg-primary transition-colors">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-200 mb-1 text-sm uppercase tracking-wide">Email Us</h4>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-gray-400 hover:text-white transition-colors text-lg">{COMPANY_INFO.email}</a>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-white/10 p-3 rounded-lg mr-5 group-hover:bg-primary transition-colors">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-200 mb-1 text-sm uppercase tracking-wide">Working Hours</h4>
                    <p className="text-gray-400">Sat - Thu: 8:00 AM - 5:00 PM</p>
                    <p className="text-gray-400">Friday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder - Styled */}
            <div className="bg-white p-2 rounded-2xl shadow-card h-80 overflow-hidden relative">
               <img 
                 src="https://picsum.photos/800/600?grayscale" 
                 alt="Map Location" 
                 className="w-full h-full object-cover rounded-xl"
               />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="bg-secondary text-white px-6 py-3 rounded-lg shadow-2xl flex items-center animate-bounce">
                   <MapPin className="text-primary mr-3 fill-current" />
                   <span className="font-bold">Mirqab, Kuwait</span>
                 </div>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;