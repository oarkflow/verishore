import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Code, Laptop, Users, Target, Database, Cloud, Sparkles, TrendingUp } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Software Consulting',
      description: 'Strategic guidance and technical expertise to optimize your software architecture and development processes.',
      icon: Target,
      features: ['Technical Architecture', 'Process Optimization', 'Technology Stack Selection', 'Performance Analysis']
    },
    {
      title: 'Custom Software Development',
      description: 'Tailored software solutions built to meet your specific business requirements and scale with your growth.',
      icon: Code,
      features: ['Full-Stack Development', 'API Development', 'Database Design', 'Cloud Integration']
    },
    {
      title: 'Website Development',
      description: 'Modern, responsive websites and web applications that deliver exceptional user experiences.',
      icon: Laptop,
      features: ['Responsive Design', 'E-commerce Solutions', 'CMS Development', 'SEO Optimization']
    },
    {
      title: 'Resource Outsourcing',
      description: 'Dedicated development teams and specialized talent to augment your existing capabilities.',
      icon: Users,
      features: ['Dedicated Teams', 'Staff Augmentation', 'Project Management', 'Quality Assurance']
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar scrolled={true} />
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Comprehensive Software Services
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From strategic consulting to full-scale development, we provide end-to-end solutions that drive innovation and business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-slate-200 hover:border-emerald-500 transition-all duration-300 hover:shadow-xl group">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center mb-4 group-hover:bg-emerald-500 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <CardTitle className="text-2xl text-slate-900">{service.title}</CardTitle>
                    <CardDescription className="text-slate-600 text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-slate-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Services;
