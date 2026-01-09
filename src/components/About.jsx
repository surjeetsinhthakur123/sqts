function About() {
  return (
    <section className="about-premium" id="about">
      <div className="about-container">
        
        {/* Left Content */}
        <div className="about-text">
          <span className="about-tag">WHO WE ARE</span>
          <h2>
            Building Digital Solutions <br />
            That Power Business Growth
          </h2>

          <p>
            Spark Que Tech Solutions is a modern technology and digital services
            company helping businesses transform ideas into scalable,
            high-impact digital products. We work closely with startups,
            enterprises, and growing brands to deliver reliable, future-ready
            solutions.
          </p>

          <p>
            Our strength lies in combining <strong>technology, strategy, and
            skilled talent</strong> to solve real business challenges. From web
            development and analytics to digital marketing and IT staffing, we
            focus on results that matter.
          </p>

          <p className="about-highlight">
            Our mission is simple —
            <strong> our wish is to accomplish your wish.</strong>
          </p>
        </div>

        {/* Right Cards */}
        <div className="about-cards">
          <div className="about-card">
            <h3>🚀 Startup Friendly</h3>
            <p>
              We understand early-stage challenges and deliver scalable,
              cost-effective solutions that grow with your business.
            </p>
          </div>

          <div className="about-card">
            <h3>💡 Business-Driven Tech</h3>
            <p>
              Every solution is designed with a clear business goal, ensuring
              performance, usability, and long-term value.
            </p>
          </div>

          <div className="about-card">
            <h3>🤝 Trusted Partnership</h3>
            <p>
              We believe in transparency, collaboration, and building long-term
              partnerships — not just delivering projects.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
