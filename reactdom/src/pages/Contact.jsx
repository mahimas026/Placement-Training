import React from "react";
function Contact() {
  return (
    <div className="page">
      <h1>Contact Us</h1>
      <p>We would love to hear from you!</p>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <input type="text" placeholder="Subject" />
        <textarea placeholder="Your Message"></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>
  )
}

export default Contact