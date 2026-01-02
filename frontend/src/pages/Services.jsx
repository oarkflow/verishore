import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Code, Laptop, Users, Target, ArrowUpRight, Check } from 'lucide-react';

const ServicesPage = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      title: 'Software Consulting',
      description: 'Strategic guidance and technical expertise to optimize your software architecture and development processes.',
      icon: Target,
      features: ['Technical Architecture', 'Process Optimization', 'Technology Stack Selection', 'Performance Analysis'],
      gradient: 'from-teal-500 to-cyan-500',
      bgGradient: 'from-teal-500/10 to-cyan-500/10'
    },
    {
      title: 'Custom Software Development',
      description: 'Tailored software solutions built to meet your specific business requirements and scale with your growth.',
      icon: Code,
      features: ['Full-Stack Development', 'API Development', 'Database Design', 'Cloud Integration'],
      gradient: 'from-cyan-500 to-blue-500',
      bgGradient: 'from-cyan-500/10 to-blue-500/10'
    },
    {
      title: 'Website Development',
      description: 'Modern, responsive websites and web applications that deliver exceptional user experiences.',
      icon: Laptop,
      features: ['Responsive Design', 'E-commerce Solutions', 'CMS Development', 'SEO Optimization'],
      gradient: 'from-blue-500 to-indigo-500',
      bgGradient: 'from-blue-500/10 to-indigo-500/10'
    },
    {
      title: 'Resource Outsourcing',
      description: 'Dedicated development teams and specialized talent to augment your existing capabilities.',
      icon: Users,
      features: ['Dedicated Teams', 'Staff Augmentation', 'Project Management', 'Quality Assurance'],
      gradient: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-500/10 to-purple-500/10'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0b]">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 grid-pattern opacity-20"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-6">
          <div className="inline-block glass px-6 py-2 rounded-full text-teal-400 text-sm font-medium mb-4">
            Our Services
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight font-['Space_Grotesk']">
            Comprehensive Software
            <br />
            <span className="gradient-text">Services</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light">
            From strategic consulting to full-scale development, we provide end-to-end solutions that drive innovation and business growth.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="group relative"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  {/* Card */}
                  <div className="relative glass-dark rounded-3xl p-8 border border-slate-800 group-hover:border-slate-700 transition-all duration-500 card-hover spotlight h-full">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-4 font-['Space_Grotesk'] group-hover:text-teal-400 transition-colors duration-300">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-400 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-slate-300 group/item">
                          <Check className={`w-5 h-5 mr-3 text-teal-400`} />
                          <span className="text-sm group-hover/item:text-white group-hover/item:translate-x-1 transition-all duration-200">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Corner Decoration */}
                    <div className="absolute top-8 right-8 w-20 h-20 border border-slate-800 rounded-2xl rotate-12 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-500"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ServicesPage;
