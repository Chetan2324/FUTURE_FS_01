import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [status, setStatus] = useState("Send Message");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    const { name, email, message } = e.target.elements;
    let details = {
      name: name.value,
      email: email.value,
      message: message.value,
    };
    
    // IMPORTANT: Replace with your own Formspree endpoint URL
    let response = await fetch("https://formspree.io/f/xgvzpqrq", {
      method: "POST",
      headers: {
        "Content-Type": "application/json;charset=utf-8",
      },
      body: JSON.stringify(details),
    });
    
    setStatus("Send Message");
    let result = await response.json();
    if (result.ok) {
        alert("Message sent successfully!");
        e.target.reset(); // Resets the form after sending
    } else {
        alert("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">Get in Touch</h2>
      <p className="contact-subtitle">I'm always open to discussing new projects or opportunities.</p>
      <form onSubmit={handleSubmit} className="contact-form">
        <input type="text" id="name" placeholder="Your Name" required />
        <input type="email" id="email" placeholder="Your Email" required />
        <textarea id="message" rows="7" placeholder="Your Message" required></textarea>
        <button type="submit" className="btn-submit">{status}</button>
      </form>
    </section>
  );
};

export default Contact;