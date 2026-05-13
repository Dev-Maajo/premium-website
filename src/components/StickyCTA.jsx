import { useInView } from "framer-motion";
import { AnimatePresence, motion } from "framer-motion";

export default function StickyCTA({ footerRef }) {
  const footerInView = useInView(footerRef, { once: false });

  return (
    <AnimatePresence>
      {!footerInView && (
        <motion.div
          key="sticky-cta"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-nova-charcoal/90 backdrop-blur-xl border-t border-nova-border px-5 py-4"
        >
          <a
            href="tel:+918828278210"
            className="block w-full bg-nova-blue text-white font-semibold py-4 rounded-xl shadow-btn-primary hover:bg-nova-blue-dim transition-all duration-200 text-center text-base min-h-[52px] leading-none flex items-center justify-center"
          >
            Book a Call →
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
