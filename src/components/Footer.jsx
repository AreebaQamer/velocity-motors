
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        <div className="footer-brand">
          <Link to="/" className="brand footer-logo">
            VELOCITY<span>.</span>
            <small>MOTORS</small>
          </Link>

          <p>
            Premium car rentals and exceptional pre-owned vehicles.
            Every journey deserves something extraordinary.
          </p>

          <div className="social-links">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/rental">Car Rental</Link>
          <Link to="/used-cars">Used Cars</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="footer-column">
          <h4>Services</h4>
          <Link to="/rental">Luxury Rentals</Link>
          <Link to="/rental">Daily Rentals</Link>
          <Link to="/used-cars">Buy a Car</Link>
          <Link to="/contact">Sell Your Car</Link>
        </div>

        <div className="footer-column footer-contact">
          <h4>Get in Touch</h4>

          <p><FaMapMarkerAlt /> Lahore, Pakistan</p>
          <p><FaPhoneAlt /> +92 300 0000000</p>
          <p><FaEnvelope /> info@velocitymotors.com</p>

          <Link to="/contact" className="footer-contact-link">
            Contact Us <FiArrowUpRight />
          </Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 VELOCITY MOTORS. All rights reserved.</p>
        <p>Driven by Excellence.</p>
      </div>
    </footer>
  );
}
