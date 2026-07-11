import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar/Navbar";
import Lenis from "lenis";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
function App() {
  // AOS ANIAMTIONS
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration (ms)
      once: true,
    });
  }, []);

  // FRAME MOTION
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <>
      <Navbar />
      <AppRoutes />
    </>
  );
}

export default App;
