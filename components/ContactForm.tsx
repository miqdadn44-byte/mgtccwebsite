import React, { useState } from 'react';
import Button from './Button';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const inputClasses = "w-full px-5 py-4 rounded bg-gray-50 border border-gray-200 text-gray-900 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-300 placeholder-gray-400 hover:bg-white";
  const labelClasses = "block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2";

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-2xl shadow-card border border-gray-100">
      <h3 className="text-2xl font-heading font-bold text-secondary mb-8">Send a Message</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
        <div>
          <label htmlFor="name" className={labelClasses}>Full Name</label>
          <input 
            type="text" 
            id="name" 
            required
            className={inputClasses}
            placeholder="e.g. John Smith"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>Email Address</label>
          <input 
            type="email" 
            id="email" 
            required
            className={inputClasses}
            placeholder="john@company.com"
          />
        </div>
      </div>
      
      <div className="mb-6">
        <label htmlFor="subject" className={labelClasses}>I'm interested in</label>
        <select 
          id="subject" 
          className={`${inputClasses} appearance-none cursor-pointer`}
        >
          <option>General Inquiry</option>
          <option>Manpower Supply</option>
          <option>Civil & Construction</option>
          <option>MEP Works</option>
          <option>Cleaning Services</option>
        </select>
      </div>

      <div className="mb-8">
        <label htmlFor="message" className={labelClasses}>Project Details</label>
        <textarea 
          id="message" 
          rows={5}
          required
          className={inputClasses}
          placeholder="Tell us about your project requirements..."
        ></textarea>
      </div>

      <Button type="submit" fullWidth disabled={status !== 'idle'}>
        {status === 'submitting' ? (
          <span className="flex items-center animate-pulse">Sending...</span>
        ) : status === 'success' ? (
          <span className="flex items-center"><CheckCircle className="w-5 h-5 mr-2" /> Message Sent</span>
        ) : (
          <span className="flex items-center">Send Message <Send className="w-4 h-4 ml-2" /></span>
        )}
      </Button>
    </form>
  );
};

export default ContactForm;