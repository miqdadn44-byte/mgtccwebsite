import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { SERVICES } from '../constants';
import Button from '../components/Button';
import { Check } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="pt-0 pb-20 bg-surface">
      {/* Header */}
      <div className="bg-secondary text-white py-24 mb-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Comprehensive solutions tailored to meet the diverse needs of Kuwait's industrial and commercial sectors.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="space-y-32">
          {SERVICES.map((service, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={service.id} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}>
                {/* Image Side */}
                <div className="w-full lg:w-1/2">
                  <div className="relative group">
                    <div className={`absolute inset-0 bg-primary/20 transform ${isEven ? 'translate-x-6 translate-y-6' : '-translate-x-6 translate-y-6'} rounded-sm transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4`}></div>
                    <div className="relative overflow-hidden rounded-sm shadow-2xl">
                       <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-4 bg-white shadow-lg rounded-full text-primary">
                      <service.icon className="w-8 h-8" />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-widest text-gray-400">Service 0{idx + 1}</span>
                  </div>
                  
                  <h2 className="text-4xl font-heading font-extrabold text-secondary mb-6">{service.title}</h2>
                  
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {service.fullDescription}
                  </p>
                  
                  <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-10">
                    <h4 className="font-bold text-secondary mb-6 text-sm uppercase tracking-wide border-b border-gray-100 pb-2">Key Capabilities</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-gray-700">
                          <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                          <span className="font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button to="/contact" variant="primary">Request Proposal</Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;