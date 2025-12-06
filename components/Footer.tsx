import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white pt-20 pb-8 border-t border-secondary-light">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center space-x-3 mb-6 group">
               <div className="bg-white text-secondary w-10 h-10 flex items-center justify-center rounded font-bold text-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                M
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-heading font-bold">MGTCC</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-400">Trading & Contracting</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-7 mb-8 pr-4 border-l-2 border-primary pl-4">
              Building the future of Kuwait since {COMPANY_INFO.established}. We deliver excellence in every brick, wire, and service we provide.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 group">
                  <Icon className="w-5 h-5 text-gray-400 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-200">Company</h3>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Projects', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center group">
                    <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300"><ArrowRight className="w-3 h-3 mr-1" /></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-200">Our Expertise</h3>
            <ul className="space-y-4">
              {SERVICES.map(service => (
                <li key={service.id}>
                  <Link to="/services" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center group">
                     <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300"><ArrowRight className="w-3 h-3 mr-1" /></span>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-200">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start group">
                <MapPin className="w-5 h-5 mr-4 text-primary flex-shrink-0 mt-0.5 group-hover:text-white transition-colors" />
                <span className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors">{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-start group">
                <Phone className="w-5 h-5 mr-4 text-primary flex-shrink-0 mt-0.5 group-hover:text-white transition-colors" />
                <div className="flex flex-col space-y-1">
                  {COMPANY_INFO.phones.map(phone => (
                    <span key={phone} className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors">{phone}</span>
                  ))}
                </div>
              </li>
              <li className="flex items-center group">
                <Mail className="w-5 h-5 mr-4 text-primary flex-shrink-0 group-hover:text-white transition-colors" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm text-gray-400 hover:text-white transition-colors">{COMPANY_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {currentYear} {COMPANY_INFO.name}. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/contact" className="hover:text-gray-300">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-gray-300">Terms of Service</Link>
            <Link to="/contact" className="hover:text-gray-300">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;