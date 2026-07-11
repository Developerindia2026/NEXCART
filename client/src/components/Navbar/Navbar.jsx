import "./Navbar.css";
import logo from "../../assets/nexchart-logo.png";
import { Link } from "react-router-dom";
import { ShoppingCartIcon } from "@animateicons/react/lucide";
import { UserRoundIcon } from "@animateicons/react/lucide";
import { useState } from "react";
import { MenuIcon } from "@animateicons/react/lucide";
import { XIcon } from "@animateicons/react/lucide";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <>
      <div className="navbar">
        {/* logo  */}
        <div className="nav-logo">
          <img src={logo} alt="nexchart-logo" />
        </div>

        <div className="nav-items">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/">Collections</Link>
            </li>

            <li>
              <Link to="/">About</Link>
            </li>

            <li>
              <Link to="/">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="btn-icons">
          <button>
            <ShoppingCartIcon size={30} duration={1.5} color="#ffffff" />
          </button>

          <button>
            <UserRoundIcon size={30} duration={1.5} color="#ffffff" />
          </button>
        </div>

        <div className="hamburger" onClick={() => setOpenMenu(true)}>
          <MenuIcon size={34} duration={1} color="#ffffff" />
        </div>
      </div>

      {/* mobile hamburger menu  */}

      {openMenu && (
        <div className="overlay" onClick={() => setOpenMenu(false)}></div>
      )}

      <div className={`mobile-menu ${openMenu ? "active" : ""}`}>
        <div className="close-btn" onClick={() => setOpenMenu(false)}>
          <XIcon size={34} duration={1} color="#ffffff" />
        </div>

        <ul>
          <li>
            <Link to="/" onClick={() => setOpenMenu(false)}>
              Home
            </Link>
          </li>

          <li>
            <Link to="/" onClick={() => setOpenMenu(false)}>
              Collections
            </Link>
          </li>

          <li>
            <Link to="/" onClick={() => setOpenMenu(false)}>
              About
            </Link>
          </li>

          <li>
            <Link to="/" onClick={() => setOpenMenu(false)}>
              Contact
            </Link>
          </li>
        </ul>

        <div className="btn-icons">
          <button>
            <ShoppingCartIcon size={30} duration={1.5} color="#ffffff" />
          </button>

          <button>
            <UserRoundIcon size={30} duration={1.5} color="#ffffff" />
          </button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
