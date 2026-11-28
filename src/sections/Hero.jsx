
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="hero-tag">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </span>

        <h1>
          Hi, I'm <span>Suraj Kumar.</span>
          <br />
          Creative Developer
        </h1>

        <p>
          I build modern, creative and user-friendly digital
          experiences with technology and imagination.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Let's Talk
          </a>

          <a
            href="/Suraj-Kumar-CV.pdf"
            className="secondary-btn"
            download="Suraj-Kumar-CV.pdf"
          >
            Download CV ↓
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="hero-card">
          <span className="card-dot">● ● ●</span>
          <p className="code-green">const developer = {"{"}</p>
          <p> name: "Suraj Kumar",</p>
          <p> role: "Web Developer",</p>
          <p> learning: "Everyday",</p>
          <p> passion: "Building Ideas"</p>
          <p className="code-green">{"}"}</p>
          <div className="card-glow"></div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
