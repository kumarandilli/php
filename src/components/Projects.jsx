import React from "react";

function Projects() {
  const projects = [
    {
      title: "Medico-Legal Records Management System",
      description:
        "A secure web app built with React, Spring Boot, MySQL, and AWS for managing medical records.",
      link: "#",
    },
    {
      title: "Air Pollution Monitoring (IoT)",
      description:
        "An IoT project that monitors air quality using sensors and displays results on a web dashboard.",
      link: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio built with React Vite, PHP backend, MySQL, and AJAX for contact forms.",
      link: "#",
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
 
