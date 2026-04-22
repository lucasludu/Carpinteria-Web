import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import './ContactInfo.css';

const ContactInfo = () => {
  return (
    <section id="contacto" className="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <h2 className="contact-label">Contacto</h2>
          <p className="contact-title">
            Hablemos de tu <span className="italic">Madera.</span>
          </p>
          <p className="contact-description">
            Estamos disponibles para asesorarte en la elección de materiales y el diseño de tu próxima pieza única. No dudes en contactarnos directamente.
          </p>

          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon-box">
                <Phone size={24} />
              </div>
              <div>
                <p className="contact-item-label">Llámanos</p>
                <p className="contact-item-value">+34 900 123 456</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon-box">
                <Mail size={24} />
              </div>
              <div>
                <p className="contact-item-label">Escríbenos</p>
                <p className="contact-item-value text-sm truncate w-full">hola@lucascarpinteria.com</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon-box">
                <MapPin size={24} />
              </div>
              <div>
                <p className="contact-item-label">Visítanos</p>
                <p className="contact-item-value">Calle de la Madera 42, Madrid</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Abstract background blobs */}
      <div className="contact-bg-blob"></div>
    </section>
  );
};

export default ContactInfo;
