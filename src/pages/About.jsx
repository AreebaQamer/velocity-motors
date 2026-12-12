import { ShieldCheck, Award, Users, CarFront, Check } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/Cars.css";
import "../styles/About.css";

const values = [
  { icon: <ShieldCheck />, title: "Trust First", text: "Clear communication and straightforward terms, so you can decide with confidence." },
  { icon: <Award />, title: "Quality Cars", text: "Vehicles chosen with attention to condition, comfort and presentation." },
  { icon: <Users />, title: "Customer Focus", text: "We listen to your needs first, then guide you towards the right car." },
  { icon: <CarFront />, title: "Premium Choice", text: "Rental and ownership solutions under one roof, for every kind of journey." },
];

const offers = [
  {
    title: "Premium Car Rentals",
    text: "For business travel, family occasions and weekends away, choose a car that matches the moment.",
    points: ["Luxury and executive sedans", "Sports cars for special drives", "Simple inquiry on WhatsApp"],
    link: "/rental",
    label: "Explore Rentals",
  },
  {
    title: "Pre-Owned Cars",
    text: "Buying a car is an important decision. We help you explore your options clearly and without pressure.",
    points: ["A focused selection of vehicles", "Key details such as year and mileage", "Guidance from inquiry to decision"],
    link: "/used-cars",
    label: "Browse Used Cars",
  },
];

export default function About() {
  return (
    <section className="about-page">
      <div className="inventory-hero">
        <span className="section-label">ABOUT VELOCITY MOTORS</span>
        <h1>Driven by <em>Excellence.</em></h1>
        <p>Premium car rentals and quality pre-owned vehicles, delivered with care.</p>
      </div>

      <div className="about-content">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200"
            alt="Luxury automotive collection"
          />
        </div>

        <div className="about-text">
          <span className="section-label">OUR STORY</span>
          <h2>More Than a Destination. A Driving Experience.</h2>
          <p>
            VELOCITY MOTORS brings premium car rentals and quality pre-owned
            vehicles together under one roof. Whether you need a refined sedan
            for an important meeting, a memorable car for a celebration or your
            next vehicle to own, we are here to make the process simple.
          </p>
          <p>
            We believe a great automotive experience begins long before you
            turn the key. It starts with honest advice, clear information and
            a team that respects your time.
          </p>
          <p>
            Our approach is built on four principles: transparency, quality,
            convenience and customer satisfaction.
          </p>
          <Link to="/contact" className="btn-gold">
            Talk to Our Team
          </Link>
        </div>
      </div>

      <div className="about-purpose">
        <div>
          <span className="section-label">OUR MISSION</span>
          <p>To make renting and owning a fine car clear, comfortable and dependable for every customer.</p>
        </div>
        <div>
          <span className="section-label">OUR VISION</span>
          <p>To be a name people trust whenever they think of premium motoring in Pakistan.</p>
        </div>
      </div>

      <div className="about-heading">
        <span className="section-label">WHAT WE STAND FOR</span>
        <h2>The Velocity <em>Standard.</em></h2>
      </div>

      <div className="about-values">
        {values.map((item) => (
          <div className="value-card" key={item.title}>
            {item.icon}
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <div className="about-heading">
        <span className="section-label">WHAT WE OFFER</span>
        <h2>Two Services. <em>One Standard.</em></h2>
      </div>

      <div className="about-offers">
        {offers.map((offer) => (
          <article key={offer.title}>
            <h3>{offer.title}</h3>
            <p>{offer.text}</p>
            <ul>
              {offer.points.map((point) => (
                <li key={point}><Check size={16} /> {point}</li>
              ))}
            </ul>
            <Link to={offer.link}>{offer.label} →</Link>
          </article>
        ))}
      </div>

      <div className="about-cta">
        <h2>Let's Plan Your <em>Next Drive.</em></h2>
        <p>Tell us what you need, and our team will help you find the right car.</p>
        <Link to="/contact" className="btn-gold">Contact Us</Link>
      </div>
    </section>
  );
}