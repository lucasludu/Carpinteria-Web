import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projects } from '../../../data/projects';
import './ProjectGallery.css';

const ProjectGallery = () => {
  return (
    <section id="proyectos" className="gallery-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="gallery-label">Nuestra Producción</h2>
            <p className="gallery-title">
              Catálogo Seleccionado <span className="italic">2026.</span>
            </p>
          </div>
          <p className="gallery-description">
            Piezas diseñadas para la vida moderna, combinando funcionalidad estándar con la precisión del trabajo a medida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`project-card group ${project.width}`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />
              <div className="project-overlay"></div>
              
              <div className="project-info">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3 className="project-title">{project.title}</h3>
                  </div>
                  <div className="project-icon">
                    <ExternalLink size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="gallery-cta">
          <button className="gallery-btn-text">
            <span>Ver catálogo completo</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
