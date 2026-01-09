function Contact() {
  return (
    <section className="contact-premium" id="contact">
      <div className="contact-container">

        {/* Left Content */}
        <div className="contact-info">
          <span className="contact-tag">GET IN TOUCH</span>
          <h2>Let’s Build Something Great Together</h2>
          <p>
            Have an idea, project, or requirement?  
            Connect with Spark Que Tech Solutions and let our team help you
            turn your vision into a scalable digital solution.
          </p>

          <ul className="contact-points">
            <li>✔ Free initial consultation</li>
            <li>✔ Transparent communication</li>
            <li>✔ Startup & enterprise-friendly solutions</li>
          </ul>
        </div>

        {/* Right Form */}
        <div className="contact-form-card">
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="tel" placeholder="Phone Number" required />
            <textarea placeholder="Tell us about your project"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;
