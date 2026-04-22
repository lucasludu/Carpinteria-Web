import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contacto" className="contact-form-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-sm font-bold tracking-[0.3em] text-oak-500 uppercase mb-3">Contacto</h2>
            <p className="text-4xl md:text-5xl font-serif font-bold text-charcoal leading-tight mb-8">
              Cuéntanos tu <span className="italic">Proyecto.</span>
            </p>
            <p className="text-lg text-charcoal/60 mb-12">
              ¿Tienes una idea en mente? Estamos aquí para asesorarte en la elección de materiales y el diseño de tu próxima pieza única.
            </p>

            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="bg-oak-50 p-4 rounded-2xl text-oak-500">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-oak-500 uppercase tracking-widest">Llamanos</p>
                  <p className="text-xl font-bold text-charcoal">+34 900 123 456</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-oak-50 p-4 rounded-2xl text-oak-500">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-oak-500 uppercase tracking-widest">Escribenos</p>
                  <p className="text-xl font-bold text-charcoal">hola@lucascarpinteria.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-oak-50 p-4 rounded-2xl text-oak-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-oak-500 uppercase tracking-widest">Visitanos</p>
                  <p className="text-xl font-bold text-charcoal">Calle de la Madera 42, Madrid</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="input-group">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="input-label">Nombre</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label className="input-label">Email</label>
                  <input
                    type="email"
                    className="input-field"
                    placeholder="hola@acme.com"
                  />
                </div>
              </div>
              <div>
                <label className="input-label">Servicio</label>
                <select className="select-field">
                  <option>Mobiliario a medida</option>
                  <option>Estructuras de madera</option>
                  <option>Restauración</option>
                  <option>Otros</option>
                </select>
              </div>
              <div>
                <label className="input-label">Mensaje</label>
                <textarea
                  rows="4"
                  className="textarea-field"
                  placeholder="Cuéntanos más sobre tu idea..."
                ></textarea>
              </div>
              <button className="submit-btn group">
                <span>Enviar solicitud</span>
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
      
      {/* Abstract background blobs */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-oak-100/30 -skew-x-12 transform origin-top translate-x-1/2 z-0"></div>
    </section>
  );
};

export default Contact;
