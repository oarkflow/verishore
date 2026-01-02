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
    <section className="relative py-32 px-6 bg-[#0a0a0b] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left Side - Content */}
          <div className="space-y-12 order-2 lg:order-1">
            <div className="space-y-6">
              <div className="inline-block glass px-6 py-2 rounded-full text-teal-400 text-sm font-medium">
                Proven Excellence
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white leading-tight font-['Space_Grotesk']">
                Why Choose
                <br />
                <span className="gradient-text">Verishore?</span>
              </h2>
              <p className="text-xl text-slate-400 font-light leading-relaxed">
                We combine technical excellence with business acumen to deliver solutions that truly matter.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div 
                    key={index} 
                    className="group flex space-x-5 p-6 glass-dark rounded-2xl hover:bg-slate-800/50 transition-all duration-300 card-hover border border-slate-800 hover:border-teal-500/50"
                  >
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative order-1 lg:order-2">
            {/* Decorative Frame */}
            <div className="absolute -inset-4 border-2 border-teal-500/20 rounded-3xl"></div>
            <div className="absolute -inset-8 border border-cyan-500/10 rounded-3xl"></div>
            
            {/* Main Image */}
            <div className="relative glass-dark rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/572056/pexels-photo-572056.jpeg"
                alt="Professional workspace"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-transparent"></div>
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -left-8 glass-dark rounded-2xl p-6 shadow-2xl float border border-slate-800">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white font-['Space_Grotesk']">10<span className="text-teal-400">+</span></div>
                  <div className="text-xs text-slate-400">Years</div>
                </div>
                <div className="w-px h-12 bg-slate-700"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white font-['Space_Grotesk']">500<span className="text-teal-400">+</span></div>
                  <div className="text-xs text-slate-400">Projects</div>
                </div>
                <div className="w-px h-12 bg-slate-700"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white font-['Space_Grotesk']">98<span className="text-teal-400">%</span></div>
                  <div className="text-xs text-slate-400">Success</div>
                </div>
              </div>
            </div>

            {/* Corner Decorations */}
            <div className="absolute -top-6 -right-6 w-24 h-24 border-2 border-cyan-500/30 rounded-2xl rotate-12"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
