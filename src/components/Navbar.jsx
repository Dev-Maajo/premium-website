import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu } from "lucide-react";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

const overlayVariants = {
  hidden: { opacity: 0, y: "-100%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: "-100%",
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
};

const linkVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07 + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-nova-black/80 backdrop-blur-xl border-b border-nova-border"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <a
            href="#"
            className="font-bold text-nova-white text-xl tracking-tight z-[101] relative"
          >
            NovaScale
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-nova-silver text-sm font-medium hover:text-nova-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="tel:+918828278210"
              className="bg-nova-blue text-white font-semibold px-6 py-3.5 rounded-xl shadow-btn-primary hover:bg-nova-blue-dim transition-all duration-200 text-sm min-h-[44px] inline-flex items-center"
            >
              Book a Call
            </a>
          </div>

          <button
            className="md:hidden z-[101] relative text-nova-white p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[99] bg-nova-black flex flex-col items-center justify-center gap-10"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  custom={i}
                  variants={linkVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={handleLinkClick}
                  className="text-4xl font-bold text-nova-white hover:text-nova-blue transition-colors duration-200"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <motion.a
              href="tel:+918828278210"
              custom={navLinks.length}
              variants={linkVariants}
              initial="hidden"
              animate="visible"
              onClick={handleLinkClick}
              className="bg-nova-blue text-white font-semibold px-8 py-4 rounded-xl shadow-btn-primary hover:bg-nova-blue-dim transition-all duration-200 text-lg min-h-[56px] inline-flex items-center"
            >
              Book a Call
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
