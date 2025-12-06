import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { TEAM, COMPANY_INFO } from '../constants';
import { ShieldCheck, Target, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-0 pb-20">
      {/* Header */}
      <div className="bg-secondary text-white py-32 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/600?grayscale')] opacity-20 bg-cover bg-center"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-extrabold mb-6 animate-fade-in-up">About Us</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Discover the story behind MGTCC and the values that have driven our success since 2006.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-20 relative z-20">
        {/* Mission Vision Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          <div className="bg-white p-10 rounded-xl shadow-premium text-center hover:transform hover:-translate-y-2 transition-all duration-300">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
              <Target className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To deliver superior contracting and support services that exceed client expectations through innovation, safety, and operational excellence.
            </p>
          </div>
          <div className="bg-white p-10 rounded-xl shadow-premium text-center hover:transform hover:-translate-y-2 transition-all duration-300">
            <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
              <TrendingUp className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the most trusted partner in Kuwait for integrated construction and facility management solutions.
            </p>
          </div>
          <div className="bg-white p-10 rounded-xl shadow-premium text-center hover:transform hover:-translate-y-2 transition-all duration-300">
            <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShieldCheck className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Safety First</h3>
            <p className="text-gray-600 leading-relaxed">
              Safety is not just a policy; it is a core value. We maintain rigorous standards to ensure the well-being of our workforce.
            </p>
          </div>
        </div>

        {/* Company Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <SectionHeader title="Our Legacy" subtitle="18+ Years of Excellence" />
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6">
                Founded in 2006, <strong>{COMPANY_INFO.name}</strong> has established itself as a cornerstone in Kuwait's contracting sector. Located in Mirqab, our headquarters serves as the hub for operations that span across the nation.
              </p>
              <p className="mb-6">
                We started with a simple vision: to provide reliable, high-quality services in an industry that demands precision. Over the years, we have expanded our portfolio to include Civil Construction, MEP Works, Industrial Cleaning, and specialized Manpower Supply.
              </p>
              <div className="border-l-4 border-primary pl-6 py-2 my-8 bg-gray-50 italic text-secondary font-medium">
                "{COMPANY_INFO.tagline}"
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <img src="https://picsum.photos/400/500?random=20" alt="Office" className="rounded-lg shadow-2xl mt-12 w-full h-[400px] object-cover" />
            <img src="https://picsum.photos/400/500?random=21" alt="Site Work" className="rounded-lg shadow-2xl w-full h-[400px] object-cover" />
          </div>
        </div>

        {/* Management Team */}
        <div className="mb-20">
          <SectionHeader title="Leadership" subtitle="Meet Our Management Team" centered />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16 max-w-5xl mx-auto">
            {TEAM.map((member, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-premium transition-all duration-500 group">
                <div className="relative h-96 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 w-full p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                    <p className="text-primary-light font-medium tracking-wide text-sm uppercase">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;