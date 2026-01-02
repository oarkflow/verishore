import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">V</span>
              </div>
              <span className="text-2xl font-bold text-white">Verishore</span>
            </div>
            <p className="text-slate-400">
              Professional consulting, custom software development, and resource outsourcing to transform your digital presence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 flex items-center justify-center transition-colors duration-200">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 flex items-center justify-center transition-colors duration-200">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 flex items-center justify-center transition-colors duration-200">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/services" className="hover:text-emerald-500 transition-colors duration-200">
                  Software Consulting
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-emerald-500 transition-colors duration-200">
                  Custom Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-emerald-500 transition-colors duration-200">
                  Website Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-emerald-500 transition-colors duration-200">
                  Resource Outsourcing
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-emerald-500 transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-emerald-500 transition-colors duration-200">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-emerald-500 transition-colors duration-200">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-500 transition-colors duration-200">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 mt-0.5 text-emerald-500" />
                <span>contact@verishore.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 mt-0.5 text-emerald-500" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-0.5 text-emerald-500" />
                <span>Global Office Locations</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-500 text-sm">
              © {currentYear} Verishore. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-emerald-500 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors duration-200">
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
