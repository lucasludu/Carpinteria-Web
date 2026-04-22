import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './Hero.css';
const Hero = () => {
  return (
    <section id="inicio" className="hero-main">
      {/* Background Image with Overlay */}
      <div className="hero-bg">
        <img
          src="/assets/hero.png"
          alt="Mesa de roble artesanal"
          className="w-full h-full object-cover transform scale-105"
        />
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge">
              Fábrica de amoblamientos · 15 años de experiencia
            </span>
            <h1 className="hero-title">
              Diseño a <br />
              <span className="hero-accent">Medida y Estándar.</span>
            </h1>
            <p className="hero-description">
              Diseño y fabricación de mobiliario a medida siguiendo técnicas tradicionales escandinavas y acabados naturales de alta gama.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href="#proyectos"
                className="hero-btn-primary group"
              >
                Explorar Colección
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#artesanía"
                className="hero-btn-secondary"
              >
                Nuestra Historia
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="hero-scroll-indicator"
      >
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-[0.2em] mb-2 text-charcoal/40 font-bold">Deslizar</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="text-oak-500 w-5 h-5" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
