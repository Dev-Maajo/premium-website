import { useEffect, useRef, useState } from "react";
import { useMotionValue, useSpring, motion } from "framer-motion";

import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import StickyCTA from "./components/StickyCTA";
import Hero from "./sections/Hero";
import SocialProof from "./sections/SocialProof";
import Services from "./sections/Services";
import Projects from "./sections/Projects";
import Process from "./sections/Process";
import WhyUs from "./sections/WhyUs";
import Testimonials from "./sections/Testimonials";
import FinalCTA from "./sections/FinalCTA";
import Footer from "./sections/Footer";

function CustomCursor() {
  const [isDesktop, setIsDesktop] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const dotY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  const ringX = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const ringY = useSpring(mouseY, { stiffness: 150, damping: 25 });

  useEffect(() => {
    setIsDesktop(window.innerWidth > 768);

    const handleResize = () => setIsDesktop(window.innerWidth > 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [isDesktop, mouseX, mouseY]);

  if (!isDesktop) return null;

  return (
    <>
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="fixed top-0 left-0 w-3 h-3 bg-nova-blue rounded-full pointer-events-none z-[9999]"
      />
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-nova-blue/40 pointer-events-none z-[9999]"
      />
    </>
  );
}

export default function App() {
  const footerRef = useRef(null);

  return (
    <div className="bg-nova-black min-h-screen font-display text-nova-white overflow-x-hidden">
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Services />
        <Projects />
        <Process />
        <WhyUs />
        <Testimonials />
        <FinalCTA />
        <Footer ref={footerRef} />
      </main>
      <StickyCTA footerRef={footerRef} />
    </div>
  );
}
