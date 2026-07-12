import "./Navbar.css";
import logo from "../../assets/nexchart-logo.png";

import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import blackLogo from "../../assets/nexcart-white-logo.png";
import whiteLogo from "../../assets/nexchart-logo.png";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 250);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = openMenu ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [openMenu]);

  const closeMenu = () => setOpenMenu(false);

  return (
    <>
      {/* ========================= NAVBAR ========================= */}

      <header
        className={`navbar ${scrolled ? "scrolled" : ""} ${
          openMenu ? "menu-open" : "" }`}
      >
        {/* Hamburger */}

        <button
          className="hamburger"
          onClick={() => setOpenMenu(true)}
          aria-label="Open Menu"
        >
          <MenuIcon />
        </button>

        {/* Logo */}

        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <img src={scrolled ? blackLogo : whiteLogo} alt="NEXCART Logo" />
        </Link>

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

        {/* Right Icons */}

        <div className="desktop-icons">
          <button className="icon-btn desktop-only" aria-label="Wishlist">
            <FavoriteBorderIcon />
          </button>

          <button className="icon-btn desktop-only" aria-label="Cart">
            <ShoppingCartOutlinedIcon />
          </button>

          <button className="icon-btn profile-btn" aria-label="Profile">
            <AccountCircleOutlinedIcon />
          </button>
        </div>
      </header>

      {/* ========================= OVERLAY ========================= */}

      {openMenu && <div className="overlay" onClick={closeMenu} />}

      {/* ========================= MOBILE DRAWER ========================= */}

      <aside className={`mobile-menu ${openMenu ? "active" : ""}`}>
        {/* Header */}

        <div className="mobile-header">
          <div className="drawer-logo">
            <img src={logo} alt="NEXCART" />
          </div>

          <button
            className="close-btn"
            onClick={closeMenu}
            aria-label="Close Menu"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Navigation */}

        <nav className="mobile-nav">
          <ul>
            <li>
              <Link to="/" onClick={closeMenu}>
                <HomeOutlinedIcon />
                <span>Home</span>
              </Link>
            </li>

            <li>
              <Link to="/collections" onClick={closeMenu}>
                <AppsOutlinedIcon />
                <span>Collections</span>
              </Link>
            </li>

            <li>
              <Link to="/about" onClick={closeMenu}>
                <InfoOutlinedIcon />
                <span>About</span>
              </Link>
            </li>

            <li>
              <Link to="/contact" onClick={closeMenu}>
                <CallOutlinedIcon />
                <span>Contact</span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* Bottom Buttons */}

        <div className="mobile-icons">
          <button className="icon-btn">
            <FavoriteBorderIcon />

            <span>Wishlist</span>
          </button>

          <button className="icon-btn">
            <ShoppingCartOutlinedIcon />

            <span>Cart</span>
          </button>

          <button className="icon-btn">
            <AccountCircleOutlinedIcon />

            <span>My Account</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
