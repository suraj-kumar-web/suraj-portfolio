
import { motion } from "framer-motion";

function Contact() {
  return (
    <section className="contact section-padding" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">GET IN TOUCH</span>

        <h2>
          Let's Work <span>Together</span>
        </h2>

        <p className="contact-description">
          Have an opportunity or an interesting idea?
          I'd love to hear from you. Let's connect!
        </p>

        <div className="contact-details">
          <div className="contact-item">
            <span>Email</span>
            <a href="mailto:ksuraj36491@gmail.com">
              ksuraj36491@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <span>Phone 1</span>
            <a href="tel:+917362806587">
              +91 7362806587
            </a>
          </div>

          <div className="contact-item">
            <span>Phone 2</span>
            <a href="tel:+917280084123">
              +91 7280084123
            </a>
          </div>
        </div>

        <a
          href="mailto:ksuraj36491@gmail.com"
          className="primary-btn"
        >
          Send Me an Email ↗
        </a>
      </motion.div>
    </section>
  );
}

export default Contact;
