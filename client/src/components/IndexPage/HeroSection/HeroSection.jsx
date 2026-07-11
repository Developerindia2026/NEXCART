import { ShoppingBagIcon } from "@animateicons/react/lucide";
import "./HeroSection.css";
import { motion } from "motion/react";

function HeroSection() {
  const line1 = "Sneakers That Defy";
  const line2 = "Your Every Day";
  const line3 = "Look";

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.035,
        delayChildren: 0.3,
      },
    },
  };

  const child = {
    hidden: {
      y: 35,
      opacity: 0,
      filter: "blur(8px)",
    },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <>
      <div className="main-container">
        <div className="container">
          <motion.h1 variants={container} initial="hidden" animate="visible">
            {line1.split("").map((char, index) => (
              <motion.span
                key={`line1-${index}`}
                variants={child}
                style={{
                  display: "inline-block",
                  whiteSpace: char === " " ? "pre" : "normal",
                }}
              >
                {char}
              </motion.span>
            ))}

            <br />

            {line2.split("").map((char, index) => (
              <motion.span
                key={`line2-${index}`}
                variants={child}
                style={{
                  display: "inline-block",
                  whiteSpace: char === " " ? "pre" : "normal",
                }}
              >
                {char}
              </motion.span>
            ))}

            <br />

            {line3.split("").map((char, index) => (
              <motion.span
                key={`line3-${index}`}
                variants={child}
                style={{
                  display: "inline-block",
                  whiteSpace: char === " " ? "pre" : "normal",
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.button
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.9,
              ease: "ease-in-out",
            }}
          >
            Shop Now
            <span>
              <ShoppingBagIcon size={25} duration={1} color="black" />
            </span>
          </motion.button>
        </div>
      </div>
    </>
  );
}

export default HeroSection;
