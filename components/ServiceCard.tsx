import React from 'react';
import { Service } from '../types';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const Icon = service.icon;

  return (
    <div className="bg-white rounded-lg shadow-card hover:shadow-premium transition-all duration-500 group flex flex-col h-full overflow-hidden border border-gray-100 relative top-0 hover:-top-2">
      <div className="h-1 bg-gradient-to-r from-primary to-primary-light transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
      
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-secondary/20 group-hover:bg-primary/20 transition-colors duration-500 z-10" />
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded shadow-lg z-20">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-xl font-heading font-bold text-secondary mb-4 group-hover:text-primary transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-600 mb-6 text-sm leading-relaxed flex-grow">
          {service.description}
        </p>
        
        <Link 
          to="/services" 
          className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-dark mt-auto group/link"
        >
          Explore Service 
          <ArrowRight className="w-4 h-4 ml-2 transform group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;