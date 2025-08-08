import React from 'react';
import { projects } from '../projectData'; // Import project data
import './Projects.css';
import { motion } from 'framer-motion';

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-title">My Work</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <img src={project.image} alt={project.title} className="project-image" />
            <h3 className="project-card-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag, tagIndex) => (
                <span key={tagIndex} className="tag">{tag}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link">Live Demo</a>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link">View Code</a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;