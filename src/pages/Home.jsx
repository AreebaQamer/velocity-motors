import { Link } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import {
  FaWhatsapp,
  FaCarSide,
  FaShieldAlt,
  FaAward,
  FaQuoteLeft,
  FaCheck,
  FaPlay,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

import BookingForm from "../components/BookingForm";
import CarCard from "../components/CarCard";
import "../styles/Home.css";
import "../styles/Categories.css";


const car = (id, name, category, year, mileage, price, tag, photo) => ({
  id, name, category, year, mileage, price, tag,
  priceLabel: "Per Day",
  image: `https://images.unsplash.com/${photo}?w=900`,
});

const cars = [
  car(1, "Mercedes-Benz C-Class", "Luxury Sedan", "2023", "12,000 km", "Rs. 35,000", "Luxury", "photo-1546518071-fddcdda7580a"),
  car(2, "BMW 5 Series", "Executive Sedan", "2022", "18,000 km", "Rs. 45,000", "Popular", "photo-1555215695-3004980ad54e"),
  car(3, "Porsche 911", "Sports Car", "2023", "8,000 km", "Rs. 85,000", "Premium", "photo-1503376780353-7e6692767b70"),
  car(7, "Range Rover Evoque", "Luxury SUV", "2023", "10,000 km", "Rs. 55,000", "SUV", "photo-1679506640590-f0152786dff0"),
  car(8, "Audi A4 Coupe", "Luxury Coupe", "2022", "16,000 km", "Rs. 40,000", "Stylish", "photo-1592929881470-65c6db486987"),
  car(14, "Mercedes-Benz E-Class", "Luxury Sedan", "2021", "26,000 km", "Rs. 48,000", "Business", "photo-1610099610040-ab19f3a5ec35"),
];

const services = [
  {
    icon: <FaCarSide />,
    number: "01",
    title: "Premium Car Rentals",
    text: "Make every arrival unforgettable. Choose from our handpicked collection of luxury and executive vehicles.",
    link: "/rental",
    label: "Explore Rentals",
  },
  {
    icon: <FaAward />,
    number: "02",
    title: "Quality Used Cars",
    text: "Find your next vehicle with confidence. Explore carefully selected pre-owned cars for every lifestyle.",
    link: "/used-cars",
    label: "Browse Inventory",
  },
  {
    icon: <FaShieldAlt />,
    number: "03",
    title: "A Trusted Experience",
    text: "Enjoy a transparent and straightforward experience with customer-focused service at every step.",
    link: "/about",
    label: "Our Story",
  },
];

const marquee = [
  "Luxury Sedans",
  "Sports Cars",
  "Executive Travel",
  "Wedding Arrivals",
  "Pre-Owned Cars",
];

const categories = [
  { title: "Luxury Sedans", text: "Comfort with presence", link: "/rental?category=luxury-sedans", image: cars[5].image },
  { title: "Executive", text: "Made for business", link: "/rental?category=executive", image: cars[1].image },
  { title: "Sports", text: "Pure driving thrill", link: "/rental?category=sports", image: cars[2].image },
  { title: "SUVs", text: "Space and command", link: "/rental?category=suv", image: cars[3].image },
  { title: "Coupes", text: "Sleek and stylish", link: "/rental?category=coupes", image: cars[4].image },
  {
    title: "Pre-Owned",
    text: "Find your own",
    link: "/used-cars",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900",
  },
];

const steps = [
  { number: "01", title: "Choose Your Car", text: "Browse the collection and pick the car that suits your plans." },
  { number: "02", title: "Send Your Inquiry", text: "Share your city and dates with us on WhatsApp in a few taps." },
  { number: "03", title: "Confirm & Drive", text: "We confirm availability and terms, then your journey begins." },
];

const occasions = [
  { title: "Weddings", text: "Make a grand entrance on the day that matters most." },
  { title: "Business", text: "Arrive at meetings and events with quiet confidence." },
  { title: "Airport Arrivals", text: "Welcome your guests in comfort and style." },
  { title: "Road Trips", text: "Turn the long way round into the best part." },
];

const faqs = [
  { q: "How do I book a car?", a: "Fill in the booking form above and tap Check Availability. Your details open in WhatsApp, ready to send." },
  { q: "Which documents will I need?", a: "Requirements can vary by car and booking. Ask our team on WhatsApp before you confirm." },
  { q: "Which cities can I choose?", a: "The booking form lists Lahore, Islamabad and Karachi. For another city, select Other." },
  { q: "Can I ask about a used car?", a: "Yes. Select Used Car Inquiry in the booking form, or visit the Used Cars page." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <main className="home-page">

      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />

      {/* HERO VIDEO SECTION */}
      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1800"
        >
<         source src="https://mixkit.co/free-stock-video/side-of-a-black-car-24527/" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.span className="eyebrow" variants={fadeUp}>
            <span className="eyebrow-line" />
            THE ART OF DRIVING
            <span className="eyebrow-line" />
          </motion.span>

          <motion.h1 variants={fadeUp}>
            DRIVE THE
            <br />
            <em>EXTRAORDINARY.</em>
          </motion.h1>

          <motion.p variants={fadeUp}>
            Not just a car. An experience.
            Discover premium car rentals and exceptional pre-owned
            vehicles, designed around the way you move.
          </motion.p>

          <motion.div className="hero-buttons" variants={fadeUp}>
            <Link to="/rental" className="btn-gold">
              Explore Collection <FiArrowUpRight />
            </Link>

            <Link to="/used-cars" className="btn-outline">
              Discover Used Cars
            </Link>
          </motion.div>

          <motion.div className="hero-note" variants={fadeUp}>
            <span className="hero-note-icon"><FaPlay /></span>
            <span>FIND YOUR DRIVE. FEEL THE DIFFERENCE.</span>
          </motion.div>
        </motion.div>

        <div className="hero-bottom">
          <span>01 — PREMIUM AUTOMOTIVE COLLECTION</span>
          <span>LAHORE · PAKISTAN</span>
        </div>

        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((item, i) => (
            <span key={i}>{item}<i>◆</i></span>
          ))}
        </div>
      </div>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <div>
          <span className="intro-small">YOUR JOURNEY</span>
          <h2>Begins with <em>Velocity.</em></h2>
        </div>
        <p>
          From the perfect rental to the car you've always wanted,
          we're here to make every mile matter.
        </p>
      </section>

      {/* BOOKING */}
      <section className="booking-section">
        <motion.div
          className="section-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-label">MAKE IT YOURS</span>
          <h2>Where Would You Like to Go?</h2>
          <p>Your next drive is just a few details away.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <BookingForm />
        </motion.div>
      </section>

      {/* CATEGORIES */}
      <section className="category-section section-padding">
        <motion.div
          className="section-heading centered"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-label">FIND YOUR STYLE</span>
          <h2>Browse by <em>Category.</em></h2>
          <p>Whatever the journey, start with the car that fits it.</p>
        </motion.div>

        <motion.div
          className="category-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {categories.map((item) => (
            <motion.div key={item.title} variants={fadeUp}>
              <Link
                to={item.link}
                className="category-card"
                onClick={() => window.scrollTo(0, 0)}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div>
                  <small>{item.text}</small>
                  <h3>{item.title}</h3>
                </div>
                <FiArrowUpRight className="category-icon" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FEATURED VEHICLES */}
      <section className="featured-section section-padding">
        <motion.div
          className="section-top"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div>
            <span className="section-label">CURATED FOR YOU</span>
            <h2>Meet the <em>Collection.</em></h2>
            <p>
              Beautifully designed machines. Unforgettable driving experiences.
            </p>
          </div>

          <Link to="/rental" className="text-link">
            Explore All Cars <FiArrowUpRight />
          </Link>
        </motion.div>

        <motion.div
          className="car-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {cars.map((car) => (
            <motion.div
              key={car.id}
              variants={fadeUp}
              transition={{ duration: 0.65 }}
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className="services-section section-padding">
        <motion.div
          className="section-heading centered"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-label">THE VELOCITY EXPERIENCE</span>
          <h2>More Than Just <em>Cars.</em></h2>
          <p>
            A complete automotive experience, thoughtfully designed around you.
          </p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {services.map((service) => (
            <motion.div
              className="service-card"
              key={service.number}
              variants={fadeUp}
              whileHover={{ y: -10 }}
            >
              <div className="service-card-top">
                <div className="service-icon">{service.icon}</div>
                <span>{service.number}</span>
              </div>

              <h3>{service.title}</h3>
              <p>{service.text}</p>

              <Link to={service.link}>
                {service.label} <FiArrowUpRight />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps-section section-padding">
        <motion.div
          className="section-heading centered"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-label">SIMPLE &amp; EFFORTLESS</span>
          <h2>How It <em>Works.</em></h2>
          <p>Three steps between you and the open road.</p>
        </motion.div>

        <motion.div
          className="steps-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {steps.map((step) => (
            <motion.div className="step-item" key={step.number} variants={fadeUp}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CINEMATIC EXPERIENCE */}
      <section className="experience-section">
        <div className="experience-image">
          <div className="experience-image-caption">
            <span>THE ROAD IS YOURS</span>
            <span>VELOCITY MOTORS</span>
          </div>
        </div>

        <motion.div
          className="experience-content"
          initial={{ opacity: 0, x: 55 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">THE VELOCITY DIFFERENCE</span>

          <h2>
            Every Detail.
            <br />
            <em>Every Journey.</em>
            <br />
            Exceptional.
          </h2>

          <p>
            We believe choosing a car should feel as exciting as driving one.
            That's why we focus on quality vehicles, clear communication
            and an experience that puts you first.
          </p>

          <div className="experience-points">
            <span><FaCheck /> Carefully Selected Vehicles</span>
            <span><FaCheck /> Transparent Communication</span>
            <span><FaCheck /> Customer-Focused Support</span>
          </div>

          <Link to="/about" className="btn-gold">
            Discover Our Story <FiArrowUpRight />
          </Link>
        </motion.div>
      </section>

      {/* OCCASIONS */}
      <section className="occasion-section section-padding">
        <motion.div
          className="section-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-label">FOR EVERY MOMENT</span>
          <h2>Drive the <em>Occasion.</em></h2>
        </motion.div>

        <div className="occasion-list">
          {occasions.map((item, i) => (
            <Link to="/contact" className="occasion-row" key={item.title}>
              <span>0{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <FiArrowUpRight />
            </Link>
          ))}
        </div>
      </section>

      {/* SELL YOUR CAR */}
      <section className="sell-section">
        <div>
          <span className="section-label">SELL OR EXCHANGE</span>
          <h2>Ready for Your <em>Next Car?</em></h2>
          <p>Tell us about your current car and what you are looking for.</p>
        </div>
        <Link to="/contact" className="btn-gold">
          Talk to Our Team <FiArrowUpRight />
        </Link>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-heading">
          <span className="section-label">OUR PROMISE</span>
          <h2>Driven by <em>Excellence.</em></h2>
        </div>

        <div className="stats-grid">
          <div className="stat-item">
            <strong>01</strong>
            <span>Personalised Service</span>
          </div>
          <div className="stat-item">
            <strong>02</strong>
            <span>Quality-Focused Selection</span>
          </div>
          <div className="stat-item">
            <strong>03</strong>
            <span>Customer-First Approach</span>
          </div>
          <div className="stat-item">
            <strong>04</strong>
            <span>Every Journey Matters</span>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial-section">
        <motion.div
          className="testimonial-inner"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <FaQuoteLeft className="quote-icon" />
          <span className="section-label">THE EXPERIENCE SPEAKS</span>
          <h2>
            “A better way to experience
            <br />
            <em>the road ahead.</em>”
          </h2>
          <p>
            At Velocity Motors, our goal is simple: make every interaction
            feel effortless, personal and memorable.
          </p>
          <span className="testimonial-signature">THE VELOCITY PROMISE</span>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="faq-section section-padding">
        <div className="section-heading">
          <span className="section-label">GOOD TO KNOW</span>
          <h2>Questions, <em>Answered.</em></h2>
          <p>Everything you need before your first drive.</p>
        </div>

        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q} name="faq">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta-section">
        <div className="cta-decoration">V.</div>

        <motion.div
          className="cta-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">YOUR NEXT JOURNEY AWAITS</span>
          <h2>
            Ready to Find
            <br />
            <em>Your Drive?</em>
          </h2>
          <p>
            Let's find the perfect vehicle for your next journey.
            Your experience starts here.
          </p>

          <div className="cta-buttons">
            <Link to="/contact" className="btn-gold">
              Let's Talk <FiArrowUpRight />
            </Link>
            <Link to="/used-cars" className="btn-outline">
              Explore Vehicles
            </Link>
          </div>
        </motion.div>
      </section>

      {/* WHATSAPP BUTTON */}
      <a
        className="whatsapp-float"
        href="https://wa.me/923000000000"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>

    </main>
  );
}