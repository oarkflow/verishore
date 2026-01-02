import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, Award, Code2, TrendingUp } from 'lucide-react';

const Hero = () => {
  const imageRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!imageRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPos = (clientX / innerWidth - 0.5) * 20;
      const yPos = (clientY / innerHeight - 0.5) * 20;
      imageRef.current.style.transform = `translate(${xPos}px, ${yPos}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0b] noise">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content - 7 columns */}
        <div className="lg:col-span-7 space-y-8">
          {/* Floating Badges */}
          <div className="flex flex-wrap gap-3 slide-in-left">
            <div className="glass px-4 py-2 rounded-full text-teal-400 text-sm font-medium flex items-center space-x-2 hover:scale-105 transition-transform duration-300 cursor-default">
              <Code2 className="w-4 h-4" />
              <span>Custom Development</span>
            </div>
            <div className="glass px-4 py-2 rounded-full text-cyan-400 text-sm font-medium flex items-center space-x-2 hover:scale-105 transition-transform duration-300 cursor-default">
              <Sparkles className="w-4 h-4" />
              <span>Expert Consulting</span>
            </div>
            <div className="glass px-4 py-2 rounded-full text-blue-400 text-sm font-medium flex items-center space-x-2 hover:scale-105 transition-transform duration-300 cursor-default">
              <Zap className="w-4 h-4" />
              <span>Rapid Delivery</span>
            </div>
          </div>

          {/* Main Headline */}
          <div className="space-y-6 slide-in-left" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] font-['Space_Grotesk'] tracking-tight">
              Software
              <br />
              <span className="gradient-text">Solutions</span>
              <br />
              That Scale
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-xl font-light">
              Professional consulting, custom software development, and resource outsourcing to{' '}
              <span className="text-teal-400 font-medium">transform your digital presence</span> and accelerate growth.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 slide-in-left" style={{ animationDelay: '0.4s' }}>
            <Link to="/contact">
              <button className="group px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white font-semibold rounded-xl transition-all duration-300 flex items-center space-x-3 glow-hover relative overflow-hidden">
                <span className="relative z-10">Start Your Project</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </Link>
            <Link to="/services">
              <button className="group px-8 py-4 glass hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-300 flex items-center space-x-3 border border-slate-700 hover:border-teal-500">
                <span>Explore Services</span>
                <TrendingUp className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
              </button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 slide-in-left" style={{ animationDelay: '0.6s' }}>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-white font-['Space_Grotesk']">500<span className="text-teal-400">+</span></div>
              <div className="text-sm text-slate-400 font-light">Projects Delivered</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-white font-['Space_Grotesk']">98<span className="text-teal-400">%</span></div>
              <div className="text-sm text-slate-400 font-light">Client Satisfaction</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-white font-['Space_Grotesk']">50<span className="text-teal-400">+</span></div>
              <div className="text-sm text-slate-400 font-light">Expert Team</div>
            </div>
          </div>
        </div>

        {/* Right Content - 5 columns */}
        <div className="lg:col-span-5 relative slide-in-right" style={{ animationDelay: '0.3s' }}>
          {/* Main Image Card */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/30 to-cyan-500/30 rounded-3xl blur-2xl"></div>
            <div ref={imageRef} className="relative glass-dark rounded-3xl overflow-hidden shadow-2xl transition-transform duration-300 ease-out">
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg"
                alt="Professional development workspace"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-transparent"></div>
            </div>
          </div>

          {/* Floating Achievement Card */}
          <div className="absolute -bottom-8 -left-8 glass-dark rounded-2xl p-6 max-w-xs shadow-2xl float border border-slate-800">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center glow flex-shrink-0">
                <Award className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-base font-semibold text-white mb-1">Proven Excellence</div>
                <div className="text-xs text-slate-400">Industry Leading Solutions</div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 border border-teal-500/30 rounded-2xl rotate-12"></div>
          <div className="absolute -bottom-4 -right-4 w-16 h-16 border border-cyan-500/30 rounded-full"></div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0b] to-transparent"></div>
    </div>
  );
};

export default Hero;
