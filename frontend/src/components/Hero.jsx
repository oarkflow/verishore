import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { ArrowRight, Sparkles, Zap, Award } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-slate-50">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/3862627/pexels-photo-3862627.jpeg"
          alt="Professional software development team"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-slate-50/95 to-emerald-50/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-fade-in">
          {/* Badges */}
          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium">
              <Sparkles className="w-4 h-4 mr-2" />
              Custom Development
            </div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
              <Zap className="w-4 h-4 mr-2" />
              Expert Consulting
            </div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-medium">
              <Award className="w-4 h-4 mr-2" />
              Rapid Delivery
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
            Software Solutions That{' '}
            <span className="text-emerald-600">Scale Your Business</span>
          </h1>

          <p className="text-xl text-slate-600 leading-relaxed max-w-2xl">
            Professional consulting, custom software development, and resource outsourcing to transform your digital presence and accelerate growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg group w-full sm:w-auto">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" className="border-2 border-slate-300 hover:border-emerald-600 text-slate-900 px-8 py-6 text-lg w-full sm:w-auto">
                View Services
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200">
            <div>
              <div className="text-3xl font-bold text-slate-900">500+</div>
              <div className="text-sm text-slate-600 mt-1">Projects Delivered</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">98%</div>
              <div className="text-sm text-slate-600 mt-1">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">50+</div>
              <div className="text-sm text-slate-600 mt-1">Expert Team</div>
            </div>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="hidden lg:block relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
            <img
              src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg"
              alt="Professional development workspace"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent"></div>
          </div>
          
          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs animate-float">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                <Award className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-slate-900">Proven Excellence</div>
                <div className="text-xs text-slate-600">Industry Leading Solutions</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
