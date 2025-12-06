import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../constants';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  const desktopLinkClass = (path: string) => `
    text-sm font-semibold tracking-wide uppercase transition-colors duration-300 relative group
    ${location.pathname === path ? 'text-primary' : 'text-gray-600 hover:text-primary'}
  `;

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-secondary text-gray-300 text-xs py-2.5 hidden md:block border-b border-gray-800">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <p className="opacity-80 tracking-wide font-medium">{COMPANY_INFO.tagline}</p>
          <div className="flex space-x-8">
            <a href={`tel:${COMPANY_INFO.phones[0]}`} className="flex items-center hover:text-white transition-colors">
              <Phone className="w-3 h-3 mr-2 text-primary" /> 
              <span className="font-semibold">{COMPANY_INFO.phones[0]}</span>
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center hover:text-white transition-colors">
              <Mail className="w-3 h-3 mr-2 text-primary" /> 
              <span className="font-semibold">{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav 
        className={`sticky top-0 w-full z-50 transition-all duration-300 ${
          scrolled || isOpen ? 'glass-nav py-3 shadow-sm' : 'bg-white py-5 border-b border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-gradient-to-br from-primary to-primary-dark text-white w-12 h-12 flex items-center justify-center rounded font-bold text-2xl shadow-lg group-hover:shadow-primary/40 transition-all duration-300">
              M
            </div>
            <div className="flex flex-col">
              <span className="text-secondary font-heading font-extrabold text-xl leading-none tracking-tight group-hover:text-primary transition-colors">MGTCC</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-1">General Trading</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={desktopLinkClass(link.path)}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`}></span>
              </Link>
            ))}
            <Link to="/contact">
              <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded text-sm font-bold uppercase tracking-wide shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
                Get Quote
              </button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-secondary p-2 hover:bg-gray-100 rounded-md transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col p-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide ${
                  location.pathname === link.path 
                    ? 'bg-primary/5 text-primary' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-secondary'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
                <ChevronRight className={`w-4 h-4 ${location.pathname === link.path ? 'opacity-100' : 'opacity-0'}`} />
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-100">
               <Button to="/contact" fullWidth onClick={() => setIsOpen(false)}>Get a Quote</Button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;