import React from 'react';
import { CheckCircle, Shield, Rocket, Users } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Proven Expertise',
      description: 'Over a decade of experience delivering enterprise-grade software solutions across industries.'
    },
    {
      icon: Rocket,
      title: 'Rapid Deployment',
      description: 'Agile methodologies ensure fast delivery without compromising on quality or scalability.'
    },
    {
      icon: Users,
      title: 'Dedicated Teams',
      description: 'Experienced professionals committed to understanding and achieving your business objectives.'
    },
    {
      icon: CheckCircle,
      title: 'Quality Assurance',
      description: 'Rigorous testing and continuous integration practices guarantee reliable, bug-free solutions.'
    }
  ];

  return (
    <section className="py-24 px-6 bg-slate-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(100, 116, 139) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/572056/pexels-photo-572056.jpeg"
                alt="Professional workspace"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-12">
            <div>
              <div className="inline-block px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
                Proven Excellence
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Why Choose Verishore?
              </h2>
              <p className="text-xl text-slate-600">
                We combine technical excellence with business acumen to deliver solutions that truly matter.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex space-x-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-600 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                      <p className="text-slate-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
