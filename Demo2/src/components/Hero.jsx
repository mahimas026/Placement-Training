import React from "react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Learn New Skills <br /> Build Your Future</h1>

        <p>
          Explore our online courses and develop the skills
          you need to achieve your career goals.
        </p>

        <button onClick={() => document.getElementById("courses").scrollIntoView({ behavior: "smooth" })}>
          Explore Courses
        </button>
      </div>
    </section>
  );
}

export default Hero;