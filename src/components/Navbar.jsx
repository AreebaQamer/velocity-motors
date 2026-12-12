import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { categories } from "../data/categories";
import "../styles/Navbar.css";
import "../styles/Categories.css";

const links = [
  { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  { name: "Car Rental", path: "/rental" },
  { name: "Used Cars", path: "/used-cars" },
  { name: "Contact", path: "/contact" },
];

const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          VELOCITY<span>.</span>
          <small>MOTORS</small>
        </Link>

        <nav className="desktop-nav">
          {links.map((link) =>
            link.path === "/rental" ? (
              <div className="nav-dropdown" key={link.path}>
                <NavLink to={link.path} className={linkClass}>
                  {link.name} <ChevronDown size={14} />
                </NavLink>
                <div className="nav-menu">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/rental?category=${c.slug}`}
                      onClick={(e) => e.currentTarget.blur()}
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={link.path} to={link.path} end={link.path === "/"} className={linkClass}>
                {link.name}
              </NavLink>
            )
          )}
        </nav>

        <Link to="/contact" className="nav-cta">
          Book a Car <ArrowUpRight size={17} />
        </Link>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
            {categories.map((c) => (
              <Link
                key={c.slug}
                className="mobile-sub"
                to={`/rental?category=${c.slug}`}
                onClick={() => setMenuOpen(false)}
              >
                — {c.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Book a Car
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}