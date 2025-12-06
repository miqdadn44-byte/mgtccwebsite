import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, USPS, CLIENTS, COMPANY_INFO } from '../constants';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-secondary overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale" 
            alt="Construction Site" 
            className="w-full h-full object-cover opacity-30 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-primary/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-white mt-16">
          <div className="max-w-4xl animate-fade-in-up">
            <div className="flex items-center gap-4 mb-8">
              <span className="px-4 py-1.5 border border-white/20 bg-white/5 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                Est. {COMPANY_INFO.established}
              </span>
              <span className="h-px w-16 bg-white/20"></span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold leading-tight mb-8 drop-shadow-lg">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">Excellence.</span><br/>
              Delivering <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-white">Trust.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl leading-relaxed font-light drop-shadow-md">
              Your premier partner for Manpower, Civil Construction, MEP, and Industrial Cleaning services in Kuwait.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <Button to="/services" variant="white">
                Explore Services
              </Button>
              <Button to="/contact" variant="outline-white">
                Request Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Intro Section */}
      <section className="py-32 bg-surface">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-blue-600 rounded-2xl opacity-20 group-hover:opacity-30 blur-lg transition duration-500"></div>
              <img 
                src="https://picsum.photos/600/700?random=10" 
                alt="About MGTCC" 
                className="rounded-xl shadow-premium relative z-10 w-full object-cover h-[500px] lg:h-[600px]"
              />
              
              {/* Floating Card */}
              <div className="absolute bottom-10 -right-4 md:-right-10 bg-white p-8 rounded-lg shadow-xl z-20 max-w-xs hidden md:block border-l-4 border-primary">
                <p className="text-4xl font-bold text-primary mb-2">18+</p>
                <p className="text-sm font-bold text-secondary uppercase tracking-wider">Years of Industry Leadership</p>
              </div>
            </div>
            
            <div className="lg:pl-10">
              <SectionHeader title="Who We Are" subtitle="Building Kuwait's Future Since 2006" />
              <div className="prose prose-lg text-gray-600 mb-10">
                <p className="mb-6 leading-loose">
                  Maramish General Trading & Contracting Co. (MGTCC) stands at the forefront of Kuwait's industrial development. We don't just execute projects; we engineer solutions that stand the test of time.
                </p>
                <p className="leading-loose">
                  With a dedicated workforce and a commitment to safety, we bridge the gap between complex requirements and operational excellence.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {['ISO Certified Processes', 'Skilled Workforce', 'Safety First Culture', 'On-Time Delivery'].map((item, i) => (
                  <div key={i} className="flex items-center text-secondary font-semibold p-4 bg-white rounded border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <CheckCircle2 className="w-6 h-6 text-green-500 mr-3" />
                    {item}
                  </div>
                ))}
              </div>
              
              <Button to="/about" variant="outline">Discover Our Story</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <SectionHeader title="Our Expertise" subtitle="Integrated Solutions" className="mb-0" />
            <Link to="/services" className="hidden md:flex items-center font-bold text-primary hover:text-secondary transition-colors group">
              View All Services <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {SERVICES.slice(0, 3).map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <Button to="/services" variant="outline" fullWidth>View All Services</Button>
          </div>
        </div>
      </section>

      {/* Stats / Why Choose Us Strip */}
      <section className="py-24 bg-secondary text-white border-y border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {USPS.map((usp, idx) => {
              const Icon = usp.icon;
              return (
                <div key={idx} className="group p-6 rounded-xl transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/10">
                  <div className="mb-6 inline-block p-4 rounded bg-primary/20 group-hover:bg-primary transition-colors duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{usp.title}</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">{usp.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clients Section - Premium Layout */}
      <section className="py-32 bg-surface overflow-hidden">
        <div className="container mx-auto px-6">
          <SectionHeader title="Trusted Partners" subtitle="Powering Industry Leaders" centered />
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {CLIENTS.map((client, idx) => (
              <div 
                key={idx} 
                className="group flex items-center justify-center bg-white px-6 py-8 rounded-lg border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-32"
              >
                <span className="font-heading font-bold text-gray-400 text-lg text-center group-hover:text-primary transition-colors leading-tight">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-8 leading-tight">
            Ready to Build Something <br/>Extraordinary?
          </h2>
          <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto font-light">
            Partner with Kuwait's most trusted contracting team. Quality, safety, and reliability delivered.
          </p>
          <Button to="/contact" variant="white">
            Start Your Project
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;