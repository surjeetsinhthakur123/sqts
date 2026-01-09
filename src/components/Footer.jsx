function Footer() {
  return (
    <footer className="footer-premium">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h3>Spark Que Tech Solutions</h3>
          <p>
            Delivering innovative IT services, digital solutions, and skilled
            talent to help businesses grow with confidence.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Social */}
        <div className="footer-social">
          <h4>Connect</h4>
          <span>LinkedIn</span>
          <span>Twitter</span>
          <span>Facebook</span>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Spark Que Tech Solutions. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
