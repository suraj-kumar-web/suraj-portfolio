
import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Shrey Mart",
      category: "E-Commerce Website",
      description:
        "An e-commerce platform currently in development, designed to offer a smooth shopping experience with customer and admin dashboards.",
      technologies: ["React", "Node.js", "MongoDB"],
      status: "In Development",
    },
    {
      number: "02",
      title: "More Coming Soon",
      category: "Future Project",
      description:
        "I'm exploring new ideas and learning modern technologies to build more useful digital experiences.",
      technologies: ["Learning", "Building"],
      status: "Coming Soon",
    },
  ];

  return (
    <section className="projects section-padding" id="projects">
      <span className="section-tag">MY RECENT WORK</span>

      <h2>
        Featured <span>Projects</span>
      </h2>

      <p className="projects-description">
        Some of the projects I am currently building and exploring.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="project-top">
              <span>{project.number}</span>
              <span className="project-status">{project.status}</span>
            </div>

            <p className="project-category">{project.category}</p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
