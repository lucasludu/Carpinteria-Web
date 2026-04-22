import React from 'react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import './Footer.css';
import logo from '../../../assets/logo.png';

const Footer = () => {
  return (
    <footer className="footer-main">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-12">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 flex items-center justify-center">
              <img src={logo} alt="Lucas Carpintería" className="w-full h-full object-contain brightness-0 invert" />
            </div>
            <span className="footer-logo-text">
              Lucas <span className="footer-logo-accent">Carpintería</span>
            </span>
          </div>

          {/* Social Icons only */}
          <div className="flex space-x-6">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="text-white/30 hover:text-oak-400 transition-colors duration-300">
                <Icon size={24} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Lucas Carpintería. Todos los derechos reservados.</p>
          <p className="footer-copy">Fabricación de amoblamientos estándar y a medida.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
