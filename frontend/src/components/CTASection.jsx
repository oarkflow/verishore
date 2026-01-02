import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="relative py-32 px-6 bg-[#0a0a0b] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Main CTA Card */}
        <div className="glass-dark rounded-[3rem] p-12 md:p-16 border border-slate-800 shadow-2xl relative overflow-hidden spotlight">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-teal-500/10 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-2xl"></div>
          
          <div className="relative z-10 text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-full text-teal-400 text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Let's Build Something Amazing</span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight font-['Space_Grotesk']">
              Ready to Transform Your
              <br />
              <span className="gradient-text">Digital Presence?</span>
            </h2>

            {/* Description */}
            <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
              Let's discuss how our expertise can help accelerate your business growth and achieve your technology goals.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/contact">
                <button className="group px-10 py-5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white font-semibold rounded-2xl transition-all duration-300 inline-flex items-center space-x-3 glow-hover text-lg relative overflow-hidden w-full sm:w-auto">
                  <span className="relative z-10">Get Started Today</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </Link>
              <Link to="/services">
                <button className="group px-10 py-5 glass hover:bg-white/10 text-white font-semibold rounded-2xl transition-all duration-300 inline-flex items-center space-x-3 border border-slate-700 hover:border-teal-500 text-lg w-full sm:w-auto">
                  <span>Explore Services</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
