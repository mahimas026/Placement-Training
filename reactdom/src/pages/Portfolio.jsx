import React from "react";
function Portfolio() {
  return (
    <div className="page">
      <h1>Our Portfolio</h1>
      <p>Here are some of our recent projects.</p>
      <div className="cards">
        <div className="card">
          <h2>Project 1</h2>
          <p>Online Shopping Website</p>
        </div>
        <div className="card">
          <h2>Project 2</h2>
          <p>Student Management System</p>
        </div>
        <div className="card">
          <h2>Project 3</h2>
          <p>Online Learning Platform</p>
        </div>
      </div>
    </div>
  )
}

export default Portfolio