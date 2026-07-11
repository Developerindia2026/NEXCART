import "./Navbar.css";
import logo from "../../assets/nexchart-logo.png";
import { Link } from "react-router-dom";
import { useState } from "react";

import {
  ShoppingCartIcon,
  UserRoundIcon,
  MenuIcon,
  XIcon,
} from "@animateicons/react/lucide";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);

  const toggleMenu = () => {
    setOpenMenu(!openMenu);
  };

  const closeMenu = () => {
    setOpenMenu(false);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <div className="navbar">
        {/* Logo */}

        <div className="nav-logo">
          <Link to="/" onClick={closeMenu}>
            <img src={logo} alt="NexChart Logo" />
          </Link>
        </div>

        {/* Desktop Navigation */}

        <nav className="nav-items">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/collections">Collections</Link>
            </li>

            <li>
              <Link to="/about">About</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        {/* Desktop Icons */}

        <div className="desktop-icons">
          <button className="icon-btn" aria-label="Shopping Cart">
            <ShoppingCartIcon size={26} duration={1.5} color="#ffffff" />
          </button>

          <button className="icon-btn" aria-label="Profile">
            <UserRoundIcon size={26} duration={1.5} color="#ffffff" />
          </button>
        </div>

        {/* Hamburger */}

        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Open Menu"
        >
          <MenuIcon size={34} duration={1} color="#ffffff" />
        </button>
      </div>

      {/* ================= OVERLAY ================= */}

      {openMenu && <div className="overlay" onClick={closeMenu} />}

      {/* ================= MOBILE MENU ================= */}

      <aside className={`mobile-menu ${openMenu ? "active" : ""}`}>
        {/* Close */}

        <button
          className="close-btn"
          onClick={closeMenu}
          aria-label="Close Menu"
        >
          <XIcon size={34} duration={1} color="#ffffff" />
        </button>

        {/* Mobile Links */}

        <ul>
          <li>
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
          </li>

          <li>
            <Link to="/collections" onClick={closeMenu}>
              Collections
            </Link>
          </li>

          <li>
            <Link to="/about" onClick={closeMenu}>
              About
            </Link>
          </li>

          <li>
            <Link to="/contact" onClick={closeMenu}>
              Contact
            </Link>
          </li>
        </ul>

        {/* Bottom Icons */}

        <div className="mobile-icons">
          <button className="icon-btn" aria-label="Shopping Cart">
            <ShoppingCartIcon size={28} duration={1.5} color="#ffffff" />
          </button>

          <button className="icon-btn" aria-label="Profile">
            <UserRoundIcon size={28} duration={1.5} color="#ffffff" />
          </button>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
