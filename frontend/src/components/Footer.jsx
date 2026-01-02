import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0a0a0b] pt-20 pb-8 px-6 border-t border-slate-900">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Company Info - Takes 4 columns */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-teal-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl font-['Space_Grotesk']">V</span>
                </div>
              </div>
              <span className="text-2xl font-bold text-white font-['Space_Grotesk']">Verishore</span>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Professional consulting, custom software development, and resource outsourcing to transform your digital presence.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="group w-11 h-11 glass-dark rounded-xl flex items-center justify-center hover:bg-teal-500 transition-all duration-300 border border-slate-800 hover:border-teal-500">
                <Linkedin className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-300" />
              </a>
              <a href="#" className="group w-11 h-11 glass-dark rounded-xl flex items-center justify-center hover:bg-teal-500 transition-all duration-300 border border-slate-800 hover:border-teal-500">
                <Twitter className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-300" />
              </a>
              <a href="#" className="group w-11 h-11 glass-dark rounded-xl flex items-center justify-center hover:bg-teal-500 transition-all duration-300 border border-slate-800 hover:border-teal-500">
                <Github className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-300" />
              </a>
            </div>
          </div>

          {/* Services - Takes 2 columns */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-lg mb-6 font-['Space_Grotesk']">Services</h3>
            <ul className="space-y-3">
              {['Software Consulting', 'Custom Development', 'Website Development', 'Resource Outsourcing'].map((item, index) => (
                <li key={index}>
                  <Link to="/services" className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm flex items-center group">
                    <ArrowUpRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company - Takes 2 columns */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-lg mb-6 font-['Space_Grotesk']">Company</h3>
            <ul className="space-y-3">
              {['About Us', 'Our Team', 'Careers', 'Contact Us'].map((item, index) => (
                <li key={index}>
                  <Link to={index === 3 ? '/contact' : '/'} className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm flex items-center group">
                    <ArrowUpRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact - Takes 4 columns */}
          <div className="lg:col-span-4">
            <h3 className="text-white font-bold text-lg mb-6 font-['Space_Grotesk']">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 group">
                <div className="w-10 h-10 glass-dark rounded-lg flex items-center justify-center flex-shrink-0 border border-slate-800 group-hover:border-teal-500 transition-colors duration-300">
                  <Mail className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Email</div>
                  <a href="mailto:contact@verishore.com" className="text-slate-300 hover:text-teal-400 transition-colors duration-200 text-sm">
                    contact@verishore.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="w-10 h-10 glass-dark rounded-lg flex items-center justify-center flex-shrink-0 border border-slate-800 group-hover:border-teal-500 transition-colors duration-300">
                  <Phone className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Phone</div>
                  <a href="tel:+15551234567" className="text-slate-300 hover:text-teal-400 transition-colors duration-200 text-sm">
                    +1 (555) 123-4567
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="w-10 h-10 glass-dark rounded-lg flex items-center justify-center flex-shrink-0 border border-slate-800 group-hover:border-teal-500 transition-colors duration-300">
                  <MapPin className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Location</div>
                  <span className="text-slate-300 text-sm">
                    Global Office Locations
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-500 text-sm">
              © {currentYear} Verishore. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-slate-500 hover:text-teal-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-500 hover:text-teal-400 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-slate-500 hover:text-teal-400 transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
