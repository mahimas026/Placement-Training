import React from "react";

function About() {
  return (
    <section className="about" id="about">
      <h2>About Us</h2>

      
      <div className="about-cards">
        <div className="about-card">
          <h3>Expert Teachers</h3>
          <p>Learn from experienced instructors.</p>
        </div>

        <div className="about-card">
          <h3>Online Learning</h3>
          <p>Learn anytime and from anywhere.</p>
        </div>

        <div className="about-card">
          <h3>Career Growth</h3>
          <p>Develop skills for your future career.</p>
        </div>
      </div>
    </section>
  );
}

export default About;