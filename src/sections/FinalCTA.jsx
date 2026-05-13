import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const badges = [
  "✓ 48h Onboarding",
  "✓ No long-term contracts",
  "✓ Results or we work free",
];

export default function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 px-5 md:py-32 md:px-8 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-60" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-nova-blue/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center space-y-8"
        >
          {/* Urgency pill */}
          <motion.div variants={fadeUp} className="flex justify-center">
            <span className="inline-flex items-center gap-2 bg-nova-blue/10 border border-nova-blue/20 text-nova-blue text-xs font-semibold tracking-[0.12em] uppercase px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-nova-blue animate-pulse-slow" />
              We take on 4 new clients per month. 2 spots remaining.
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={fadeUp}
            className="font-display text-display-lg font-bold text-nova-white"
          >
            Your business deserves more than a generic online presence.
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="text-base md:text-lg text-nova-silver leading-relaxed max-w-2xl mx-auto"
          >
            Most brands are invisible. We make sure yours isn't.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="tel:+918828278210"
              className="bg-nova-blue text-white font-semibold px-8 py-4 rounded-xl shadow-btn-primary hover:bg-nova-blue-dim transition-all duration-200 text-base min-h-[56px] inline-flex items-center justify-center w-full sm:w-auto"
            >
              Book a Free Strategy Call
            </a>
            <a
              href="https://wa.me/918828278210"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-nova-border text-nova-silver px-8 py-4 rounded-xl hover:border-nova-silver hover:text-nova-white transition-all duration-200 text-base min-h-[56px] inline-flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <MessageCircle size={16} />
              Message on WhatsApp
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-3 justify-center"
          >
            {badges.map((badge) => (
              <span
                key={badge}
                className="text-xs font-medium text-nova-silver bg-nova-card border border-nova-border px-4 py-2 rounded-full"
              >
                {badge}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
