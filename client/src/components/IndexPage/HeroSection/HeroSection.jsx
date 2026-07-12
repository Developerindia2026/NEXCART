import "./HeroSection.css";
import { motion } from "motion/react";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import SearchIcon from "@mui/icons-material/Search";

function HeroSection() {
  return (
    <>
      <div className="main-container">
        <div className="container">
          <p className="subtext-heading">Step Into The Future</p>
          <h1>Elevate Your <br/>Every Step</h1>
          <p>
            pernium quality footwears designed for performance, comfort and
            style
          </p>
        </div>
        <div className="btn-section">
          <button>
            Shop Now
            <span>
              <ShoppingBagIcon />
            </span>
          </button>

          <button>
            Explore More
            <span>
              <SearchIcon />
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

export default HeroSection;
