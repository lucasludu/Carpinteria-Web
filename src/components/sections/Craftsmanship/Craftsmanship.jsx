import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, ShieldCheck, Zap } from 'lucide-react';
import './Craftsmanship.css';

const Craftsmanship = () => {
  const features = [
    {
      icon: <Ruler className="w-6 h-6" />,
      title: "Precisión Milimétrica",
      desc: "Cada ensamble es ejecutado con precisión matemática, asegurando una estabilidad que dura generaciones."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Materiales Nobles",
      desc: "Seleccionamos personalmente maderas con certificación sostenible y veteados excepcionales."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Acabados Orgánicos",
      desc: "Uso exclusivo de aceites y ceras naturales que realzan la belleza táctil de la madera."
    }
  ];

  return (
    <section id="artesanía" className="craft-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="craft-label">La Diferencia Lucas</h2>
              <p className="craft-title">
                Donde la Tradición <br />se une al <span className="craft-italic">Diseño.</span>
              </p>
            </div>
            
            <p className="craft-description">
              Con más de 15 años de trayectoria en la fabricación de mobiliario estándar y a medida, nos especializamos en piezas que fusionan durabilidad y estética contemporánea. Respetamos cada veta para contar una historia única en tu hogar.
            </p>

            <div className="features-container">
              {features.map((f, i) => (
                <div key={i} className="feature-item group">
                  <div className="feature-icon-box">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="feature-title">{f.title}</h3>
                    <p className="feature-desc">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="image-primary-wrapper"
            >
              <img
                src="/assets/workshop.png"
                alt="Ambiente de taller"
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50, y: 50 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="image-secondary-wrapper"
            >
              <img
                src="/assets/joint.png"
                alt="Detalle de ensamble"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Decorative elements */}
            <div className="bg-decorator-1"></div>
            <div className="bg-decorator-2"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Craftsmanship;
