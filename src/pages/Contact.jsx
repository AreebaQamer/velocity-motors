
import { useState } from "react";
import { MapPin, Phone, Mail, Send, Clock } from "lucide-react";
import "../styles/Cars.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Car Rental",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `Hello VELOCITY MOTORS!

Name: ${form.name}
Email: ${form.email}
Service: ${form.service}
Message: ${form.message}`;

    window.open(
      `https://wa.me/923000000000?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <section className="contact-page">
      <div className="inventory-hero">
        <span className="section-label">GET IN TOUCH</span>
        <h1>Let's Start a <em>Conversation.</em></h1>
        <p>Our team is ready to help you find your perfect drive.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <span className="section-label">CONTACT INFORMATION</span>
          <h2>We're Here to Help.</h2>

          <div className="contact-info-item">
            <MapPin />
            <div>
              <h4>Our Location</h4>
              <p>Lahore, Pakistan</p>
            </div>
          </div>

          <div className="contact-info-item">
            <Phone />
            <div>
              <h4>Phone Number</h4>
              <p>+92 300 0000000</p>
            </div>
          </div>

          <div className="contact-info-item">
            <Mail />
            <div>
              <h4>Email Address</h4>
              <p>info@velocitymotors.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <Clock />
            <div>
              <h4>Working Hours</h4>
              <p>Monday – Saturday | 9 AM – 8 PM</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>

          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <label>I'm Interested In</label>
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
          >
            <option>Car Rental</option>
            <option>Buying a Used Car</option>
            <option>Selling My Car</option>
            <option>General Inquiry</option>
          </select>

          <label>Your Message</label>
          <textarea
            rows="5"
            placeholder="How can we help you?"
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          <button type="submit" className="btn-gold">
            Send via WhatsApp <Send size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}
