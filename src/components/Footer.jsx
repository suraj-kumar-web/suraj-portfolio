
function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-logo">
        Suraj<span>.</span>
      </a>

      <p>
        Designed & Built by <strong>Suraj Kumar</strong>
      </p>

      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>

      <small>
        © {new Date().getFullYear()} Suraj Kumar. All rights reserved.
      </small>
    </footer>
  );
}

export default Footer;
