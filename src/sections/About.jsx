
import { motion } from "framer-motion";

function About() {
  return (
    <section className="about section-padding" id="about">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">GET TO KNOW ME</span>

        <h2>
          About <span>Me</span>
        </h2>

        <p className="about-description">
          I'm Suraj Kumar, a BCA student at CIMAGE College,
          Patliputra University. I'm passionate about technology,
          web development and creating meaningful digital
          experiences.
        </p>

        <p className="about-description">
          I enjoy learning new technologies, exploring creative
          ideas and turning concepts into practical projects.
          Currently, I'm developing my skills in modern web
          development and working on my e-commerce project,
          Shrey Mart.
        </p>

        <div className="about-info">
          <div>
            <span>Name</span>
            <h3>Suraj Kumar</h3>
          </div>

          <div>
            <span>Education</span>
            <h3>Bachelor of Computer Applications</h3>
          </div>

          <div>
            <span>College</span>
            <h3>CIMAGE College</h3>
          </div>

          <div>
            <span>Focus</span>
            <h3>Development & Technology</h3>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
