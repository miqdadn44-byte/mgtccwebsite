import React from 'react';
import SectionHeader from '../components/SectionHeader';
import ProjectTable from '../components/ProjectTable';
import { CLIENTS } from '../constants';
import Button from '../components/Button';

const Projects: React.FC = () => {
  return (
    <div className="pt-0 pb-20 bg-surface">
      <div className="bg-secondary text-white py-24 mb-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Projects & Clients</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
             A track record of successful partnerships and completed projects across Kuwait.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6">
        {/* Clients Grid */}
        <div className="mb-32">
          <SectionHeader title="Our Esteemed Clients" subtitle="Trusted by Industry Leaders" centered />
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16 text-lg">
            We are proud to have worked with some of the most prestigious names in the region, delivering quality services across various sectors.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {CLIENTS.map((client, idx) => (
              <div key={idx} className="bg-white border border-gray-100 p-8 rounded-xl shadow-card hover:shadow-premium transition-all duration-300 flex items-center justify-center text-center h-40 group hover:-translate-y-1">
                <span className="font-heading font-bold text-gray-400 text-lg group-hover:text-primary transition-colors">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Project List */}
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <SectionHeader title="Project Portfolio" subtitle="Selected Works" className="mb-0" />
            <div className="hidden md:block">
               <Button to="/contact" variant="outline">Start Your Project</Button>
            </div>
          </div>
          
          <ProjectTable />
          
          <div className="mt-12 text-center md:hidden">
             <Button to="/contact" variant="outline" fullWidth>Start Your Project</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;