
import { motion } from "framer-motion";

function Skills() {
  const skills = [
    { name: "HTML", level: "Learning" },
    { name: "CSS", level: "Learning" },
    { name: "JavaScript", level: "Learning" },
    { name: "React", level: "Learning" },
    { name: "Python", level: "Learning" },
    { name: "SQL", level: "Learning" },
    { name: "MS Excel", level: "Working Knowledge" },
    { name: "MS Word", level: "Working Knowledge" },
  ];

  return (
    <section className="skills section-padding" id="skills">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">WHAT I KNOW</span>

        <h2>
          My <span>Skills</span>
        </h2>

        <p className="skills-description">
          Technologies and tools I am learning and working with
          to build my development skills.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <h3>{skill.name}</h3>
              <span>{skill.level}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Skills;
